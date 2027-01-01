// Run locally on the signed-in Mac. No browser credentials or token counts leave Chrome.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { isActivitySnapshot } from '../lib/token-activity.ts';

const profile = 'https://chatgpt.com/u/jchanh';
const session = 'portfolio-activity-sync';
const filename = 'token-activity.json';
const publishing = process.argv.includes('--publish');

async function bridge(action, args = {}) {
  const response = await fetch('http://127.0.0.1:10086/command', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, args, session }),
    signal: AbortSignal.timeout(12_000), redirect: 'error',
  });
  const result = await response.json();
  if (!result.ok) throw new Error('WebBridge unavailable');
  return result.data;
}

// This function runs inside the helper's dedicated tab. Read the rendered chart only.
function readChart(view, previousLoad) {
  if (location.origin !== 'https://chatgpt.com' || location.pathname !== '/u/jchanh') return null;
  if (view === 'reload') {
    setTimeout(() => location.reload(), 50);
    return performance.timeOrigin;
  }
  if (performance.timeOrigin === previousLoad) return null;
  const section = [...document.querySelectorAll('section')].find(el => el.firstElementChild?.textContent.includes('Token activity'));
  const button = [...section?.querySelectorAll('button') ?? []].find(el => el.textContent.trim() === view);
  if (!button) return null;
  if (button.getAttribute('aria-pressed') !== 'true') {
    button.click();
    return null;
  }
  const chart = section.querySelector('[role="img"]');
  const grid = chart?.firstElementChild?.firstElementChild;
  if (!grid?.childElementCount) return null;
  const colors = [...grid.children].map(cell => {
    const tile = cell.firstElementChild?.firstElementChild;
    return tile && getComputedStyle(tile).backgroundColor;
  });
  const blue = 'rgb(2, 133, 255)';
  if (view === 'Daily') {
    const palette = ['rgb(48, 48, 48)', 'rgb(1, 53, 102)', 'rgb(0, 79, 153)', blue, 'rgb(102, 181, 255)'];
    const levels = colors.map(color => palette.indexOf(color));
    if (levels.includes(-1)) return null;
    const now = new Date();
    return {
      asOf: new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10),
      daily: levels.join(''),
      months: [...chart.lastElementChild.children].map(label => label.textContent.trim()),
    };
  }
  if (colors.length !== 364 || colors.some(color => color !== blue && color !== 'rgba(255, 255, 255, 0.05)')) return null;
  // Non-daily views have their own bar heights. Never infer them from rounded daily levels.
  const bars = colors.map(color => Number(color === blue)).join('').match(/.{7}/g);
  if (!bars.every(bar => /^0*1*$/.test(bar))) return null;
  return bars.map(bar => bar.replaceAll('0', '').length).join('');
}

async function evaluate(view, previousLoad = 0) {
  const code = `JSON.stringify((${readChart.toString()})(${JSON.stringify(view)}, ${Number(previousLoad)}))`;
  return JSON.parse((await bridge('evaluate', { code })).value);
}

async function capture() {
  const { tabs } = await bridge('list_tabs');
  // If Matthew closes this tab, wait until the next Chrome launch to open it again.
  const browser = execFileSync('/usr/bin/pgrep', ['-o', '-x', 'Google Chrome'], { encoding: 'utf8' }).trim();
  let previousLoad = 0;
  if (!tabs.length) {
    if (existsSync('chrome.pid') && readFileSync('chrome.pid', 'utf8') === browser) {
      throw new Error('Sync tab closed');
    }
    await bridge('navigate', { url: profile, newTab: true, group_title: 'Token activity' });
  } else {
    if (tabs.length !== 1 || tabs[0].borrowed || tabs[0].url !== profile) throw new Error('Unexpected tab');
    previousLoad = await evaluate('reload');
    if (!previousLoad) throw new Error('Wrong profile');
  }

  async function read(view) {
    for (let i = 0; i < 24; i++) {
      await wait(500);
      const value = await evaluate(view, previousLoad).catch(() => null);
      if (value !== null) return value;
    }
    throw new Error('Chart unavailable');
  }

  // Finish on Daily so the tab remains in its default view.
  const weekly = await read('Weekly');
  const cumulative = await read('Cumulative');
  const { asOf, daily, months } = await read('Daily');
  const snapshot = { asOf, daily, weekly, cumulative, months, syncedAt: new Date().toISOString() };
  if (!isActivitySnapshot(snapshot)) throw new Error('Unexpected chart format');
  if (publishing) writeFileSync('chrome.pid', browser, { mode: 0o600 });
  return snapshot;
}

function publish(snapshot) {
  let last;
  try { last = JSON.parse(readFileSync(filename, 'utf8')); } catch { /* first run */ }
  // Publish changes right away. Refresh the timestamp hourly when all levels are unchanged.
  if (isActivitySnapshot(last) && Date.now() - Date.parse(last.syncedAt) < 3_600_000
    && ['asOf', 'daily', 'weekly', 'cumulative'].every(key => last[key] === snapshot[key])
    && last.months.join() === snapshot.months.join()) return;

  writeFileSync(filename + '.tmp', JSON.stringify(snapshot) + '\n', { mode: 0o600 });
  execFileSync('vercel', ['blob', 'put', filename + '.tmp', '--pathname', filename,
    '--access', 'public', '--allow-overwrite', '--content-type', 'application/json',
    '--cache-control-max-age', '60', '--non-interactive'],
    { stdio: 'ignore', timeout: 60_000 });
  renameSync(filename + '.tmp', filename);
}

try {
  if (publishing && !process.env.BLOB_READ_WRITE_TOKEN?.startsWith('vercel_blob_rw_hL5sKeFudg7bLvZ4_')) {
    throw new Error('Missing activity store configuration');
  }
  const snapshot = await capture();
  if (publishing) publish(snapshot);
  else console.log(JSON.stringify(snapshot, null, 2));
} catch {
  console.error('Token activity sync failed. Check Chrome, the profile, WebBridge and the local Blob configuration.');
  process.exitCode = 1;
}
