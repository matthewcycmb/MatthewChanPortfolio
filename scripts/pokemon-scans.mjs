import { mkdir, readdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { sources } from './pokemon-sources.mjs';

const root = 'public/images/pokemon';
const output = root + '/scans';
await mkdir(output, { recursive: true });
const cached = new Set(await readdir(output));
const pending = Object.keys(sources).filter(id => !cached.has(id + '.webp'));
const missing = [];

// Compare local edges inside the artwork. Ignore borders, exposure and sleeve glare.
async function pattern(image) {
  const pixels = await image.clone().removeAlpha().resize(20, 28, { fit: 'fill' }).greyscale().raw().toBuffer();
  const values = [];
  for (let y = 2; y < 26; y++) {
    for (let x = 2; x < 18; x++) {
      const i = y * 20 + x;
      values.push(pixels[i + 1] - pixels[i - 1], pixels[i + 20] - pixels[i - 20]);
    }
  }
  const length = Math.hypot(...values);
  return values.map(v => v / length);
}

async function candidate(id, source, reference) {
  const signal = AbortSignal.timeout(6500);
  const url = typeof source === 'function' ? await source(signal) : source;
  if (!url) return;
  const response = await fetch(url, { signal });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) return;
  const image = sharp(await response.arrayBuffer(), { limitInputPixels: 24000000 });
  const { width, height, format } = await image.metadata();
  if (!['png', 'webp', 'jpeg'].includes(format)) return;
  const sideways = id === 'luxray' && width > height;
  const short = sideways ? height : width;
  const ratio = short / (sideways ? width : height);
  if (short < 400 || Math.abs(ratio - 63 / 88) > .04) return;
  if (sideways) image.rotate(270);
  const values = await pattern(image);
  const similarity = values.reduce((sum, v, i) => sum + v * reference[i], 0);
  if (similarity >= .45) return { image, width: short };
}

async function worker() {
  for (let id; (id = pending.shift());) {
    const reference = await pattern(sharp(`${root}/${id}.webp`));
    const results = await Promise.allSettled(sources[id].map(source => candidate(id, source, reference)));
    const best = results.flatMap(r => r.status === 'fulfilled' && r.value ? [r.value] : [])
      .sort((a, b) => b.width - a.width)[0];
    if (best) {
      const data = await best.image.webp({ lossless: true }).toBuffer();
      await writeFile(`${output}/${id}.webp`, data);
    } else {
      missing.push(id);
    }
  }
}

await Promise.all(Array.from({ length: 5 }, worker));
console.log(`Pokemon Collection: ${Object.keys(sources).length - missing.length} scans available.`);
if (missing.length) console.log('Using local card photos for ' + missing.sort().join(', ') + '.');
