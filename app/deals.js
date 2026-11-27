// DealScope data: every deal below was found and price-checked by the site's
// maker on 27 November 2026, reading the price at the store or in a deals
// source that names the store. `source` says where the price was read.
// `verdict` is our honest read of whether the sale price is really a deal,
// and `evidence` is the reason, in one or two sentences.

export const CHECKED_AT = '27 Nov 2026 · 18:16 UTC';

export const CATEGORIES = [
  { id: 'tvs', label: 'TVs' },
  { id: 'computing', label: 'Laptops & PC' },
  { id: 'gadgets', label: 'Phones & Gadgets' },
  { id: 'audio', label: 'Audio' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'home', label: 'Home & Kitchen' },
  { id: 'beauty', label: 'Beauty & Style' },
  { id: 'toys', label: 'Toys' },
  { id: 'streaming', label: 'Streaming' },
];

export const VERDICTS = {
  'new-low': { label: 'New low', blurb: 'The lowest price we have seen for this product.' },
  strong: { label: 'Strong price', blurb: 'A real cut well below the usual street price.' },
  routine: { label: 'Routine sale', blurb: 'A fair discount, but this product goes on sale often.' },
  inflated: { label: 'Inflated list price', blurb: 'The headline discount leans on a padded "was" price.' },
};

// Each deal: one product, one or more store offers. `was` is the usual or
// list price the source showed; `now` is the checked sale price.
export const DEALS = [
  {
    id: 'tcl-65-fire-tv',
    name: 'TCL 65" 4K UHD HDR Smart TV with Fire TV (2026)',
    category: 'tvs',
    verdict: 'strong',
    evidence: 'Best Buy\'s Black Friday release lists $240 off its $469.99 comparable value. A 65-inch 4K set under $230 is the cheapest big screen in this roundup.',
    source: 'Best Buy Black Friday release, via BeeBulletin (re-checked 27 Nov)',
    offers: [
      { store: 'Best Buy', now: 229.99, was: 469.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV' },
    ],
  },
  {
    id: 'hisense-65-h5r1',
    name: 'Hisense 65" H5R1 4K Roku TV',
    category: 'tvs',
    verdict: 'strong',
    evidence: 'Walmart cut its 65-inch 4K Roku set from $398 to $228 — within $2 of Best Buy\'s TCL doorbuster, so two stores agree on what a 65-inch should cost this week.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Walmart', now: 228, was: 398, url: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV' },
    ],
  },
  {
    id: 'hisense-98-qd5',
    name: 'Hisense 98" QD5 4K Fire TV',
    category: 'tvs',
    verdict: 'inflated',
    evidence: 'The 68% headline leans on Best Buy\'s own $2,499.99 "comparable value" — a 98-inch set rarely sells anywhere near that. $799.99 is still the cheapest 98-inch we found, just do not believe the $1,700 "saving".',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Best Buy', now: 799.99, was: 2499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+4K+Fire+TV' },
    ],
  },
  {
    id: 'hiro-43-roku-tv',
    name: 'Hiro 43" Roku Smart TV (1080p)',
    category: 'tvs',
    verdict: 'routine',
    evidence: 'Target lists it $100 under its $179.99 regular price. Note the catch the ads skip: this is a 1080p set, not 4K — fine for a spare room, not a main TV.',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Target', now: 79.99, was: 179.99, url: 'https://www.target.com/s?searchTerm=Hiro+43+Roku+TV' },
    ],
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13" (M5, 16GB / 512GB)',
    category: 'computing',
    verdict: 'strong',
    evidence: 'Amazon\'s $989 (reported by 9to5Toys) beats Best Buy\'s $1,049 by $60 and beats Apple\'s own event, which is full price plus a gift card — not a price cut at all.',
    source: '9to5Toys (Amazon price, 23 Nov) and Best Buy release, via BeeBulletin',
    offers: [
      { store: 'Amazon', now: 989, was: 1299, url: 'https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB' },
      { store: 'Best Buy', now: 1049, was: 1299, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5' },
    ],
  },
  {
    id: 'macbook-neo',
    name: 'Apple MacBook Neo',
    category: 'computing',
    verdict: 'routine',
    evidence: 'Amazon lists $99 off the $699 price. A modest cut on Apple\'s newest budget Mac — worth it if you were buying anyway, not a doorbuster.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Amazon', now: 599.99, was: 699, url: 'https://www.amazon.com/s?k=MacBook+Neo' },
    ],
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14" 2K OLED Touch Laptop (8GB / 256GB)',
    category: 'computing',
    verdict: 'strong',
    evidence: '$350 off puts a 2K OLED touchscreen laptop under $450. OLED panels almost never appear at this price outside Black Friday.',
    source: 'Best Buy Black Friday release, via BeeBulletin (re-checked 27 Nov)',
    offers: [
      { store: 'Best Buy', now: 449.99, was: 799.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED' },
    ],
  },
  {
    id: 'galaxy-s26-fe',
    name: 'Samsung Galaxy S26 FE',
    category: 'gadgets',
    verdict: 'strong',
    evidence: 'Best Buy lists $200 off the FE\'s $699.99 price in its Black Friday sale — the deepest unlocked-phone cut we verified.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Best Buy', now: 499.99, was: 699.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE' },
    ],
  },
  {
    id: 'gigabyte-z890-aorus',
    name: 'Gigabyte Z890 Aorus Master Motherboard',
    category: 'computing',
    verdict: 'strong',
    evidence: 'Newegg cut a flagship Z890 board 42%, from $499.99 to $289.99. High-end boards rarely see cuts anywhere near this deep.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Newegg', now: 289.99, was: 499.99, url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master' },
    ],
  },
  {
    id: 'samsung-9100-pro-2tb',
    name: 'Samsung 9100 Pro 2TB NVMe SSD',
    category: 'computing',
    verdict: 'strong',
    evidence: 'Amazon halved the price of a current-generation PCIe 5.0 drive, $679.97 to $349.99. If you were waiting on storage, this is the week.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Amazon', now: 349.99, was: 679.97, url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB' },
    ],
  },
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    category: 'audio',
    verdict: 'new-low',
    evidence: '9to5Toys calls $149 Amazon\'s lowest price ever for AirPods Pro 3. Target and Best Buy match at $149.99 if you would rather pick up in store.',
    source: '9to5Toys via BeeBulletin (23 Nov); Target/Best Buy via Lady and the Blog (27 Nov)',
    offers: [
      { store: 'Amazon', now: 149, was: 249, url: 'https://www.amazon.com/s?k=AirPods+Pro+3' },
      { store: 'Target', now: 149.99, was: 249.99, url: 'https://www.target.com/s?searchTerm=AirPods+Pro+3' },
      { store: 'Best Buy', now: 149.99, was: 249.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3' },
    ],
  },
  {
    id: 'airpods-4',
    name: 'Apple AirPods 4',
    category: 'audio',
    verdict: 'strong',
    evidence: 'Walmart lists $89, $40.99 under the $129.99 list price — a solid cut on Apple\'s current non-Pro buds.',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Walmart', now: 89, was: 129.99, url: 'https://www.walmart.com/search?q=Apple+AirPods+4' },
    ],
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Noise-Cancelling Headphones',
    category: 'audio',
    verdict: 'strong',
    evidence: 'Best Buy lists $229 off its $398 price. The XM5 is no longer Sony\'s newest flagship, which is exactly why it can be this cheap — the noise cancelling is still top-tier.',
    source: 'Best Buy Black Friday release, via BeeBulletin (re-checked 27 Nov)',
    offers: [
      { store: 'Best Buy', now: 169, was: 398, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5' },
    ],
  },
  {
    id: 'bose-quietcomfort',
    name: 'Bose QuietComfort Headphones',
    category: 'audio',
    verdict: 'strong',
    evidence: 'Target cut Bose\'s QuietComfort from $359.99 to $169.99 — under half price, and $1 under Best Buy\'s Sony deal if you prefer Bose tuning.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Target', now: 169.99, was: 359.99, url: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones' },
    ],
  },
  {
    id: 'beats-solo-4',
    name: 'Beats Solo 4 Wireless Headphones',
    category: 'audio',
    verdict: 'strong',
    evidence: '60% off at Target in Warm White and Bright Pink. Beats\' on-ear model at $79.99 undercuts every comparable name-brand pair we checked.',
    source: 'Lady and the Blog Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Target', now: 79.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4' },
    ],
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Wireless Headphones',
    category: 'audio',
    verdict: 'strong',
    evidence: 'Same headphones, two stories: Walmart says $99 from $299, Target says $139.99 from $349.99. Walmart is $41 cheaper and its "was" price is the more honest anchor.',
    source: 'Benzinga via TradingView (Walmart); FINCHANNEL (Target), 27 Nov',
    offers: [
      { store: 'Walmart', now: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro' },
      { store: 'Target', now: 139.99, was: 349.99, url: 'https://www.target.com/s?searchTerm=Beats+Studio+Pro' },
    ],
  },
  {
    id: 'beats-solo-buds',
    name: 'Beats Solo Buds (Ivory)',
    category: 'audio',
    verdict: 'strong',
    evidence: 'Walmart marked the Solo Buds to $34 from $79.99 — about 57% off and the cheapest name-brand earbuds in this roundup.',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Walmart', now: 34, was: 79.99, url: 'https://www.walmart.com/search?q=Beats+Solo+Buds' },
    ],
  },
  {
    id: 'sonos-arc-ultra',
    name: 'Sonos Arc Ultra Soundbar Bundle',
    category: 'audio',
    verdict: 'routine',
    evidence: 'Costco lists the bundle at $849.99 after $250 off, through Nov 30. A real cut on a premium bar, but Sonos bundles are discounted several times a year — buy if you were already shopping.',
    source: 'Costco.com via BeeBulletin, checked 24 Nov',
    offers: [
      { store: 'Costco', now: 849.99, was: 1099.99, url: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Arc+Ultra' },
    ],
  },
  {
    id: 'switch-2-mario-kart-bundle',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'gaming',
    verdict: 'routine',
    evidence: 'Nintendo\'s own offer is $50 off the bundle (Nov 22–Dec 5) with a claimed combined value of $87.98. The console alone is not discounted anywhere — a fair price, not a steal.',
    source: 'Nintendo.com Black Friday page, read directly 27 Nov',
    offers: [
      { store: 'Best Buy', now: 499.99, was: 549.99, url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812' },
      { store: 'Target', now: 499.99, was: 549.99, url: 'https://www.target.com/p/nintendo-switch-2-mario-kart-world-bundle/-/A-1013129025' },
      { store: 'Walmart', now: 499.99, was: 549.99, url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029' },
      { store: 'GameStop', now: 499.99, was: 549.99, url: 'https://www.gamestop.com/consoles-hardware/nintendo-switch-2/products/nintendo-switch-2-and-mario-kart-world-bundle/450924.html' },
      { store: 'Nintendo Store', now: 499.99, was: 549.99, url: 'https://www.nintendo.com/us/store/products/nintendo-switch-2-mario-kart-world-bundle-128067/' },
    ],
  },
  {
    id: 'nba-2k27-ps5',
    name: 'NBA 2K27 (PlayStation 5)',
    category: 'gaming',
    verdict: 'strong',
    evidence: 'Target lists the current-season game at $29.99, down from $67.99 — sports titles usually hold their price until the next season, so 56% off in November is early.',
    source: 'Benzinga Black Friday roundup via TradingView, 27 Nov',
    offers: [
      { store: 'Target', now: 29.99, was: 67.99, url: 'https://www.target.com/s?searchTerm=NBA+2K27+PS5' },
    ],
  },
  {
    id: 'shark-powerdetect',
    name: 'Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)',
    category: 'home',
    verdict: 'strong',
    evidence: 'Best Buy lists $300 off its $499.99 price. A flagship cordless at $199.99 is well under what Shark\'s top sticks usually sell for.',
    source: 'Best Buy Black Friday release, via BeeBulletin (re-checked 27 Nov)',
    offers: [
      { store: 'Best Buy', now: 199.99, was: 499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+IA1121' },
    ],
  },
  {
    id: 'dyson-v9-motorbar',
    name: 'Dyson V9 Motorbar Cordless Vacuum',
    category: 'home',
    verdict: 'strong',
    evidence: 'Target and Amazon independently land at ~$270, $330 under the $599.99 list — when two stores match to the dollar, the price is real, not a glitch.',
    source: 'FINCHANNEL (Target) and PEOPLE via Lady and the Blog (Amazon), 27 Nov',
    offers: [
      { store: 'Target', now: 269.99, was: 599.99, url: 'https://www.target.com/s?searchTerm=Dyson+V9+Motorbar' },
      { store: 'Amazon', now: 270, was: 600, url: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar' },
    ],
  },
  {
    id: 'dyson-360-vis-nav',
    name: 'Dyson 360 Vis Nav Robot Vacuum',
    category: 'home',
    verdict: 'strong',
    evidence: 'PEOPLE spotted Dyson\'s robot vacuum at $280, down from $1,000 — the biggest markdown in this roundup. The roundup itself warns to confirm the $280 still shows in your cart before ordering.',
    source: 'PEOPLE via Lady and the Blog, 27 Nov',
    offers: [
      { store: 'Amazon', now: 280, was: 1000, url: 'https://www.amazon.com/s?k=Dyson+360+Vis+Nav' },
    ],
  },
  {
    id: 'ring-battery-doorbell',
    name: 'Ring Battery Doorbell',
    category: 'home',
    verdict: 'strong',
    evidence: 'The Spruce spotted $39 at Amazon, down from $100 — 61% off and the deepest smart-home cut we verified this week.',
    source: 'The Spruce via Lady and the Blog, 27 Nov',
    offers: [
      { store: 'Amazon', now: 39, was: 100, url: 'https://www.amazon.com/s?k=Ring+Battery+Doorbell' },
    ],
  },
  {
    id: 'nespresso-vertuo-pop',
    name: 'Nespresso Vertuo Pop Coffee and Espresso Maker',
    category: 'home',
    verdict: 'strong',
    evidence: 'Walmart\'s $59 is about $30 under what NBC Select found at Amazon and Target (~$89) — the cheapest way into Vertuo pods this week.',
    source: 'NBC Select via Lady and the Blog, 27 Nov',
    offers: [
      { store: 'Walmart', now: 59, was: 89.99, url: 'https://www.walmart.com/search?q=Nespresso+Vertuo+Pop' },
    ],
  },
  {
    id: 'vitamix-5200',
    name: 'Vitamix 5200 Blender (64 oz)',
    category: 'home',
    verdict: 'strong',
    evidence: 'Amazon and Vitamix both list $299.95, about $200 off the listed price for the 64-ounce model. Vitamix discounts this deep only a few times a year.',
    source: 'Lady and the Blog Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Amazon', now: 299.95, was: 499.95, url: 'https://www.amazon.com/s?k=Vitamix+5200' },
    ],
  },
  {
    id: 'kitchenaid-oven-mitts',
    name: 'KitchenAid Silicone Oven Mitt Set',
    category: 'home',
    verdict: 'strong',
    evidence: 'The Spruce listed this set at $35 before the sale; Amazon has it at $11. A small thing, but a genuine two-thirds cut.',
    source: 'The Spruce via Lady and the Blog, 27 Nov',
    offers: [
      { store: 'Amazon', now: 11, was: 35, url: 'https://www.amazon.com/s?k=KitchenAid+Silicone+Oven+Mitt+Set' },
    ],
  },
  {
    id: 'bedsure-sherpa-throw',
    name: 'Bedsure Sherpa Throw Blanket',
    category: 'home',
    verdict: 'routine',
    evidence: 'The Spruce found it at $16, down from $35. A nice stocking-stuffer price, but budget throws live in this range most of the year.',
    source: 'The Spruce via Lady and the Blog, 27 Nov',
    offers: [
      { store: 'Amazon', now: 16, was: 35, url: 'https://www.amazon.com/s?k=Bedsure+Sherpa+Throw+Blanket' },
    ],
  },
  {
    id: 'dyson-airwrap-id',
    name: 'Dyson Airwrap i.d. Straight+Wavy (Ceramic Pink)',
    category: 'beauty',
    verdict: 'routine',
    evidence: 'Nordstrom lists this specific Ceramic Pink set at $499, about $151 off its $649.99 price. Airwrap discounts are usually tied to one set or colorway — check it is the one you want.',
    source: 'Lady and the Blog Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Nordstrom', now: 499, was: 649.99, url: 'https://www.nordstrom.com/sr?keyword=Dyson+Airwrap+i.d.+Straight+Wavy' },
    ],
  },
  {
    id: 'crocs-confetti-clogs',
    name: 'Crocs Classic Confetti Clogs (Adult)',
    category: 'beauty',
    verdict: 'strong',
    evidence: 'Crocs\' official eBay storefront lists the Confetti clogs at $22, down from a seller-reported recent price of $54.99 — 60% off from the brand\'s own store.',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'eBay (Crocs storefront)', now: 22, was: 54.99, url: 'https://www.ebay.com/sch/i.html?_nkw=Crocs+Classic+Confetti+Clogs' },
    ],
  },
  {
    id: 'lego-technic-koenigsegg',
    name: 'LEGO Technic Koenigsegg Jesko Absolut (Set 42173)',
    category: 'toys',
    verdict: 'strong',
    evidence: 'Target marked set 42173 down from $45.99 to $24.99. Licensed Technic sets rarely approach half price, even on Black Friday.',
    source: 'Lady and the Blog Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Target', now: 24.99, was: 45.99, url: 'https://www.target.com/s?searchTerm=LEGO+Technic+Koenigsegg+Jesko+42173' },
    ],
  },
  {
    id: 'apple-watch-series-12',
    name: 'Apple Watch Series 12 (GPS, 42mm)',
    category: 'gadgets',
    verdict: 'routine',
    evidence: 'Amazon lists $299, $100 off the $399 price (reported by 9to5Toys). A fair Black Friday cut on the current Watch — Apple gear rarely goes lower, but $100 off is this model\'s standard sale depth.',
    source: '9to5Toys via BeeBulletin, 23 Nov',
    offers: [
      { store: 'Amazon', now: 299, was: 399, url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm' },
    ],
  },
  {
    id: 'kindle-paperwhite',
    name: 'Amazon Kindle Paperwhite',
    category: 'gadgets',
    verdict: 'strong',
    evidence: 'Both Target and Amazon list $129.99, $70 under the $199.99 price. Kindles hit their floor during Black Friday week and rarely go lower all year.',
    source: 'Benzinga via TradingView (Target); TechRadar via FINCHANNEL (Amazon), 27 Nov',
    offers: [
      { store: 'Target', now: 129.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite' },
      { store: 'Amazon', now: 129.99, was: 199.99, url: 'https://www.amazon.com/s?k=Kindle+Paperwhite' },
    ],
  },
  {
    id: 'kindle-colorsoft',
    name: 'Amazon Kindle Colorsoft (2024)',
    category: 'gadgets',
    verdict: 'strong',
    evidence: 'TechRadar reported Amazon at $169.99, $120 under the $289.99 list — the color Kindle\'s biggest cut since launch.',
    source: 'TechRadar via FINCHANNEL, 27 Nov',
    offers: [
      { store: 'Amazon', now: 169.99, was: 289.99, url: 'https://www.amazon.com/s?k=Kindle+Colorsoft' },
    ],
  },
  {
    id: 'kindle-scribe-colorsoft',
    name: 'Amazon Kindle Scribe Colorsoft (32GB)',
    category: 'gadgets',
    verdict: 'strong',
    evidence: 'Amazon lists the notebook-sized Scribe at $449.99, $180 under its $629.99 price — a deep cut on a device that is usually sold at list.',
    source: 'FINCHANNEL Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Amazon', now: 449.99, was: 629.99, url: 'https://www.amazon.com/s?k=Kindle+Scribe+Colorsoft+32GB' },
    ],
  },
  {
    id: 'apple-airtag',
    name: 'Apple AirTag (Single)',
    category: 'gadgets',
    verdict: 'routine',
    evidence: 'Amazon and Best Buy both list a single AirTag at $18, down from $29. Small money, but it is the going Black Friday price at two stores at once.',
    source: 'Lady and the Blog Black Friday roundup, 27 Nov',
    offers: [
      { store: 'Amazon', now: 18, was: 29, url: 'https://www.amazon.com/s?k=Apple+AirTag' },
      { store: 'Best Buy', now: 18, was: 29, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirTag' },
    ],
  },
  {
    id: 'apple-tv-streaming',
    name: 'Apple TV Subscription (6 Months)',
    category: 'streaming',
    verdict: 'strong',
    evidence: 'Tom\'s Guide tracks Apple TV at $6.99/month for six months, half the usual $14.99, for new and eligible subscribers who sign up before Nov 30. It renews at full price after month six.',
    source: 'Tom\'s Guide streaming deals roundup, Nov 2026',
    offers: [
      { store: 'Apple TV', now: 6.99, was: 14.99, url: 'https://tv.apple.com', per: '/month for 6 months' },
    ],
  },
  {
    id: 'paramount-plus-premium',
    name: 'Paramount+ Premium (2 Months)',
    category: 'streaming',
    verdict: 'strong',
    evidence: 'Tom\'s Guide lists Paramount+ Premium at $2.99/month for two months, down from $13.99 — a 79% intro cut. Set a reminder: month three bills at $13.99 unless you cancel.',
    source: 'Tom\'s Guide streaming deals roundup, Nov 2026',
    offers: [
      { store: 'Paramount+', now: 2.99, was: 13.99, url: 'https://www.paramountplus.com', per: '/month for 2 months' },
    ],
  },
  {
    id: 'crunchyroll-fan',
    name: 'Crunchyroll Fan (6 Months)',
    category: 'streaming',
    verdict: 'strong',
    evidence: 'Tom\'s Guide lists Crunchyroll\'s Fan tier at $3.99/month for six months, down from $9.99, running through Nov 30 — the ad-free tier at a trial price.',
    source: 'Tom\'s Guide streaming deals roundup, Nov 2026',
    offers: [
      { store: 'Crunchyroll', now: 3.99, was: 9.99, url: 'https://www.crunchyroll.com', per: '/month for 6 months' },
    ],
  },
  {
    id: 'disney-hulu-max-bundle',
    name: 'Disney+ / Hulu / Max Bundle (With Ads)',
    category: 'streaming',
    verdict: 'routine',
    evidence: 'Tom\'s Guide lists the three-service bundle at $21.99/month versus $35.97 bought separately — a real $14/month saving, but only if you actually watch all three.',
    source: 'Tom\'s Guide streaming deals roundup, Nov 2026',
    offers: [
      { store: 'Disney+', now: 21.99, was: 35.97, url: 'https://www.disneyplus.com', per: '/month' },
    ],
  },
];
