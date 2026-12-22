const english = path => `https://images.pokemontcg.io/${path}_hires.png`;
const japanese = path => `https://www.pokemon-card.com/assets/images/card_images/large/${path}.jpg`;
function korean(set, number) {
  const series = set.startsWith('M') ? 'MEGA' : 'SV';
  const url = `https://pokemoncard.co.kr/public-assets/home/data/cards.image_www/data/wmimages/${series}/${set}/${set}_${number}.webp`;
  return [url, url + '?w=512'];
}
function collector(file) {
  const path = [file.slice(0, 2), file.slice(2, 4), file.slice(4, 6), file].join('/');
  return 'https://static.tcgcollector.com/content/images/' + path;
}

// This shop lists the Traditional Chinese edition separately from the Japanese one.
async function ultraBall(signal) {
  const response = await fetch('https://beehivetcg.com/products/s9f-126-100-高級球-ur.js', { signal });
  const product = await response.json();
  if (!product.featured_image || !product.title.includes('126/100')) return;
  const url = new URL(product.featured_image, response.url);
  if (url.protocol === 'https:' && ['beehivetcg.com', 'cdn.shopify.com'].includes(url.hostname)) return url.href;
}

export const sources = {
  'inkay': korean('M6', '085'),
  'sawsbuck': ['https://cdn.collectory.cc/cards/cn/gem-pack-4/1807.webp', collector('7d06203ce49949a293d17c89490dd89fdfd561fbafab3d1dc334dd25bd3edc6e.webp')],
  'chespin': korean('M4', '084'),
  'lapras': korean('SV9a', '072'),
  'latios': [english('sv8/203'), collector('fae76d64f7c54a59f13c8cce88990b513aabf8cb84096e9fa478c43d5d6c0389.webp')],
  'reshiram': korean('SV9', '109'),
  'psyduck': korean('SV9a', '071'),
  'ninetales': korean('SV3', '110'),
  'greedent': korean('SV9a', '075'),
  'machoke': [english('sv3pt5/177'), collector('2dae8d06b255f076b5a21990629e0fa164759b7b3856dd504a40f0f040e94a53.jpg')],
  'blastoise': [english('xy1/29'), collector('25bde718ccde65aab4263ca823467169b6c6064304aa908f9e38c2e6e341e972.jpg')],
  'venusaur': [english('xy1/141'), collector('3f45e683617a2c4eb71a39e3e1ffdd2eb9dc0c59dfc31ef6485a3abfca6a0c12.jpg')],
  'excadrill': ['https://media.pokipair.com/2026/01/09133430/Excadrill-Gem-Pack-4.png', collector('47838377193a7e4ab39135c588c669fed59148865e0f3babaa542a344014ccf0.webp')],
  'meowth': [
    'https://assets.tcgdex.net/en/me/me02/106/high.webp',
    'https://limitlesstcg.nyc3.cdn.digitaloceanspaces.com/tpci/PFL/PFL_106_R_EN_LG.png',
  ],
  'latias': [japanese('M1S/048465_P_MRATEIASUEX'), collector('d0c3b392a0d170de6cecdb83173c1e34050b5ed82e60c87a43fdeb763051f7f9.webp')],
  'sylveon-ex': [japanese('SV8a/047133_P_NINFUIAEX')],
  'espeon': [japanese('SV8a/047132_P_EFUIEX'), collector('4b319c6b155922b0224280bad3c45c1deff76dad085128c7bae7369fec691ffc.webp')],
  'garchomp': [collector('1683e79341b2cfaa7aae95feb4c0fa30ab10e4313e0b7c487191fb2190a44580.webp')],
  'ultra-ball': [ultraBall, 'https://gcs.rimg.com.tw/g2/d/68/18/22251882023960_782.jpg'],
  'rayquaza-ex': [english('xyp/XY73')],
  'luxray': [english('xy9/47'), collector('d69deb6077b751518d8067a1b2e7e85ea5afb7ca174f78961ce15d5070758f63.jpg')],
  'snover': [japanese('M1S/048453_P_YUKIKABURI'), collector('013a801767578c297d6fc3cc9108eabc4b3024a1884b647907398f5f9bdd5f2b.webp')],
  'terapagos': [japanese('SV8a/047147_P_TERAPAGOSUEX'), collector('5e633e2ece03a430f67ba694d53be55f147730a49e1007933ce57bda9e794d45.webp')],
  'shuckle': [japanese('M1S/048450_P_TSUBOTSUBO'), collector('1a928decfab1e422379583681ee5f3f834153e25edfb6577efa17f40afa577c6.webp')],
  'enamorus': korean('M6', '083'),
  'sylveon': [japanese('S6a/039625_P_NINFIAVMAX'), collector('11c4af1e8c8a672687ac5cd9cbd074507ed5d1a63b58b4eb190a51fb278adad8.jpg')],
  'dedenne': [japanese('SV1a/043294_P_DEDENNEEX'), collector('ddf3679cb3dbb4c69d54eded4694f5c9151e3252bf367c91592d196b784d52e4.webp')],
  'rayquaza-vmax': [english('swsh7/111'), collector('641fb306c7ab7f8c8fe40545fcf917628f38bbe0ddbe8cfe774a8c37e42ba7fb.jpg')],
};
