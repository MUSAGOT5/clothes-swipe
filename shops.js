'use strict';
/* Styles people can pick, the shops behind each one, and how a shop's product becomes a card. */
const GENRES = [
  { k: 'street', name: 'Streetwear' },
  { k: 'opium', name: 'Opium & avant-garde' },
  { k: 'techwear', name: 'Techwear' },
  { k: 'y2k', name: 'Y2K & party' },
  { k: 'goth', name: 'Goth & alt' },
  { k: 'skate', name: 'Skate' },
  { k: 'minimal', name: 'Minimal & basics' },
  { k: 'workwear', name: 'Workwear & vintage' },
  { k: 'preppy', name: 'Preppy' },
  { k: 'gym', name: 'Gym' },
  { k: 'outdoor', name: 'Outdoor' },
  { k: 'dressy', name: 'Going out' },
  { k: 'hanfu', name: 'Hanfu & kimono' },
];
/* g: styles everything in the shop belongs to. also: extra styles by keyword.
   d: who the shop is for when a piece doesn't say (m, w or u for either). Only shops priced in US dollars. */
const SHOPS = [
  { name: 'Techwear Storm', base: 'https://techwearstorm.com', feeds: [['', 4]], d: 'u', g: ['techwear'], any: true,
    also: { opium: /opium|avant|goth/i, hanfu: /kimono|haori|hakama|samurai/i } },
  { name: 'Fuga Studios', base: 'https://fuga-studios.com/en', feeds: [['', 2]], d: 'u', g: ['opium'], any: true, also: { goth: /goth/i, y2k: /y2k/i, street: /streetwear/i } },
  { name: 'Hanfu Story', base: 'https://thehanfustory.com', feeds: [['/collections/hanfu-men', 1, 'm'], ['', 2]], d: 'w', g: ['hanfu'], any: true },
  { name: 'Thug Club', base: 'https://global.thugclub.store', feeds: [['', 2]], d: 'u', g: ['opium', 'street'], any: true },
  { name: 'Jaded London', base: 'https://jadedldn.com/en-us', feeds: [['', 6]], d: 'w', g: ['y2k'], any: true, also: { street: /oversized|baggy|colossus|hoodie/i } },
  { name: 'Stüssy', base: 'https://www.stussy.com', feeds: [['', 2]], d: 'u', g: ['street'] },
  { name: 'Undefeated', base: 'https://undefeated.com', feeds: [['', 2]], d: 'm', g: ['street'] },
  { name: 'Represent', base: 'https://representclo.com', feeds: [['', 2]], d: 'm', g: ['street'], also: { gym: /\b247\b/ } },
  { name: 'Fear of God', base: 'https://www.fearofgod.com', feeds: [['', 1]], d: 'm', g: ['street', 'minimal'] },
  { name: 'HUF', base: 'https://hufworldwide.com', feeds: [['/collections/womens', 1, 'u'], ['', 2]], d: 'm', g: ['skate', 'street'] },
  { name: 'RIPNDIP', base: 'https://www.ripndipclothing.com', feeds: [['', 2]], d: 'u', g: ['skate'] },
  { name: 'Killstar', base: 'https://us.killstar.com', feeds: [['', 3]], d: 'w', g: ['goth'] },
  { name: 'Blackcraft', base: 'https://www.blackcraftcult.com', feeds: [['', 1]], d: 'u', g: ['goth'] },
  { name: 'Dolls Kill', base: 'https://www.dollskill.com', feeds: [['', 2]], d: 'w', g: ['y2k'], also: { goth: /goth|widow|punk/i } },
  { name: 'Everlane', base: 'https://www.everlane.com', feeds: [['', 3]], d: 'w', g: ['minimal'] },
  { name: 'Taylor Stitch', base: 'https://www.taylorstitch.com', feeds: [['', 2]], d: 'm', g: ['workwear'], also: { preppy: /oxford|blazer|chino/i } },
  { name: 'Outerknown', base: 'https://www.outerknown.com', feeds: [['', 2]], d: 'm', g: ['workwear'], also: { minimal: /\btee\b|henley/i } },
  { name: 'Brixton', base: 'https://www.brixton.com', feeds: [['', 2]], d: 'u', g: ['workwear'], also: { skate: /tee|hoodie|snapback/i } },
  { name: 'Rowing Blazers', base: 'https://rowingblazers.com', feeds: [['', 2]], d: 'u', g: ['preppy'] },
  { name: 'Marine Layer', base: 'https://www.marinelayer.com', feeds: [['', 2]], d: 'u', g: ['preppy'], also: { minimal: /tee|crew|henley/i } },
  { name: 'YoungLA', base: 'https://www.youngla.com', feeds: [['', 2]], d: 'u', g: ['gym'] },
  { name: 'Alo', base: 'https://www.aloyoga.com', feeds: [['', 2]], d: 'w', g: ['gym'] },
  { name: 'Cotopaxi', base: 'https://www.cotopaxi.com', feeds: [['', 2]], d: 'u', g: ['outdoor'] },
  { name: 'Topo Designs', base: 'https://topodesigns.com', feeds: [['', 1]], d: 'u', g: ['outdoor'] },
  { name: 'tentree', base: 'https://www.tentree.com', feeds: [['', 1]], d: 'u', g: ['outdoor'], also: { minimal: /\btee\b|t-shirt|crew/i } },
  { name: 'Princess Polly', base: 'https://us.princesspolly.com', feeds: [['', 3]], d: 'w', g: ['dressy'], only: true },
];
const KINDS = [
  ['Skip', /gift ?(card|box|wrap)|boxer|briefs?\b|\btrunk\b|thong|panty|panties|bikini|swim|underwear|lingerie|\bbras?\b|bralette|pasties|sticker|key ?chain|shipping|insurance|warranty|\bkids?\b|toddler|\bbaby\b|youth|\bbooks?\b|hardbound|poster|candle|skateboard|snowboard|\bdeck\b|\bmats?\b|\bmug\b|bottle|blanket(?! shirt| jacket| coat| lined)|towel|pillow|plush(?! ?(jacket|hoodie))|mystery|\bwigs?\b|tarot|oracle|incense|lighter|grinder|\bbong\b|air freshener|\brug\b|equipment only|dog|\bpet\b|boob|nude|naked|fuck|\bsexy?\b|dumbbell|\bpins?\b|patch set|parfum|perfume|fragrance|cologne|\bfan\b/i],
  ['Bags', /\bbags?\b|backpack|fanny|duff(le|el)|crossbody|satchel|\btotes?\b|hip pack|\bpurse\b/i],
  ['Belts', /\bbelts?\b(?!.*(skirt|dress|pant|jean|short|jacket|coat))/i],
  ['Shoes', /\bboots?\b(?! ?(cut|pant|jean|sock))|\bshoes?\b|sneaker|slipper|footwear|loafer|sandal|\bheels?\b|\bmules?\b|\bflats\b|platforms|trainer/i],
  ['Accessories', /bracelet|necklace|earring|jewel|chain\b|\bring\b|glove|mitten|mask|glasses|eyewear|headwear|\btie\b|scarf|scarves|\bcaps?\b|\bhats?\b|beanie|balaclava|bandana|visor|brooch|\bsocks?\b|wallet|card holder|choker|hair ?(stick|pin|clip|accessor)|leg warmers?|tights/i],
  ['Dresses', /\bdress(es)?\b(?! ?(shirt|pant|shoe))|\bgown\b|playsuit|romper|\bjumpsuit|catsuit|bodycon/i],
  ['Skirts', /skirt|skort/i],
  ['Leggings', /leggings?\b/i],
  ['Shorts', /\bshorts?\b(?![ -]?sleeve)|jorts/i],
  ['Jeans', /jeans?\b|denim (pant|trouser|bottom)/i],
  ['Pants', /pants?\b|trouser|hakama|jogger|\bcargos?\b|baggy|flared|straight leg|low rise|chino|overalls|bottoms/i],
  ['Robes and cloaks', /hanfu|\brobe\b|cloak|kimono|haori|poncho/i],
  ['Jackets', /jacket|\bcoats?\b|parka|anorak|windbreaker|sherpa|cwu|blazer|bomber|\bvests?\b|gilet|outerwear|puffer|\bshell\b/i],
  ['Hoodies and knits', /hoodie|sweat|jumper|knit(?! ?tops?)|cardigan|sweater|hooded|fleece|pullover|crewneck|\bcrew\b|quarter[- ]zip/i],
  ['Tops', /shirt|\btops?\b|\btees?\b|\btank|henley|polo|sleeve|waffle|blouse|corset|bodysuit|cami\b|jersey|wovens?|flannel/i],
  ['Sets', /\bsets?\b/i],
];
const LOOKS = {
  leather: /leather|\bpu\b/i, fur: /\bfur\b|shearling|mink|sherpa|fluffy/i, denim: /denim|jean/i, cargo: /cargo|pocket|utility|tactical/i,
  baggy: /baggy|wide|loose|oversized|balloon|parachute|harem/i, distressed: /distress|ripped|frayed|destroyed|raw|worn/i,
  studded: /stud|rivet|spike|eyelet/i, straps: /strap|buckle|bondage|harness/i, patchwork: /patch/i, hooded: /hood/i, cropped: /crop/i,
  flared: /flare|bootcut/i, washed: /wash|faded|acid|vintage/i, camo: /camo/i, gothic: /goth|cross|skull|bone|occult/i,
  opium: /opium/i, techwear: /techwear|cyberpunk|futuristic/i, 'avant-garde': /avant/i, wasteland: /wasteland|apocalyp|post-/i,
  japanese: /japan|samurai|hakama|kimono|ninja|haori/i, wuxia: /wuxia|xianxia|dynasty|hanfu/i, corduroy: /corduroy/i, linen: /linen|cotton/i,
  knit: /knit|mohair|wool/i, zips: /\bzip/i, embroidered: /embroider/i, plaid: /plaid|check|tartan|flannel/i, stripes: /stripe/i,
  graphic: /graphic|print|logo/i, y2k: /y2k/i, layered: /layer|double|2 in 1|detachable/i, metal: /metal|chain|steel|silver/i,
  lace: /\blace\b|mesh|sheer/i, fitted: /fitted|slim|bodycon|seamless|corset/i, quilted: /quilt|puffer|down jacket/i, floral: /floral|flower/i,
  black: /black|noir|onyx/i, white: /white|cream|ivory|ecru/i, grey: /gr[ea]y|charcoal|heather/i, brown: /brown|tan\b|beige|khaki|camel/i,
  red: /\bred\b|burgundy|maroon/i, blue: /blue|navy|indigo/i, green: /green|olive/i, pink: /pink|purple/i,
};
const isWomens = s => /\b(women'?s?|female|for her|ladies)\b/i.test(s), isMens = s => /\b(men'?s?|male|for him)\b/i.test(s);
function dept(p, shop, forced, kind) {
  if (forced) return forced;
  if (shop.only) return shop.d;
  const named = p.title + ' | ' + p.product_type; // the name beats the tags
  let w = isWomens(named), m = isMens(named);
  if (!w && !m) { const t = p.tags.filter(t => !/size|guide|chart|gift|collection|review/i.test(t)); w = t.some(isWomens); m = t.some(isMens); }
  if (/\bunisex\b/i.test(named) || w && m) return 'u';
  if (w || m) return w ? 'w' : 'm';
  return shop.d === 'u' && (kind === 'Dresses' || kind === 'Skirts') ? 'w' : shop.d;
}
function clean(p, shop, forced) {
  const v = p.variants.filter(v => v.available);
  if (!v.length || !p.images.length) return null;
  const pick = s => (KINDS.find(([, re]) => re.test(s)) || [])[0];
  const title = p.title.replace(/^[A-Z]?\d{3,5}\s*[-–]\s*/, '').trim(); // some shops start names with a stock number
  if (pick(title) === 'Skip' || pick(p.product_type) === 'Skip' || /\b(PS|GS|TD|TDV|PSV)\b/.test(title)) return null;
  const kind = (shop.any ? pick(p.product_type || '') || pick(title) : pick(title) || pick(p.product_type || '')) || 'Other';
  if (kind === 'Other' && !shop.any) return null;
  const price = Math.min(...v.map(x => +x.price));
  if (!(price > 0 && price < 10000)) return null; // some shops list a few prices in another currency
  const text = [title, p.product_type, ...p.tags.filter(t => t.length < 30)].join(' ');
  const g = [...shop.g];
  for (const k in shop.also || {}) if (!g.includes(k) && shop.also[k].test(title + ' ' + p.product_type + (shop.any ? ' ' + text : ''))) g.push(k);
  const f = ['kind:' + kind, 'shop:' + shop.name, 'price:' + (price < 60 ? 'under $60' : price < 130 ? '$60 to $130' : price < 300 ? '$130 to $300' : 'over $300')];
  for (const k in LOOKS) if (LOOKS[k].test(text)) f.push('look:' + k);
  g.forEach(k => f.push('style:' + k));
  return { id: shop.name + '/' + p.id, t: title, s: shop.name, p: price, u: shop.base + '/products/' + encodeURIComponent(decodeURIComponent(p.handle)),
    i: p.images.slice(0, 5).map(x => x.src).filter(x => x.startsWith('https://')), f, g, d: dept(p, shop, forced, kind) };
}
