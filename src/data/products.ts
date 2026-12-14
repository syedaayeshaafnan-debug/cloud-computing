import { Product } from '../types/sipSpark';

export const HERO_COLLECTION_IMAGE =
  '/src/assets/images/hero_sip_spark_collection_1796811586738.jpg';

export const STORY_CRAFT_IMAGE =
  '/src/assets/images/story_botanical_craft_1796811588032.jpg';

export const LIFESTYLE_POUR_IMAGE =
  '/src/assets/images/lifestyle_poured_glass_ritual_1796893377583.jpg';

export const WHOLESALE_COUNTER_IMAGE =
  '/src/assets/images/wholesale_cafe_bar_counter_1796893378330.jpg';

export const GLASS_TRIO_IMAGE =
  '/src/assets/images/glass_pour_trio_collection_1796893921118.jpg';

export const GLASS_STEMWARE_IMAGE =
  '/src/assets/images/glass_botanical_stemware_duo_1796893920768.jpg';

export const GLASS_CARAFE_POUR_IMAGE =
  '/src/assets/images/glass_carafe_ice_pour_1796893920974.jpg';

export const FREE_DELIVERY_THRESHOLD = 1200;
export const STANDARD_DELIVERY_FEE = 90;

export const BRAND_PALETTE_SWATCHES = [
  { name: 'Baby Pink', hex: '#F9D5E5', note: 'Rose & Lychee Editions' },
  { name: 'Soft Lavender', hex: '#DFD3F2', note: 'Lavender Chamomile Editions' },
  { name: 'Warm Beige', hex: '#E8DCCB', note: 'Vanilla Fig & Travertine' },
  { name: 'Crisp White', hex: '#FFFFFF', note: 'Editorial Storefront Canvas' },
  { name: 'Cool Grey', hex: '#D2D2D8', note: 'Brushed Steel & Mineral Ink' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ss-rose-lychee',
    slug: 'rose-lychee-spark',
    name: 'Rose & Lychee Spark',
    category: 'Botanical Sparklers',
    format: '275ml Frosted Glass',
    shortNote: 'Damask rose hydrosol · chilled white lychee · crisp mineral fizz',
    description:
      'Steam-distilled Kannauj damask rose water layered over cold-pressed white lychee nectar and bright citrus zest. Carbonated at low temperature for delicate, champagne-fine bubbles.',
    tastingNotes: ['Floral Rose', 'Velvet Lychee', 'Clean Mineral Finish'],
    ingredients:
      'Triple-filtered sparkling spring water, organic lychee puree (18%), steam-distilled damask rose hydrosol, raw cane nectar, fresh lime juice, natural hibiscus extract.',
    servingSuggestion:
      'Serve chilled at 4°C in a stemless flute or coupe glass with a single rose petal.',
    originSourcing:
      'Morning-harvested Rosa damascena from Kannauj paired with single-orchard Shahi lychees from Muzaffarpur.',
    carbonationProfile: 'Fine Champagne Pinpoint · 4.2 vol CO₂',
    foodPairings: [
      'Almond & pistachio frangipane tart',
      'Fresh burrata with stone fruit',
      'Lightly spiced dim sum & dumplings',
    ],
    shelfLifeAndStorage: '12 months ambient · Store cool & chill 2 hrs prior to pour',
    imageUrl: '/src/assets/images/product_rose_lychee_spark_1796811586487.jpg',
    availability: 'In Stock',
    featured: true,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 275ml', price: 160 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 275ml', price: 900, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 275ml', price: 1720, savingsNote: 'Save ₹200' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '48 kcal' },
      { label: 'Total Carbohydrates', perServing: '11.4 g' },
      { label: 'Natural Fruit Sugars', perServing: '9.8 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '12 mg' },
    ],
  },
  {
    id: 'ss-lavender-chamomile',
    slug: 'lavender-chamomile-spark',
    name: 'Lavender & Chamomile Spark',
    category: 'Botanical Sparklers',
    format: '275ml Glass & Coupe Pour',
    shortNote: 'High-altitude lavender · Roman chamomile · crisp wildflower fizz',
    description:
      'Soft pastel-lavender botanical sparkler steeped with whole culinary lavender buds, calming Roman chamomile blossoms, and bright white grape verjuice. Engineered for evening unwinding over crystal ice.',
    tastingNotes: ['Culinary Lavender', 'Honeyed Chamomile', 'Crisp Verjuice'],
    ingredients:
      'Sparkling mineral spring water, cold-steeped Lavandula angustifolia infusion (15%), chamomile blossom extract, white grape verjuice, wildflower honey touch, butterfly pea & hibiscus tint.',
    servingSuggestion:
      'Pour gently into a chilled fluted stem glass over a clear ice sphere with a sprig of dried lavender.',
    originSourcing:
      'Organic Himalayan culinary lavender harvested at 1,800m paired with whole Roman chamomile flowers.',
    carbonationProfile: 'Delicate Velvety Fizz · 3.9 vol CO₂',
    foodPairings: [
      'Lemon thyme shortbread biscuits',
      'Goat cheese & fig crostini',
      'Poached pear & mascarpone tart',
    ],
    shelfLifeAndStorage: '12 months ambient · Best served chilled at 4°C',
    imageUrl: '/src/assets/images/product_lavender_chamomile_glass_1796893917911.jpg',
    availability: 'In Stock',
    featured: true,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 275ml', price: 175 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 275ml', price: 990, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 275ml', price: 1890, savingsNote: 'Save ₹210' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '42 kcal' },
      { label: 'Total Carbohydrates', perServing: '9.8 g' },
      { label: 'Natural Fruit Sugars', perServing: '8.2 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '11 mg' },
    ],
  },
  {
    id: 'ss-fig-toasted-vanilla',
    slug: 'fig-toasted-vanilla-tonic',
    name: 'Fig & Toasted Vanilla Tonic',
    category: 'Craft Sodas',
    format: '275ml Clear Glass',
    shortNote: 'Sun-dried black fig · toasted Bourbon vanilla · warm beige dry tonic',
    description:
      'Our signature warm-beige botanical tonic: slow-macerated black fig nectar layered with toasted Madagascar vanilla bean, subtle toasted oak notes, and crisp gentian root.',
    tastingNotes: ['Caramelized Fig', 'Toasted Vanilla Pod', 'Dry Botanical Bitters'],
    ingredients:
      'Triple-filtered sparkling spring water, macerated black fig extract (16%), toasted Madagascar vanilla bean infusion, organic agave, gentian & cinchona bark bitters.',
    servingSuggestion:
      'Serve in a cut crystal highball glass over large clear ice cubes with a split vanilla bean.',
    originSourcing:
      'Sun-ripened orchard figs macerated alongside whole cured Bourbon vanilla pods.',
    carbonationProfile: 'Crisp Highball Sparkle · 4.1 vol CO₂',
    foodPairings: [
      'Warm butter croissants & pain au chocolat',
      'Roasted walnut & aged gruyere',
      'Espresso tiramisu & hazelnut praline',
    ],
    shelfLifeAndStorage: '12 months ambient · Store in a cool pantry',
    imageUrl: '/src/assets/images/product_beige_fig_vanilla_glass_1796893919634.jpg',
    availability: 'In Stock',
    featured: true,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 275ml', price: 175 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 275ml', price: 990, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 275ml', price: 1890, savingsNote: 'Save ₹210' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '49 kcal' },
      { label: 'Total Carbohydrates', perServing: '11.5 g' },
      { label: 'Natural Fruit Sugars', perServing: '9.6 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '14 mg' },
    ],
  },
  {
    id: 'ss-white-peach-yuzu',
    slug: 'white-peach-yuzu-fizz',
    name: 'White Peach & Yuzu Fizz',
    category: 'Craft Sodas',
    format: '275ml Clear Glass',
    shortNote: 'Sun-ripened white peach · aromatic Japanese yuzu · dry crisp finish',
    description:
      'Velvety white peach juice lifted by tart yuzu peel oil and crisp botanical bitters. Crafted as a bright afternoon refresher or an elevated zero-proof aperitif.',
    tastingNotes: ['Juicy White Peach', 'Aromatic Yuzu', 'Light Bitters'],
    ingredients:
      'Sparkling mineral water, white peach juice (20%), cold-pressed yuzu juice (4%), organic agave, gentian root infusion, pink fruit essence.',
    servingSuggestion:
      'Pour over a large clear ice cube in a crystal rocks glass with a twist of fresh lemon peel.',
    originSourcing:
      'Himachal orchard white peaches cold-pressed with aromatic yuzu citrus from Kochi Prefecture.',
    carbonationProfile: 'Crisp Aperitif Fizz · 3.8 vol CO₂',
    foodPairings: [
      'Butter croissants & apricot danishes',
      'Grilled halloumi & herb flatbreads',
      'Avocado sushi & citrus sashimi',
    ],
    shelfLifeAndStorage: '12 months ambient · Best served chilled at 4°C',
    imageUrl: '/src/assets/images/product_white_peach_fizz_1796811586285.jpg',
    availability: 'In Stock',
    featured: false,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 275ml', price: 160 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 275ml', price: 900, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 275ml', price: 1720, savingsNote: 'Save ₹200' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '52 kcal' },
      { label: 'Total Carbohydrates', perServing: '12.2 g' },
      { label: 'Natural Fruit Sugars', perServing: '10.5 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '10 mg' },
    ],
  },
  {
    id: 'ss-hibiscus-mint',
    slug: 'hibiscus-mint-spritz',
    name: 'Hibiscus & Mint Spritz',
    category: 'Botanical Sparklers',
    format: '330ml Matte Can',
    shortNote: 'Steeped crimson hibiscus · garden spearmint · lively tart sparkle',
    description:
      'Whole dried hibiscus calyces slow-steeped with crushed garden spearmint and pink Himalayan salt. Packaged in our signature matte baby-pink aluminum can for peak chill.',
    tastingNotes: ['Tart Hibiscus', 'Cooling Spearmint', 'Crisp Salinity'],
    ingredients:
      'Sparkling spring water, steeped hibiscus petal infusion (24%), cold-extracted spearmint distillate, white grape must, pink mineral salt.',
    servingSuggestion:
      'Enjoy ice-cold straight from the matte can or poured into a chilled highball glass with mint sprigs.',
    originSourcing:
      'Sun-dried Sabdariffa hibiscus petals steeped with high-altitude Nilgiri garden spearmint.',
    carbonationProfile: 'Brisk Tonic Sparkle · 4.0 vol CO₂',
    foodPairings: [
      'Crispy falafel & tahini bowls',
      'Dark chocolate berry tarts',
      'Aged sharp cheddar & sea-salt crackers',
    ],
    shelfLifeAndStorage: '14 months ambient · Matte aluminum chills in 25 mins',
    imageUrl: '/src/assets/images/product_hibiscus_mint_spritz_1796811586712.jpg',
    availability: 'In Stock',
    featured: false,
    packOptions: [
      { id: 'single', label: 'Single Can', unitsLabel: '1 × 330ml', price: 140 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 330ml', price: 790, savingsNote: 'Save ₹50' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 330ml', price: 1500, savingsNote: 'Save ₹180' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '38 kcal' },
      { label: 'Total Carbohydrates', perServing: '8.8 g' },
      { label: 'Natural Fruit Sugars', perServing: '7.4 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '24 mg' },
    ],
  },
  {
    id: 'ss-grapefruit-elderflower',
    slug: 'grapefruit-elderflower-tonic',
    name: 'Pink Grapefruit & Elderflower',
    category: 'Craft Sodas',
    format: '330ml Frosted Glass',
    shortNote: 'Ruby pink grapefruit · wild elderflower blossom · balanced dry tonic',
    description:
      'Bright ruby pink grapefruit zest balanced against delicate wild-harvested elderflower cordial and natural cinchona bark. Dry, aromatic, and endlessly refreshing.',
    tastingNotes: ['Zesty Grapefruit', 'Sweet Elderflower', 'Subtle Tonic Bite'],
    ingredients:
      'Carbonated spring water, cold-pressed pink grapefruit juice (16%), elderflower blossom extract, raw cane syrup, natural cinchona bark extract.',
    servingSuggestion:
      'Serve cold in a balloon glass with a dehydrated pink grapefruit wheel and a sprig of thyme.',
    originSourcing:
      'Cold-pressed ruby pink grapefruit balanced with wild-foraged Sambucus nigra elderflower blossoms.',
    carbonationProfile: 'High-Retention Dry Tonic · 4.4 vol CO₂',
    foodPairings: [
      'Smoked salmon & caper tartines',
      'Lemon olive oil cake',
      'Wood-fired Margherita flatbread',
    ],
    shelfLifeAndStorage: '12 months ambient · Store away from direct sunlight',
    imageUrl: '/src/assets/images/product_grapefruit_elderflower_1796811588566.jpg',
    availability: 'Small Batch',
    featured: false,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 330ml', price: 170 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 330ml', price: 960, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 330ml', price: 1840, savingsNote: 'Save ₹200' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '46 kcal' },
      { label: 'Total Carbohydrates', perServing: '10.6 g' },
      { label: 'Natural Fruit Sugars', perServing: '9.1 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '14 mg' },
    ],
  },
  {
    id: 'ss-blood-orange-bergamot',
    slug: 'blood-orange-bergamot-spritz',
    name: 'Blood Orange & Bergamot',
    category: 'Craft Sodas',
    format: '275ml Frosted Glass',
    shortNote: 'Coral blood orange · aromatic Calabrian bergamot · bittersweet sparkle',
    description:
      'Sun-ripened blood orange juice infused with cold-pressed bergamot peel oil and delicate pink peppercorn spice. Built for sunset spritzes and savory pairings.',
    tastingNotes: ['Coral Blood Orange', 'Earl Grey Bergamot', 'Soft Spice'],
    ingredients:
      'Sparkling spring water, blood orange juice (19%), cold-pressed Calabrian bergamot oil, organic agave nectar, pink peppercorn maceration.',
    servingSuggestion:
      'Pour over chilled cubed ice in a rocks glass with an expressed orange peel.',
    originSourcing:
      'Moro blood orange harvest combined with steam-extracted bergamot peel essence.',
    carbonationProfile: 'Medium Spritz Bubble · 3.9 vol CO₂',
    foodPairings: [
      'Aged parmesan & rosemary focaccia',
      'Citrus ricotta cannoli',
      'Charred asparagus & poached egg',
    ],
    shelfLifeAndStorage: '12 months ambient · Best served at 4°C',
    imageUrl: '/src/assets/images/product_blood_orange_bergamot_1796893376688.jpg',
    availability: 'In Stock',
    featured: false,
    packOptions: [
      { id: 'single', label: 'Single Bottle', unitsLabel: '1 × 275ml', price: 165 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 275ml', price: 930, savingsNote: 'Save ₹60' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 275ml', price: 1780, savingsNote: 'Save ₹200' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '50 kcal' },
      { label: 'Total Carbohydrates', perServing: '11.8 g' },
      { label: 'Natural Fruit Sugars', perServing: '10.1 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '11 mg' },
    ],
  },
  {
    id: 'ss-sakura-vanilla-cream',
    slug: 'sakura-vanilla-cream-soda',
    name: 'Sakura & Vanilla Cream',
    category: 'Botanical Sparklers',
    format: '330ml Matte Can',
    shortNote: 'Cherry blossom infusion · Madagascar vanilla bean · silky fizz',
    description:
      'A refined botanical reimagining of classic cream soda—salted sakura cherry blossom petals steeped with whole Madagascar vanilla bean pods and crisp mineral fizz.',
    tastingNotes: ['Cherry Blossom', 'Whole Vanilla Bean', 'Silky Effervescence'],
    ingredients:
      'Sparkling mineral water, cherry blossom botanical distillate, Madagascar vanilla bean extract, white grape juice concentrate, tartaric acid, natural berry blush.',
    servingSuggestion:
      'Serve icy cold in a tall highball glass as an effortless dessert pairing.',
    originSourcing:
      'Pickled cherry blossom distillate layered with cold-percolated Bourbon vanilla.',
    carbonationProfile: 'Creamy Micro-Foam Fizz · 3.5 vol CO₂',
    foodPairings: [
      'Strawberry & mascarpone shortcake',
      'Matcha white chocolate cookies',
      'Warm caramelized brioche toast',
    ],
    shelfLifeAndStorage: '14 months ambient · Serve straight from fridge',
    imageUrl: '/src/assets/images/product_cherry_blossom_cream_1796893377906.jpg',
    availability: 'Small Batch',
    featured: false,
    packOptions: [
      { id: 'single', label: 'Single Can', unitsLabel: '1 × 330ml', price: 150 },
      { id: 'pack-6', label: '6-Pack Box', unitsLabel: '6 × 330ml', price: 850, savingsNote: 'Save ₹50' },
      { id: 'pack-12', label: '12-Pack Case', unitsLabel: '12 × 330ml', price: 1620, savingsNote: 'Save ₹180' },
    ],
    nutrition: [
      { label: 'Energy', perServing: '49 kcal' },
      { label: 'Total Carbohydrates', perServing: '11.6 g' },
      { label: 'Natural Fruit Sugars', perServing: '9.9 g' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Sodium', perServing: '18 mg' },
    ],
  },
  {
    id: 'ss-blush-tasting-flight',
    slug: 'blush-tasting-flight',
    name: 'The Blush Tasting Flight',
    category: 'Tasting Packs',
    format: '6-Bottle Gift Box',
    shortNote: 'Curated tasting carrier · Rose Lychee · Lavender · Fig Vanilla',
    description:
      'Our signature blush-and-grey rigid tasting box designed for dinner hosts, gifting, and first-time Sip Spark explorers. Packed with printed tasting & pairing cards inside the lid.',
    tastingNotes: ['Rose & Lychee', 'Lavender & Chamomile', 'Fig & Vanilla'],
    ingredients:
      'Includes two 275ml Rose & Lychee Spark, two 275ml Lavender & Chamomile Spark, and two 275ml Fig & Toasted Vanilla Tonics.',
    servingSuggestion:
      'Chill the entire carrier for 3 hours before dinner hosting or gifting.',
    originSourcing:
      'Hand-packed at our bottling atelier in 100% recyclable FSC cool-grey presentation board.',
    carbonationProfile: 'Mixed Flight · 3.8 – 4.4 vol CO₂',
    foodPairings: [
      'Evening grazing boards & soft cheeses',
      'Afternoon tea & patisserie spreads',
      'Hostess & milestone gifting',
    ],
    shelfLifeAndStorage: '12 months ambient · Includes printed tasting guide',
    imageUrl: '/src/assets/images/product_blush_tasting_flight_1796893374988.jpg',
    artworkVariant: 'blush-flight',
    availability: 'In Stock',
    featured: false,
    packOptions: [
      { id: 'pack-6', label: '6-Bottle Flight', unitsLabel: '6 Assorted Bottles', price: 920 },
      { id: 'pack-12', label: 'Double Flight (12)', unitsLabel: '12 Assorted Bottles', price: 1760, savingsNote: 'Save ₹80' },
    ],
    nutrition: [
      { label: 'Average Energy', perServing: '48 kcal' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Preservatives', perServing: 'None' },
      { label: 'Vegan & Gluten-Free', perServing: '100%' },
    ],
  },
  {
    id: 'ss-atelier-reserve-case',
    slug: 'atelier-reserve-case',
    name: 'Atelier Reserve Case',
    category: 'Tasting Packs',
    format: '12-Unit Mixed Case',
    shortNote: 'Complete Sip Spark cellar · 6 frosted glass bottles + 6 matte cans',
    description:
      'An architectural 12-unit presentation case housing six frosted botanical bottles alongside six matte baby-pink cans. Ideal for studio fridges, weekend hosting, and complimentary doorstep shipping.',
    tastingNotes: ['Glass & Matte Cans', 'Full Botanical Range', 'Free Delivery Eligible'],
    ingredients:
      'Includes 6 frosted glass bottles (Rose Lychee, Lavender Chamomile, Fig Vanilla) and 6 matte cans (Hibiscus Mint, Sakura Vanilla).',
    servingSuggestion:
      'Designed to slot neatly onto open pantry shelves or studio beverage coolers.',
    originSourcing:
      'Small-batch bottled & canned in the same weekly production cycle for peak freshness.',
    carbonationProfile: 'Full Effervescence Spectrum · 3.5 – 4.4 vol CO₂',
    foodPairings: [
      'Creative studio team lunches',
      'Weekend brunch & cocktail mixing',
      'Boutique zero-proof home bars',
    ],
    shelfLifeAndStorage: '12 months ambient · Ships with complimentary chilled delivery',
    imageUrl: '/src/assets/images/product_atelier_reserve_case_1796893376170.jpg',
    artworkVariant: 'atelier-case',
    availability: 'In Stock',
    featured: false,
    packOptions: [
      { id: 'pack-12', label: '12-Unit Reserve Case', unitsLabel: '12 Mixed Units', price: 1780, savingsNote: 'Free Shipping' },
    ],
    nutrition: [
      { label: 'Average Energy', perServing: '46 kcal' },
      { label: 'Added Refined Sugar', perServing: '0.0 g' },
      { label: 'Artificial Colors', perServing: 'None' },
      { label: 'Recyclable Packaging', perServing: '100%' },
    ],
  },
];

export const BOTANICAL_SOURCING_DIRECTORY = [
  {
    botanical: 'Damask Rose Hydrosol',
    region: 'Kannauj, Uttar Pradesh',
    method: 'Copper Alembic Steam Distillation',
    role: 'Lifted floral aroma without perfume bitterness',
  },
  {
    botanical: 'Himalayan Lavender & Chamomile',
    region: 'Kashmir & Himachal High Valleys',
    method: 'Cold Floral Steep & Verjuice Blend',
    role: 'Pastel lavender hue and serene herbal finish',
  },
  {
    botanical: 'Black Fig & Bourbon Vanilla',
    region: 'Pune Orchards & Madagascar',
    method: 'Whole-Pod Cold Percolation',
    role: 'Warm beige body and rounded dessert-tonic depth',
  },
  {
    botanical: 'White Peach & Shahi Lychee',
    region: 'Himachal & Muzaffarpur',
    method: 'Sub-8°C Cold Pressing',
    role: 'Natural fruit sweetness and pale blush body',
  },
  {
    botanical: 'Kochi Yuzu & Blood Orange',
    region: 'Kochi & Mediterranean Orchards',
    method: 'Cold Peel Oil Expression',
    role: 'Crisp citrus zest and clean dry finish',
  },
  {
    botanical: 'Hibiscus & Garden Spearmint',
    region: 'Nilgiri Foothills',
    method: '24-Hour Cold Maceration',
    role: 'Ruby-blush hue, tannic grip, cooling exhale',
  },
];

export const PACKAGING_METRICS = [
  { label: 'Flint Glass & Matte Cans', value: '100% Recyclable' },
  { label: 'Added Refined Sugar', value: '0.0 g Per Pour' },
  { label: 'Water Filtration', value: '3-Stage Mineral RO' },
  { label: 'Batch Size Limit', value: '2,400 Units / Run' },
];

export const DELIVERY_ZONES = [
  {
    zone: 'Metro Chilled Express',
    cities: 'Hyderabad, Bengaluru, Mumbai, Delhi NCR, Pune, Chennai',
    window: 'Same-day afternoon dispatch (orders before 2:00 PM)',
    packaging: 'Chilled thermal gel carrier',
  },
  {
    zone: 'Pan-India Insulated Courier',
    cities: 'All Tier-1 & Tier-2 serviceable pincodes',
    window: '2 – 4 business days from bottling atelier',
    packaging: 'Shock-tested fluted cool-grey & beige cartons',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We replaced our entire café afternoon soda menu with Sip Spark Rose & Lychee and Lavender Chamomile. Beverage attachment on pastry orders rose 34% in eight weeks.',
    author: 'Meera Nair',
    role: 'Founder, Atelier Bakehouse',
    city: 'Hyderabad',
  },
  {
    quote:
      'Ordering 24 cases for our studio launch took under two minutes on WhatsApp. Every frosted bottle and crystal glass pour looked effortless on the warm beige travertine bar.',
    author: 'Rohan Kulkarni',
    role: 'Creative Producer, Studio K',
    city: 'Bengaluru',
  },
  {
    quote:
      'Finally a sparkling botanical drink that tastes dry and grown-up without syrupy sweetness. Fig & Toasted Vanilla in a crystal highball is our weekly dinner staple.',
    author: 'Ananya Rao',
    role: 'Architect & Host',
    city: 'Mumbai',
  },
];
