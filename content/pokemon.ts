export const colors = {
  'Terastal / Rainbow': '#b193e4', Pink: '#ed82ab', Green: '#55ac78', Blue: '#469be5',
  Red: '#e45146', Gold: '#eabe39', Others: '#99958f',
};

export type Card = {
  id: string;
  name: string;
  language: 'English' | 'Japanese' | 'Korean' | 'Simplified Chinese' | 'Traditional Chinese';
  set: string;
  code: string;
  number: string;
  color: keyof typeof colors;
  copies: number;
  usd: number;
  source: string;
};

const price = (path: string) => 'https://www.pricecharting.com/game/pokemon-' + path;

// In display order, grouped by the colors of the illustrations.
export const cards: Card[] = [
  { id: 'sylveon-ex', name: 'Sylveon ex', language: 'Japanese', set: 'Terastal Festival ex', code: 'SV8a', number: '212/187', color: 'Terastal / Rainbow',
    copies: 1, usd: 91.83, source: price('japanese-terastal-festival/sylveon-ex-212') },
  { id: 'espeon', name: 'Espeon ex', language: 'Japanese', set: 'Terastal Festival ex', code: 'SV8a', number: '211/187', color: 'Terastal / Rainbow',
    copies: 1, usd: 53.50, source: price('japanese-terastal-festival/espeon-ex-211') },
  { id: 'terapagos', name: 'Terapagos ex', language: 'Japanese', set: 'Terastal Festival ex', code: 'SV8a', number: '226/187', color: 'Terastal / Rainbow',
    copies: 1, usd: 4.60, source: price('japanese-terastal-festival/terapagos-ex-226') },
  { id: 'dedenne', name: 'Dedenne ex', language: 'Japanese', set: 'Triplet Beat', code: 'SV1a', number: '089/073', color: 'Terastal / Rainbow',
    copies: 1, usd: 11.82, source: price('japanese-triplet-beat/dedenne-ex-89') },

  { id: 'sylveon', name: 'Sylveon VMAX', language: 'Japanese', set: 'Eevee Heroes', code: 'S6a', number: '041/069', color: 'Pink',
    copies: 2, usd: 5.06, source: price('japanese-eevee-heroes/sylveon-vmax-41') },
  { id: 'enamorus', name: 'Enamorus', language: 'Korean', set: 'Storm Emeralda', code: 'M6', number: '083/076', color: 'Pink',
    copies: 1, usd: 4.00, source: price('korean-storm-emeralda/enamorus-83') },
  { id: 'greedent', name: 'Arven’s Greedent', language: 'Korean', set: 'Heat Wave Arena', code: 'SV9a', number: '075/063', color: 'Pink',
    copies: 3, usd: 2.00, source: price('korean-heat-wave-arena/arven%27s-greedent-75') },

  { id: 'meowth', name: 'Meowth', language: 'English', set: 'Phantasmal Flames', code: 'PFL', number: '106/094', color: 'Green',
    copies: 1, usd: 13.66, source: price('phantasmal-flames/meowth-106') },
  { id: 'chespin', name: 'Chespin', language: 'Korean', set: 'Ninja Spinner', code: 'M4', number: '084/083', color: 'Green',
    copies: 1, usd: 3.92, source: price('korean-ninja-spinner/chespin-84') },
  { id: 'shuckle', name: 'Shuckle', language: 'Japanese', set: 'Mega Symphonia', code: 'M1S', number: '064/063', color: 'Green',
    copies: 1, usd: 3.49, source: price('japanese-mega-symphonia/shuckle-64') },
  { id: 'rayquaza-vmax', name: 'Rayquaza VMAX', language: 'English', set: 'Evolving Skies', code: 'EVS', number: '111/203', color: 'Green',
    copies: 1, usd: 13.07, source: price('evolving-skies/rayquaza-vmax-111') },
  { id: 'rayquaza-ex', name: 'Rayquaza-EX', language: 'English', set: 'XY Black Star Promos', code: 'XYP', number: 'XY73', color: 'Green',
    copies: 1, usd: 42.82, source: price('promo/rayquaza-ex-xy73') },
  { id: 'venusaur', name: 'Venusaur-EX', language: 'English', set: 'XY', code: 'XY', number: '141/146', color: 'Green',
    copies: 1, usd: 56.92, source: price('xy/venusaur-ex-141') },

  { id: 'psyduck', name: 'Misty’s Psyduck', language: 'Korean', set: 'Heat Wave Arena', code: 'SV9a', number: '071/063', color: 'Blue',
    copies: 1, usd: 21.52, source: price('korean-heat-wave-arena/misty%27s-psyduck-71') },
  { id: 'lapras', name: 'Misty’s Lapras', language: 'Korean', set: 'Heat Wave Arena', code: 'SV9a', number: '072/063', color: 'Blue',
    copies: 1, usd: 12.28, source: price('korean-heat-wave-arena/misty%27s-lapras-72') },
  { id: 'snover', name: 'Snover', language: 'Japanese', set: 'Mega Symphonia', code: 'M1S', number: '067/063', color: 'Blue',
    copies: 1, usd: 2.27, source: price('japanese-mega-symphonia/snover-67') },
  { id: 'blastoise', name: 'Blastoise-EX', language: 'English', set: 'XY', code: 'XY', number: '29/146', color: 'Blue',
    copies: 1, usd: 8.14, source: price('xy/blastoise-ex-29') },
  { id: 'inkay', name: 'Inkay', language: 'Korean', set: 'Storm Emeralda', code: 'M6', number: '085/076', color: 'Blue',
    copies: 1, usd: 4.50, source: price('korean-storm-emeralda/inkay-85') },

  { id: 'latias', name: 'Mega Latias ex', language: 'Japanese', set: 'Mega Symphonia', code: 'M1S', number: '079/063', color: 'Red',
    copies: 1, usd: 3.50, source: price('japanese-mega-symphonia/mega-latias-ex-79') },
  { id: 'sawsbuck', name: 'Sawsbuck', language: 'Simplified Chinese', set: 'Gem Pack Vol. 4', code: 'CBB4C', number: '1807/07', color: 'Red',
    copies: 1, usd: 9.49, source: price('chinese-gem-pack-4/sawsbuck-1807') },

  { id: 'garchomp', name: 'Cynthia’s Garchomp ex', language: 'Simplified Chinese', set: 'Chasing Glory Together', code: 'CSV10C', number: '241/222', color: 'Gold',
    copies: 1, usd: 2.42, source: price('chinese-csv10c/cynthia%27s-garchomp-ex-241') },
  { id: 'ultra-ball', name: 'Ultra Ball', language: 'Traditional Chinese', set: 'Star Birth', code: 'S9F', number: '126/100', color: 'Gold',
    copies: 1, usd: 77.62, source: 'https://tcgc2c.com/cards/zh-tw-S9-126' },
  { id: 'ninetales', name: 'Ninetales', language: 'Korean', set: 'Ruler of the Black Flame', code: 'SV3', number: '110/108', color: 'Gold',
    copies: 1, usd: 9.97, source: price('korean-ruler-of-the-black-flame/ninetales-110') },
  { id: 'luxray', name: 'Luxray BREAK', language: 'English', set: 'BREAKpoint', code: 'BKP', number: '47/122', color: 'Gold',
    copies: 1, usd: 7.27, source: price('breakpoint/luxray-break-47') },

  { id: 'latios', name: 'Latios', language: 'English', set: 'Surging Sparks', code: 'SSP', number: '203/191', color: 'Others',
    copies: 1, usd: 24.90, source: price('surging-sparks/latios-203') },
  { id: 'machoke', name: 'Machoke', language: 'English', set: 'Scarlet & Violet 151', code: 'MEW', number: '177/165', color: 'Others',
    copies: 1, usd: 17.75, source: price('scarlet-%26-violet-151/machoke-177') },
  { id: 'excadrill', name: 'Excadrill', language: 'Simplified Chinese', set: 'Gem Pack Vol. 4', code: 'CBB4C', number: '1407/07', color: 'Others',
    copies: 1, usd: 2.75, source: price('chinese-gem-pack-4/excadrill-1407') },
  { id: 'reshiram', name: 'N’s Reshiram', language: 'Korean', set: 'Battle Partners', code: 'SV9', number: '109/100', color: 'Others',
    copies: 1, usd: 11.34, source: price('korean-battle-partners/n%27s-reshiram-109') },
];

export const collection = {
  title: 'Pokemon Collection',
  href: '/pokemon',
  priced: 'Dec 20–21, 2026',
  count: cards.reduce((total, card) => total + card.copies, 0),
  preview: ['sylveon-ex', 'sylveon', 'shuckle', 'psyduck', 'latias', 'ninetales', 'latios'],
};
