import assert from 'node:assert/strict';
import { test } from 'node:test';
import sharp from 'sharp';
import { cards, collection, colors } from '../content/pokemon.ts';
import { sources } from '../scripts/pokemon-sources.mjs';

test('the current selection contains 31 cards across 28 distinct printings', () => {
  assert.equal(collection.count, 31);
  assert.equal(cards.length, 28);
  assert.equal(new Set(cards.map(card => [card.language, card.code, card.number].join('/'))).size, cards.length);
  assert.deepEqual(cards.filter(card => card.copies > 1).map(card => [card.id, card.copies]), [
    ['sylveon', 2], ['greedent', 3],
  ]);
});

test('Japanese Terastal Festival Sylveon leads the gallery and homepage in the chosen color order', () => {
  const palette = ['Terastal / Rainbow', 'Pink', 'Green', 'Blue', 'Red', 'Gold', 'Others'];
  const first = cards[0];
  assert.deepEqual([first.id, first.language, first.code, first.number], ['sylveon-ex', 'Japanese', 'SV8a', '212/187']);
  assert.equal(cards[1].id, 'espeon');
  assert.equal(collection.preview[0], first.id);
  assert.deepEqual(Object.keys(colors), palette);
  const sequence = cards.map(card => card.color);
  assert.deepEqual(sequence.filter((color, i) => color !== sequence[i - 1]), palette);
  assert.deepEqual(collection.preview.map(id => cards.find(card => card.id === id)?.color), palette);
});

test('each printing has scan sources, a price reference and a full-size local image without camera metadata', async () => {
  assert.deepEqual(Object.keys(sources).sort(), cards.map(card => card.id).sort());
  for (const card of cards) {
    assert.ok(sources[card.id as keyof typeof sources].length);
    assert.ok(card.usd > 0 && new URL(card.source).protocol === 'https:');
    const image = await sharp(`public/images/pokemon/${card.id}.webp`).metadata();
    assert.equal(image.format, 'webp');
    assert.ok(image.width >= 800 && Math.abs(image.width / image.height - 63 / 88) < .01);
    assert.equal(image.exif, undefined);
  }
});
