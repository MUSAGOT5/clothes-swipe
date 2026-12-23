'use strict';
/* Styles people can pick, the shops behind each one, and how a shop's product becomes a card. */
const GENRES = [
  { k: 'classic', name: 'Old money', in: 'Dressed up' },
  { k: 'clean', name: 'Clean basics', in: 'Dressed up' },
  { k: 'emo', name: 'Emo', in: 'Drip' },
  { k: 'graphic', name: 'Graphic design', in: 'Drip' },
  { k: 'heavy', name: 'Heavier drip', in: 'Drip' },
  { k: 'light', name: 'Light drip', in: 'Drip' },
  { k: 'baggy', name: 'Baggy drip', in: 'Drip' },
  { k: 'y2k', name: 'Y2K drip', in: 'Drip' },
  { k: 'casual', name: 'Casual', in: 'Drip' },
  { k: 'soft', name: 'Soft drip', in: 'Drip', womens: true },
  { k: 'street', name: 'Street drip', in: "Where you'd wear it" },
  { k: 'night', name: 'Night drip', in: "Where you'd wear it" },
  { k: 'lounge', name: 'Comfy drip', in: "Where you'd wear it" },
  { k: 'gym', name: 'Gym drip', in: "Where you'd wear it" },
  { k: 'outdoor', name: 'Outdoor drip', in: "Where you'd wear it" },
  { k: 'vacation', name: 'Summer drip', in: "Where you'd wear it" },
  { k: 'techwear', name: 'Tech drip', in: 'Something different' },
  { k: 'hanfu', name: 'Hanfu & kimono', in: 'Something different' },
];
/* Every shop has a type, and the type decides how each piece is sorted:
   grown = dressier shops, drip = streetwear, dark = emo and avant-garde, plain = everyday clothes, own = everything goes in the styles listed in g. */
const CAN = { grown: ['classic', 'clean', 'vacation', 'lounge'], drip: ['emo', 'graphic', 'heavy', 'light', 'baggy', 'casual', 'street', 'night', 'lounge', 'vacation'],
  dark: ['emo', 'graphic', 'heavy', 'light', 'baggy', 'night'], plain: ['casual', 'clean', 'vacation'], own: [] };
const stylesOf = shop => [...new Set([...CAN[shop.type], ...(shop.g || []), ...Object.keys(shop.also || {})])];
const RE = {
  // Dressy or layered: long coats, knits, quarter-zips, trousers, loafers, suits, dress shirts, ties.
  dressy: /coat\b|trench|blazer|sport ?coat|\bsuit|trouser|dress (pant|shirt|shoe)|pleat|loafer|penny|tassel|weejun|derby|brogue|monk ?strap|(quarter|half|full|1\/4)[- ]?zip|turtleneck|mock ?neck|roll ?neck|cashmere|merino|\bwool|fisherman|sweater|cardigan|knit|tweed|flannel|corduroy|oxford|poplin|\bties?\b|\bvest\b|sweater polo|long[- ]sleeve.*polo|polo.*long[- ]sleeve/i,
  sporty: /universit|college|\bnfl\b|\bnba\b|\bmlb\b|new balance|north face|porsche|olympiacos|puma|care kit|cleaner|laces|shoe tree|bow ?tie|suspender/i,
  print: /\btees?\b|t-shirt|hoodie|hooded|crewneck|sweatshirt|long ?sleeve|thermal|\btank/i,
  plain: /basic|essential|blank|solid|\bplain\b|heavyweight tee|everyday|uniform/i,
  graphic: /graphic|print|\bscript|\bmerch\b|varsity|statement|slogan|skull(?! ?cap)|reaper|flame|\blogo\b|artwork|mural|graffiti|airbrush/i,
  loud: /distress|ripped|shredded|destroyed|\bstud|rhinestone|camo|flare|stacked|cargo|leopard|cheetah|patch|paint|splatter|graffiti|tie.?dye|embroid|flame|star\b|stars\b|skull|leather|waxed?\b|carpenter|double knee|parachute|kick\b|cross\b|jersey|track|velour|plaid|fringe|snake|croc|moto|biker|racing|mesh|fur\b/i,
  dark: /\bstud|spike|barbed|distress|shredded|destroyed|waxed?\b|leather|skull(?! ?cap)|reaper|skeleton|gothic|\bgoth\b|opium|widow|occult|\bbones\b|chrome|cross\b|cyber|vamp|demon|blood|thorn/i,
  bright: /pink|yellow|orange|\bgreen|purple|khaki|cream|white|\bblue|\btan\b|beige|sand\b|mint|lavender|teal|oat|camel/i,
  thin: /track ?pant|nylon|\bmesh\b|\bparachute|\blinen|lightweight|tank/i,
  night: /rhinestone|leather|velvet|satin|\bsilk|metallic|sequin|corset|crystal|\bfur\b|glitter|button[- ]?(up|down) shirt/i,
  lounge: /sweat ?(suit|pant|short)|\bsweats\b|sweatsuit|jogger|velour|lounge|\bfleece (pant|short|set)|pajama|\brobe\b|slipper|\bwaffle (knit )?set/i,
  baggy: /baggy|\bwide|loose|relaxed|parachute|barrel|balloon|oversized|\bjnco|jorts|3\/4|kick flare|super flare/i,
  vacation: /\blinen|resort|camp (collar|shirt)|crochet|cabana|hawaii|aloha|vacation|terry ?cloth|\bbeach|tropical(?! wool)|seersucker/i,
};
function sortPiece(kind, name, shop) {
  const g = new Set(shop.g || []), small = ['Accessories', 'Bags', 'Belts'].includes(kind), shoes = kind === 'Shoes';
  const heavyKind = ['Jackets', 'Hoodies and knits', 'Sets', 'Jeans', 'Robes and cloaks'].includes(kind) || kind === 'Pants' && !RE.thin.test(name) || shoes && /boot/i.test(name);
  if (shop.type === 'grown') {
    if (RE.sporty.test(name)) return [...g];
    if (RE.lounge.test(name) || /hoodie|sweatshirt/i.test(name)) { if (RE.lounge.test(name)) g.add('lounge'); if (!small && !shoes) g.add('clean'); }
    else if (kind === 'Shorts' || kind === 'Jeans' || /\btees?\b|t-shirt|henley|chino|short[- ]sleeve|sneaker|trainer|\btank/i.test(name)) g.add('clean');
    else if (small) { if (/\btie\b|\bties\b|scarf|belt|leather|suede|sunglass|\bhandkerchief|pocket square/i.test(name)) g.add('classic'); }
    else if (RE.dressy.test(name) || shoes || kind === 'Jackets') g.add('classic');
    else g.add('clean');
  } else if (shop.type === 'plain') {
    g.add('casual'); if (kind === 'Tops' && !RE.graphic.test(name) && /tee|henley|polo|oxford/i.test(name)) g.add('clean');
  } else if (shop.type === 'drip' || shop.type === 'dark') {
    const top = kind === 'Tops' || kind === 'Hoodies and knits';
    const graphic = top && (RE.graphic.test(name) || shop.prints && RE.print.test(name)) && !RE.plain.test(name);
    // Plain jeans, shirts and sweats. The small brands put a design on nearly everything, so theirs only count if the name says plain.
    const quiet = shop.type === 'drip' && (shop.everyday || RE.plain.test(name)) && !/\bnba\b|\bx\b|logo/i.test(name) && ['Jeans', 'Pants', 'Shorts', 'Tops', 'Hoodies and knits'].includes(kind) && !graphic && !RE.loud.test(name) && !RE.lounge.test(name);
    if (graphic) g.add('graphic');
    if (quiet) g.add('casual');
    else if (heavyKind) g.add('heavy');
    else if (kind === 'Tops' || kind === 'Shorts' || kind === 'Pants') g.add('light');
    if (shop.type === 'dark' || !small && RE.dark.test(name) && !RE.bright.test(name)) g.add('emo');
    if (RE.lounge.test(name) && shop.type === 'drip') g.add('lounge');
  }
  if (shop.type !== 'own' && ['Jeans', 'Pants', 'Shorts'].includes(kind) && RE.baggy.test(name)) g.add('baggy');
  if (shop.type !== 'own' && !small && RE.vacation.test(name)) g.add('vacation');
  if ((shop.type === 'drip' || shop.type === 'dark') && !small && !shoes && RE.night.test(name)) g.add('night');
  if (shop.type === 'drip' && (shop.street || !g.size)) g.add('street');
  return [...g].filter(k => stylesOf(shop).includes(k));
}
/* d: who the shop is for when a piece doesn't say (m, w or u for either). also: extra styles by keyword. prints: its tees and hoodies are mostly graphic.
   everyday: it also sells plain jeans, shirts and sweats. hot: the shop's own best-seller list, shown first. street: a proper streetwear label, so everything also counts as Street. Only shops priced in US dollars. */
const SHOPS = [
  // What ages 18 to 24 are wearing (checked December 2026)
  { name: 'Greedy Unit', base: 'https://greedyunit.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Taller de Rafa', base: 'https://tallerderafa.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'BAPE', base: 'https://us.bape.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Bstroy', base: 'https://bstroy.us', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'NOCTA', base: 'https://nocta.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'm', type: 'drip', everyday: true, street: true, also: { gym: /tech|tight|run|train/i } },
  { name: 'Kith', base: 'https://kith.com', feeds: [['', 1]], d: 'u', type: 'drip', everyday: true, street: true },
  { name: 'Madhappy', base: 'https://madhappy.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'drip', everyday: true, street: true },
  { name: 'Affliction', base: 'https://afflictionclothing.com', feeds: [['', 1]], d: 'm', type: 'drip', prints: true, g: ['y2k'] },
  { name: 'Ed Hardy', base: 'https://edhardyoriginals.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, g: ['y2k'] },
  { name: 'Von Dutch', base: 'https://vondutch.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, g: ['y2k'] },
  { name: 'JNCO', base: 'https://jnco.com', feeds: [['', 1]], d: 'u', type: 'drip', wmark: true, g: ['y2k'], also: { baggy: /^(?!.*(keychain|hat|cap|hoodie|jacket|tee|shirt)).*jet black|jean|\d\d["”]/i } },
  { name: 'Kody Phillips', base: 'https://kodyphillips.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'grown' },
  { name: 'Darc Sport', base: 'https://darcsport.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'own', g: ['gym'], also: { graphic: /tee|hoodie/i, emo: /thorn|skull|crown|reaper|demon/i } },
  { name: 'Gymshark', base: 'https://gymshark.com', hot: '/collections/trending', feeds: [['', 1]], d: 'u', type: 'own', g: ['gym'] },
  { name: 'Alphalete', base: 'https://www.alphaleteathletics.com', hot: '/collections/mens-best-sellers', feeds: [['', 1]], d: 'u', type: 'own', g: ['gym'] },
  { name: 'ASRV', base: 'https://asrv.com', hot: '/collections/bestsellers', feeds: [['', 1]], d: 'm', type: 'own', g: ['gym'] },
  { name: 'Comfrt', base: 'https://comfrt.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'own', g: ['lounge'] },
  { name: 'Set Active', base: 'https://setactive.co', hot: '/collections/bestsellers', feeds: [['', 1]], d: 'w', type: 'own', g: ['gym', 'lounge'], only: true },
  { name: 'Edikted', base: 'https://edikted.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'w', type: 'own', g: ['soft'], only: true, also: { night: /mini|corset|sequin|lace|satin|dress|off shoulder/i, baggy: /baggy|wide|low rise|jean/i } },
  { name: 'Brandy Melville', base: 'https://us.brandymelville.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['soft', 'casual'], only: true },
  { name: 'Dairy Boy', base: 'https://dairyboy.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['soft', 'lounge'], only: true },
  { name: 'Parke', base: 'https://parkeofficial.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['clean', 'casual'], only: true },
  { name: 'White Fox', base: 'https://whitefoxboutique.com', hot: '/collections/trending', feeds: [['', 1]], d: 'w', type: 'own', g: ['night'], only: true, also: { lounge: /lounge|hoodie|sweat|oversized|pyjama/i } },
  { name: 'Tiger Mist', base: 'https://tigermist.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['night'], only: true },
  { name: 'I.AM.GIA', base: 'https://iamgia.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['y2k', 'night'], only: true },
  { name: 'Motel Rocks', base: 'https://us.motelrocks.com', feeds: [['', 1]], d: 'w', type: 'own', g: ['y2k', 'night'], only: true },
  { name: 'Lioness', base: 'https://us.lionessfashion.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'w', type: 'own', g: ['night'], only: true, also: { baggy: /jean|baggy/i } },
  // Underground streetwear, small brands first
  { name: 'Tenth Series', base: 'https://tenthseries.art', feeds: [['', 1]], d: 'u', type: 'dark', prints: true },
  { name: 'Strive or Starve', base: 'https://striveorstarve.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Project MRCII', base: 'https://projectmrcii.co', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Bowl Department', base: 'https://bowldepartment.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Prospera', base: 'https://prosperabrand.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Animashaun', base: 'https://anima-shaun.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true },
  { name: 'EFX', base: 'https://efxapparel.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true },
  { name: 'Teo', base: 'https://teoclo.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Lithic', base: 'https://lithic.shop', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Saint Vanity', base: 'https://saintvanity.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Vertabrae', base: 'https://vertabrae.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true },
  { name: 'Guapi', base: 'https://guapi.ch', feeds: [['', 1]], d: 'u', type: 'dark' },
  { name: 'Warren Lotas', base: 'https://warrenlotas.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true },
  { name: 'Godspeed', base: 'https://godspeednewyork.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Sp5der', base: 'https://kingspider.co', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Glo Gang', base: 'https://glogangworldwide.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Hellstar', base: 'https://hellstar.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Pleasures', base: 'https://pleasuresnow.com', feeds: [['', 1]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Personsoul', base: 'https://personsoul.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'dark' },
  { name: 'MNML', base: 'https://mnml.la', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'm', type: 'drip', everyday: true },
  { name: 'Valabasas', base: 'https://valabasas.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'm', type: 'drip', everyday: true },
  { name: 'Serenede', base: 'https://serenede.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'm', type: 'drip', everyday: true },
  { name: 'Aelfric Eden', base: 'https://aelfriceden.com', hot: '/collections/trending', feeds: [['', 1]], d: 'u', type: 'drip', everyday: true },
  // Dressier shops
  { name: 'Cuts', base: 'https://cutsclothing.com', hot: '/collections/bestsellers', feeds: [['', 3]], d: 'm', type: 'grown' },
  { name: 'Thursday Boot Co.', base: 'https://thursdayboots.com', feeds: [['', 3]], d: 'm', type: 'grown' },
  { name: 'G.H.BASS', base: 'https://www.ghbass.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'm', type: 'grown' },
  { name: 'Velasca', base: 'https://www.velasca.com', feeds: [['', 3]], d: 'm', type: 'grown', codenames: true },
  { name: 'Todd Snyder', base: 'https://toddsnyder.com', hot: '/collections/best-selling', feeds: [['', 3]], d: 'm', type: 'grown' },
  { name: 'Aimé Leon Dore', base: 'https://www.aimeleondore.com', feeds: [['', 3]], d: 'm', type: 'grown' },
  { name: 'Drake’s', base: 'https://us.drakes.com', feeds: [['', 2]], d: 'm', type: 'grown' },
  { name: 'State & Liberty', base: 'https://stateandliberty.com', feeds: [['', 1]], d: 'm', type: 'grown' },
  { name: 'Naadam', base: 'https://naadam.co', hot: '/collections/bestsellers', feeds: [['', 2]], d: 'u', type: 'grown' },
  { name: 'Billy Reid', base: 'https://billyreid.com', hot: '/collections/mens-best-sellers', feeds: [['', 2]], d: 'm', type: 'grown' },
  { name: 'Techwear Storm', base: 'https://techwearstorm.com', feeds: [['', 4]], d: 'u', type: 'own', g: ['techwear'], also: { emo: /opium|avant|goth/i, hanfu: /kimono|haori|hakama|samurai/i }, any: true },
  { name: 'Fuga Studios', base: 'https://fuga-studios.com/en', feeds: [['', 2]], d: 'u', type: 'dark', any: true },
  { name: 'Hanfu Story', base: 'https://thehanfustory.com', feeds: [['/collections/hanfu-men', 1, 'm'], ['', 2]], d: 'w', type: 'own', g: ['hanfu'], any: true },
  { name: 'Thug Club', base: 'https://global.thugclub.store', feeds: [['', 2]], d: 'u', type: 'dark', prints: true, g: ['street'], any: true },
  { name: 'Jaded London', base: 'https://jadedldn.com/en-us', hot: '/collections/bestsellers', feeds: [['', 6]], d: 'w', type: 'own', g: ['night'], also: { light: /\btop\b|\btee\b|jersey|shorts/i, heavy: /jacket|hoodie|cargo|colossus|coat/i }, any: true },
  { name: 'Stüssy', base: 'https://www.stussy.com', feeds: [['', 2]], d: 'u', type: 'drip', everyday: true, prints: true, street: true },
  { name: 'Undefeated', base: 'https://undefeated.com', feeds: [['', 2]], d: 'm', type: 'drip', everyday: true, prints: true, street: true },
  { name: 'Represent', base: 'https://representclo.com', feeds: [['', 2]], d: 'm', type: 'drip', everyday: true, street: true, also: { gym: /\b247\b/ } },
  { name: 'Fear of God', base: 'https://www.fearofgod.com', feeds: [['', 1]], d: 'm', type: 'drip', everyday: true, street: true },
  { name: 'HUF', base: 'https://hufworldwide.com', hot: '/collections/best-sellers', feeds: [['/collections/womens', 1, 'u'], ['', 2]], d: 'm', type: 'drip', everyday: true, prints: true, street: true },
  { name: 'RIPNDIP', base: 'https://www.ripndipclothing.com', feeds: [['', 2]], d: 'u', type: 'drip', prints: true, street: true },
  { name: 'Killstar', base: 'https://us.killstar.com', hot: '/collections/bestsellers', feeds: [['', 3]], d: 'w', type: 'own', g: ['emo'] },
  { name: 'Blackcraft', base: 'https://www.blackcraftcult.com', feeds: [['', 1]], d: 'u', type: 'own', g: ['emo'] },
  { name: 'Dolls Kill', base: 'https://www.dollskill.com', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'w', type: 'own', g: ['night'], also: { emo: /goth|widow|punk/i } },
  { name: 'Everlane', base: 'https://www.everlane.com', hot: '/collections/mens-best-sellers', feeds: [['', 3]], d: 'w', type: 'grown' },
  { name: 'Taylor Stitch', base: 'https://www.taylorstitch.com', hot: '/collections/mens-best-sellers', feeds: [['', 2]], d: 'm', type: 'grown' },
  { name: 'Outerknown', base: 'https://www.outerknown.com', hot: '/collections/mens-best-sellers', feeds: [['', 2]], d: 'm', type: 'plain' },
  { name: 'Brixton', base: 'https://www.brixton.com', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'u', type: 'plain' },
  { name: 'Rowing Blazers', base: 'https://rowingblazers.com', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'u', type: 'grown' },
  { name: 'Marine Layer', base: 'https://www.marinelayer.com', feeds: [['', 2]], d: 'u', type: 'grown' },
  { name: 'YoungLA', base: 'https://www.youngla.com', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'u', type: 'own', g: ['gym'] },
  { name: 'Alo', base: 'https://www.aloyoga.com', hot: '/collections/bestsellers', feeds: [['', 2]], d: 'w', type: 'own', g: ['gym'] },
  { name: 'Cotopaxi', base: 'https://www.cotopaxi.com', hot: '/collections/best-sellers', feeds: [['', 2]], d: 'u', type: 'own', g: ['outdoor'] },
  { name: 'Topo Designs', base: 'https://topodesigns.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'own', g: ['outdoor'] },
  { name: 'tentree', base: 'https://www.tentree.com', hot: '/collections/best-sellers', feeds: [['', 1]], d: 'u', type: 'own', g: ['outdoor'], also: { casual: /\btee\b|t-shirt|crew|hoodie|pant/i } },
  { name: 'Princess Polly', base: 'https://us.princesspolly.com', hot: '/collections/best-selling', feeds: [['', 3]], d: 'w', type: 'own', g: ['night'], only: true, also: { vacation: /linen|crochet|beach|tropical/i } },
];
const KINDS = [
  ['Skip', /gift ?(card|box|wrap)|boxer|briefs?\b|\btrunk\b|thong|panty|panties|bikini|swim|underwear|lingerie|\bbras?\b|bralette|pasties|sticker|key ?chain|shipping|insurance|warranty|\bkids?\b|toddler|\bbaby\b|youth|\bbooks?\b|hardbound|poster|candle|skateboard|snowboard|\bdeck\b|\bmats?\b|\bmug\b|bottle|blanket(?! shirt| jacket| coat| lined)|towel|pillow|plush(?! ?(jacket|hoodie))|mystery|\bwigs?\b|tarot|oracle|incense|lighter|grinder|\bbong\b|air freshener|\brug\b|equipment only|dog|\bpet\b|boob|nude|naked|f[u*]ck|\bsexy?\b|dumbbell|\bpins?\b|patch set|parfum|perfume|fragrance|cologne|\bfan\b/i],
  ['Sets', /sweat ?suit|track ?suit|\b(full|track|knit|sweat|fleece|velour) set\b/i],
  ['Bags', /\bbags?\b|backpack|fanny|duff(le|el)|crossbody|satchel|\btotes?\b|hip pack|\bpurse\b/i],
  ['Belts', /\bbelts?\b(?!.*(skirt|dress|pant|jean|short|jacket|coat))/i],
  ['Shoes', /\bboots?\b(?! ?(cut|pant|jean|sock))|\bshoes?\b|sneaker|slipper|footwear|loafer|sandal|\bheels?\b|\bmules?\b|\bflats\b|platforms|trainer/i],
  ['Accessories', /bracelet|sweatband|wristband|necklace|earring|jewel|chain\b|\bring\b|glove|mitten|mask|glasses|eyewear|headwear|\btie\b|scarf|scarves|\bcaps?\b|\bhats?\b|beanie|balaclava|bandana|visor|brooch|\bsocks?\b|wallet|card holder|choker|hair ?(stick|pin|clip|accessor)|leg warmers?|tights/i],
  ['Dresses', /\bdress(es)?\b(?! ?(shirt|pant|shoe))|\bgown\b|playsuit|romper|\bjumpsuit|catsuit|bodycon/i],
  ['Skirts', /skirt|skort/i],
  ['Leggings', /leggings?\b/i],
  ['Shorts', /\b(long)?shorts?\b(?![ -]?sleeve)|jorts/i],
  ['Jeans', /jeans?\b|\bdenim$|denim - |denim (pant|trouser|bottom)/i],
  ['Pants', /pants?\b|\bsweats\b|trouser|hakama|jogger|\bcargos?\b|baggy|flared|straight leg|low rise|chino|overalls|bottoms/i],
  ['Robes and cloaks', /hanfu|\brobe\b|cloak|kimono|haori|poncho/i],
  ['Jackets', /jacket|coats?\b|\bsuits?\b|parka|anorak|windbreaker|sherpa|cwu|blazer|bomber|\bvests?\b|gilet|outerwear|puffer|\bshell\b/i],
  ['Hoodies and knits', /hoodie|sweat|jumper|knit(?! ?tops?)|cardigan|sweater|hooded|fleece|pullover|crewneck|\bcrew\b|quarter[- ]zip|(quarter|half)[- ]?zip|turtleneck|mock ?neck(?!.*(t-shirt|\btee\b))|roll ?neck|cashmere|\bzip[- ]?up\b|\bzip$/i],
  ['Tops', /shirt|thermal|ringer|\btops?\b|\btees?\b|\btank|henley|polo|sleeve|waffle|blouse|corset|bodysuit|cami\b|jersey|wovens?|flannel/i],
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
  boxy: /boxy/i, sporty: /jersey|track ?(suit|pant|jacket|top)|varsity|football|racing/i, tailored: /trouser|suit|blazer|pleat|tailored/i,
  sparkly: /rhinestone|crystal|sequin|glitter/i, 'animal print': /leopard|cheetah|zebra|snake|cow ?print/i, 'polka dots': /polka|\bdots?\b/i, babydoll: /baby ?doll|ruffle/i,
  black: /black|noir|onyx/i, white: /white|cream|ivory|ecru/i, grey: /gr[ea]y|charcoal|heather/i, brown: /brown|tan\b|beige|khaki|camel/i,
  red: /\bred\b|burgundy|maroon/i, blue: /blue|navy|indigo/i, green: /green|olive/i, pink: /pink|purple/i,
};
const isWomens = s => /\b(women'?s?|female|for her|ladies)\b/i.test(s), isMens = s => /\b(men'?s?|male|for him)\b/i.test(s);
function dept(p, shop, forced, kind) {
  if (forced) return forced;
  if (shop.only) return shop.d;
  if (shop.wmark && /^W\d* /.test(p.title)) return 'w'; // JNCO marks women's pieces with a W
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
  const g = sortPiece(kind, title + ' ' + (p.product_type || ''), shop);
  for (const k in shop.also || {}) if (!g.includes(k) && shop.also[k].test(title + ' ' + p.product_type + (shop.any ? ' ' + text : ''))) g.push(k);
  if (!g.length) return null;
  const f = ['kind:' + kind, 'shop:' + shop.name, 'price:' + (price < 60 ? 'under $60' : price < 130 ? '$60 to $130' : price < 300 ? '$130 to $300' : 'over $300')];
  for (const k in LOOKS) if (LOOKS[k].test(text)) f.push('look:' + k);
  g.forEach(k => f.push('style:' + k));
  // Velasca names pieces like "Selva", so say what it is too.
  return { id: shop.name + '/' + p.id, t: shop.codenames && p.product_type ? title + ' ' + p.product_type.toLowerCase() : title, s: shop.name, p: price, u: shop.base + '/products/' + encodeURIComponent(decodeURIComponent(p.handle)),
    i: p.images.slice(0, 5).map(x => x.src).filter(x => x.startsWith('https://')), f, g, d: dept(p, shop, forced, kind) };
}
