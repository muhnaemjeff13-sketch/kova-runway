(() => {
  'use strict';

  /* ========================================================================
     KOVA Core — Shared Catalog, Styling Bag, Favorites, Saved Drawer & Motion FX
     Loaded by both index.html and product.html (zero build step)
     ======================================================================== */

  const FREE_SHIPPING_THRESHOLD = 2500;
  const EXPRESS_SHIPPING_FEE = 150;

  const MEN_LOOKS = [
    {
      edit: 'men',
      index: 0,
      name: 'The City Edit',
      description: 'A charcoal ribbed knit, wide indigo denim, and low-profile suede runners.',
      image: 'assets/model-m-1.webp',
      srcset: '',
      products: ['knit-charcoal', 'denim-indigo', 'kova-low-01'],
    },
    {
      edit: 'men',
      index: 1,
      name: 'Gallery Opening',
      description: 'A crisp heavyweight white tee, washed charcoal denim, and minimalist court leather.',
      image: 'assets/model-m-2.webp',
      srcset: '',
      products: ['tee-white', 'denim-charcoal', 'kova-court-02'],
    },
    {
      edit: 'men',
      index: 2,
      name: 'Olive Study',
      description: 'Chunky olive knitwear over wide umber twill trousers. A grounded palette.',
      image: 'assets/model-m-3.webp',
      srcset: '',
      products: ['knit-olive', 'trouser-umber', 'kova-low-01'],
    },
    {
      edit: 'men',
      index: 3,
      name: 'After Hours',
      description: 'Matte noir jersey, relaxed indigo wide denim, and obsidian leather.',
      image: 'assets/model-m-4.webp',
      srcset: '',
      products: ['tee-noir', 'denim-indigo', 'kova-noir-03'],
    },
    {
      edit: 'men',
      index: 4,
      name: 'Autumn Layer',
      description: 'Rust-brown ribbed knitwear paired with washed charcoal wide denim.',
      image: 'assets/model-m-5.webp',
      srcset: '',
      products: ['knit-rust', 'denim-charcoal', 'kova-noir-03'],
    },
    {
      edit: 'men',
      index: 5,
      name: 'Studio Day',
      description: 'A heather 520gsm crewneck, easy indigo denim, and cream court leather.',
      image: 'assets/model-m-6.webp',
      srcset: '',
      products: ['crew-heather', 'denim-indigo', 'kova-court-02'],
    },
    {
      edit: 'men',
      index: 6,
      name: 'Midnight Street',
      description: 'A deep navy 520gsm crewneck, washed charcoal wide denim, and low-profile suede runners.',
      image: 'assets/model-m-7.png',
      srcset: '',
      products: ['crew-navy', 'denim-charcoal', 'kova-low-01'],
    },
  ];

  const WOMEN_LOOKS = [
    {
      edit: 'women',
      index: 0,
      name: 'Studio Minimal',
      description: 'A warm sand 520gsm crewneck, pleated wide espresso trousers, and cream court leather.',
      image: 'assets/model-w-1.png',
      srcset: '',
      products: ['crew-sand', 'trouser-espresso', 'kova-court-02'],
    },
    {
      edit: 'women',
      index: 1,
      name: 'Brutalist Knit',
      description: 'Heavy charcoal turtleneck knit paired with fluid slate wool trousers and noir leather.',
      image: 'assets/model-w-2.png',
      srcset: '',
      products: ['knit-turtleneck', 'trouser-slate', 'kova-noir-03'],
    },
    {
      edit: 'women',
      index: 2,
      name: 'Olive Drape',
      description: 'An architectural deep olive hoodie over tailored slate trousers and suede runners.',
      image: 'assets/model-w-3.png',
      srcset: '',
      products: ['hoodie-olive-w', 'trouser-slate', 'kova-low-01'],
    },
    {
      edit: 'women',
      index: 3,
      name: 'Gallery Crisp',
      description: 'Oversized bone poplin shirting balanced with wide espresso tailoring and stone suede.',
      image: 'assets/model-w-4.png',
      srcset: '',
      products: ['shirt-poplin', 'trouser-espresso', 'kova-low-01'],
    },
    {
      edit: 'women',
      index: 4,
      name: 'Monochrome Line',
      description: 'A boxy matte noir tee anchored by slate wide trousers and obsidian court leather.',
      image: 'assets/model-w-5.png',
      srcset: '',
      products: ['tee-noir', 'trouser-slate', 'kova-noir-03'],
    },
    {
      edit: 'women',
      index: 5,
      name: 'Off-Duty Study',
      description: 'Ash heather 520gsm loopback fleece styled over pleated espresso trousers.',
      image: 'assets/model-w-6.png',
      srcset: '',
      products: ['crew-heather', 'trouser-espresso', 'kova-court-02'],
    },
    {
      edit: 'women',
      index: 6,
      name: 'Sand Atelier',
      description: 'A warm sand 520gsm crewneck, pleated wide espresso trousers, and stone-grey suede runners.',
      image: 'assets/model-w-7.png',
      srcset: '',
      products: ['crew-sand', 'trouser-espresso', 'kova-low-01'],
    },
  ];

  const CATALOG_DATA = {
    brand: 'KOVA',
    collection: 'Capsule 01 — Women · Men · Unisex',
    runways: {
      men: MEN_LOOKS,
      women: WOMEN_LOOKS,
    },
    looks: [...MEN_LOOKS, ...WOMEN_LOOKS],
    items: [
      {
        id: 'knit-charcoal',
        name: 'Charcoal Ribbed Knit',
        vendor: 'KOVA Men · Knitwear',
        department: 'men',
        category: 'tops',
        badge: 'New',
        optionName: 'Size',
        price: 1990,
        image: 'assets/kova-knit-charcoal.jpg',
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Heavyweight 5-gauge dark charcoal ribbed crewneck knit with boxy cropped torso and dropped architectural shoulders.',
        fit: 'Men’s boxy cropped silhouette · 5-gauge merino-cotton blend · True to size',
        materials: '70% organic combed cotton, 30% extra-fine merino wool knitted in a dense vertical rib. Hand wash cold and dry flat.',
        variants: [
          { id: 56835806396721, a: true, o: ['S'] },
          { id: 56835806462257, a: true, o: ['M'] },
          { id: 56835806429489, a: true, o: ['L'] },
          { id: 56835806495025, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'denim-indigo',
        name: 'Relaxed Indigo Wide Denim',
        vendor: 'KOVA Men · Denim',
        department: 'men',
        category: 'bottoms',
        optionName: 'Waist',
        price: 2490,
        image: 'assets/kova-denim-indigo.jpg',
        sizes: ['28', '30', '32', '34', '36'],
        description: 'Full-length wide-leg 14oz Japanese selvedge denim finished in a soft vintage indigo stonewash with clean architectural drape.',
        fit: 'Men’s relaxed mid-rise · Full wide leg · 31.5" inseam',
        materials: '100% 14oz non-stretch cotton denim with matte nickel hardware and felled interior seams. Wash cold inside-out, line dry.',
        variants: [
          { id: 57115167000101, a: true, o: ['28'] },
          { id: 57115167000102, a: true, o: ['30'] },
          { id: 57115167000103, a: true, o: ['32'] },
          { id: 57115167000104, a: true, o: ['34'] },
          { id: 57115167000105, a: true, o: ['36'] },
        ],
      },
      {
        id: 'kova-low-01',
        name: 'KOVA Low 01',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        optionName: 'Shoe size (EU)',
        price: 2990,
        image: 'assets/kova-low-01.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Low-profile architectural unisex runner crafted in stone-grey suede and matte cream calfskin with a tonal sculpted sole.',
        fit: 'Unisex EU 36–46 sizing · Cushioned leather footbed · Hand-finished in Portugal',
        materials: 'Italian suede & matte calfskin upper, breathable calf leather lining, stitched natural-rubber cupsole. Clean gently with a dry crepe suede brush.',
        variants: [
          { id: 57015167025453, a: true, o: ['36'] },
          { id: 57015167025454, a: true, o: ['37'] },
          { id: 57015167025455, a: true, o: ['38'] },
          { id: 57015167025456, a: true, o: ['39'] },
          { id: 57015167025457, a: true, o: ['40'] },
          { id: 57015167058225, a: true, o: ['41'] },
          { id: 57015167090993, a: true, o: ['42'] },
          { id: 57015167123761, a: true, o: ['43'] },
          { id: 57015167156529, a: true, o: ['44'] },
          { id: 57015167189297, a: true, o: ['45'] },
          { id: 57015167222065, a: true, o: ['46'] },
        ],
      },
      {
        id: 'tee-white',
        name: 'Boxy Heavyweight Tee — White',
        vendor: 'KOVA Unisex · Jersey',
        department: 'unisex',
        category: 'tops',
        optionName: 'Size',
        price: 790,
        image: 'assets/kova-tee-white.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Unbranded gallery-white unisex boxy tee cut from 320gsm dry-hand combed cotton with a dense 1.25-inch ribbed collar.',
        fit: 'Unisex relaxed boxy fit · Dropped shoulder · Women may size down for a closer drape',
        materials: '100% organic 320gsm combed cotton jersey with reinforced twin-needle hem. Machine wash cold and dry flat.',
        variants: [
          { id: 56835911582000, a: true, o: ['XS'] },
          { id: 56835911582001, a: true, o: ['S'] },
          { id: 56835911647537, a: true, o: ['M'] },
          { id: 56835911614769, a: true, o: ['L'] },
          { id: 56835911680305, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'denim-charcoal',
        name: 'Washed Charcoal Wide Denim',
        vendor: 'KOVA Men · Denim',
        department: 'men',
        category: 'bottoms',
        badge: 'New',
        optionName: 'Waist',
        price: 2490,
        image: 'assets/kova-denim-charcoal.jpg',
        sizes: ['28', '30', '32', '34', '36'],
        description: 'Mineral-washed dark charcoal wide-leg denim tailored with a clean puddled break designed to frame low-profile sneakers.',
        fit: 'Men’s relaxed mid-rise · Full wide leg · 31.5" inseam',
        materials: '100% 14oz cotton twill denim enzyme-washed in slate charcoal for soft movement from day one. Wash cold inside-out.',
        variants: [
          { id: 57115167000201, a: true, o: ['28'] },
          { id: 57115167000202, a: true, o: ['30'] },
          { id: 57115167000203, a: true, o: ['32'] },
          { id: 57115167000204, a: true, o: ['34'] },
          { id: 57115167000205, a: true, o: ['36'] },
        ],
      },
      {
        id: 'kova-court-02',
        name: 'KOVA Court 02',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        badge: 'New',
        optionName: 'Shoe size (EU)',
        price: 2990,
        image: 'assets/kova-court-02.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Minimalist unisex court silhouette pairing off-white tumbled leather with matte black ankle trim and warm dove-grey suede panels.',
        fit: 'Unisex EU 36–46 sizing · Stitched rubber cupsole · Padded collar',
        materials: 'Full-grain tumbled calfskin with dove-grey suede overlays, padded collar lining, and stitched cream rubber outsole.',
        variants: [
          { id: 57015166730541, a: true, o: ['36'] },
          { id: 57015166730542, a: true, o: ['37'] },
          { id: 57015166730543, a: true, o: ['38'] },
          { id: 57015166730544, a: true, o: ['39'] },
          { id: 57015166730545, a: true, o: ['40'] },
          { id: 57015166763313, a: true, o: ['41'] },
          { id: 57015166796081, a: true, o: ['42'] },
          { id: 57015166828849, a: true, o: ['43'] },
          { id: 57015166861617, a: true, o: ['44'] },
          { id: 57015166894385, a: true, o: ['45'] },
          { id: 57015166927153, a: true, o: ['46'] },
        ],
      },
      {
        id: 'knit-olive',
        name: 'Olive Ribbed Knit',
        vendor: 'KOVA Men · Knitwear',
        department: 'men',
        category: 'tops',
        optionName: 'Size',
        price: 1990,
        image: 'assets/kova-knit-olive.jpg',
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Chunky fisherman-ribbed crewneck sweater dyed in muted studio olive with generous sleeves and reinforced shoulder seams.',
        fit: 'Men’s relaxed studio volume · Heavy 5-gauge knit · True to size',
        materials: '70% organic cotton, 30% merino wool in a lofty fisherman rib stitch. Hand wash cold and dry flat.',
        variants: [
          { id: 56836143743281, a: true, o: ['S'] },
          { id: 56836143808817, a: true, o: ['M'] },
          { id: 56836143776049, a: true, o: ['L'] },
          { id: 56836143841585, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'trouser-umber',
        name: 'Wide Umber Twill Trouser',
        vendor: 'KOVA Men · Tailoring',
        department: 'men',
        category: 'bottoms',
        optionName: 'Waist',
        price: 1990,
        image: 'assets/kova-trouser-umber.jpg',
        sizes: ['28', '30', '32', '34', '36'],
        description: 'Architectural wide-leg studio trouser tailored in heavyweight brushed umber cotton twill with deep slant pockets and horn button closure.',
        fit: 'Men’s relaxed straight-wide drape · Mid-to-high rise · 31.5" inseam',
        materials: '100% 380gsm brushed cotton cavalry twill with corozo nut buttons and half-lined knee. Dry clean or gentle cold wash.',
        variants: [
          { id: 57115167000301, a: true, o: ['28'] },
          { id: 57115167000302, a: true, o: ['30'] },
          { id: 57115167000303, a: true, o: ['32'] },
          { id: 57115167000304, a: true, o: ['34'] },
          { id: 57115167000305, a: true, o: ['36'] },
        ],
      },
      {
        id: 'kova-noir-03',
        name: 'KOVA Noir 03',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        optionName: 'Shoe size (EU)',
        price: 2990,
        image: 'assets/kova-noir-03.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Stealth matte-black calfskin unisex low-top sneaker grounded on a crisp chalk-white cupsole with zero exterior branding.',
        fit: 'Unisex EU 36–46 sizing · Full-grain calfskin upper · Leather lined',
        materials: 'Matte obsidian full-grain calfskin upper, tonal waxed laces, leather insole, and contrasting chalk-white rubber cupsole.',
        variants: [
          { id: 57015176364333, a: true, o: ['36'] },
          { id: 57015176364334, a: true, o: ['37'] },
          { id: 57015176364335, a: true, o: ['38'] },
          { id: 57015176364336, a: true, o: ['39'] },
          { id: 57015176364337, a: true, o: ['40'] },
          { id: 57015176397105, a: true, o: ['41'] },
          { id: 57015176429873, a: true, o: ['42'] },
          { id: 57015176462641, a: true, o: ['43'] },
          { id: 57015176495409, a: true, o: ['44'] },
          { id: 57015176528177, a: true, o: ['45'] },
          { id: 57015176560945, a: true, o: ['46'] },
        ],
      },
      {
        id: 'tee-noir',
        name: 'Boxy Heavyweight Tee — Noir',
        vendor: 'KOVA Unisex · Jersey',
        department: 'unisex',
        category: 'tops',
        optionName: 'Size',
        price: 790,
        image: 'assets/kova-tee-noir.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Matte jet-black unisex boxy jersey tee milled from 320gsm combed cotton with dropped shoulder seam and crisp architectural drape.',
        fit: 'Unisex relaxed boxy fit · Dropped shoulder · Pre-shrunk 320gsm jersey',
        materials: '100% organic 320gsm combed cotton jersey garment-dyed in deep obsidian. Machine wash cold inside-out and dry flat.',
        variants: [
          { id: 56836251681072, a: true, o: ['XS'] },
          { id: 56836251681073, a: true, o: ['S'] },
          { id: 56836251746609, a: true, o: ['M'] },
          { id: 56836251713841, a: true, o: ['L'] },
          { id: 56836251779377, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'knit-rust',
        name: 'Rust Ribbed Knit',
        vendor: 'KOVA Men · Knitwear',
        department: 'men',
        category: 'tops',
        optionName: 'Size',
        price: 1990,
        image: 'assets/kova-knit-rust.jpg',
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Warm rust-brown heavyweight ribbed crewneck knit engineered with a clean cropped waist that layers effortlessly over wide denim.',
        fit: 'Men’s boxy cropped silhouette · 5-gauge merino-cotton blend · True to size',
        materials: '70% organic combed cotton, 30% merino wool yarn-dyed in deep sienna rust. Hand wash cold and dry flat.',
        variants: [
          { id: 56836351681073, a: true, o: ['S'] },
          { id: 56836351746609, a: true, o: ['M'] },
          { id: 56836351713841, a: true, o: ['L'] },
          { id: 56836351779377, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'crew-heather',
        name: 'Heather 520gsm Crewneck',
        vendor: 'KOVA Unisex · Fleece',
        department: 'unisex',
        category: 'tops',
        optionName: 'Size',
        price: 1490,
        image: 'assets/kova-crew-heather.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Flagship unisex 520gsm loopback cotton sweatshirt in custom ash heather with wide double-ribbed cuffs and structured boxy volume.',
        fit: 'Unisex oversized studio drape · 520gsm loopback cotton · Pre-shrunk',
        materials: '100% 520gsm custom-milled loopback cotton fleece with reinforced flatlock seams. Cold wash inside-out, dry flat.',
        variants: [
          { id: 56836002185520, a: true, o: ['XS'] },
          { id: 56836002185521, a: true, o: ['S'] },
          { id: 56836002251057, a: true, o: ['M'] },
          { id: 56836002218289, a: true, o: ['L'] },
          { id: 56836002283825, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'crew-navy',
        name: 'Navy 520gsm Crewneck',
        vendor: 'KOVA Men · Fleece',
        department: 'men',
        category: 'tops',
        badge: 'New',
        optionName: 'Size',
        price: 1490,
        image: 'assets/kova-crew-navy.jpg',
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'Deep architectural navy heavyweight 520gsm loopback cotton crewneck with relaxed dropped shoulders and dense ribbed trim.',
        fit: 'Men’s boxy studio drape · 520gsm loopback cotton · Pre-shrunk',
        materials: '100% 520gsm custom-milled loopback cotton fleece garment-dyed in deep midnight navy. Cold wash inside-out, dry flat.',
        variants: [
          { id: 57115167000401, a: true, o: ['S'] },
          { id: 57115167000402, a: true, o: ['M'] },
          { id: 57115167000403, a: true, o: ['L'] },
          { id: 57115167000404, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'crew-sand',
        name: 'Sand 520gsm Crewneck',
        vendor: 'KOVA Women · Fleece',
        department: 'women',
        category: 'tops',
        badge: 'New',
        optionName: 'Size',
        price: 1490,
        image: 'assets/kova-crew-sand.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Warm sand-beige heavyweight 520gsm cotton fleece crewneck tailored with softly dropped shoulders and a sculpted waist rib.',
        fit: 'Women’s relaxed architectural boxy cut · 520gsm loopback cotton · True to size',
        materials: '100% 520gsm custom-milled loopback cotton fleece in warm limestone sand. Cold wash inside-out, dry flat.',
        variants: [
          { id: 57215167000101, a: true, o: ['XS'] },
          { id: 57215167000102, a: true, o: ['S'] },
          { id: 57215167000103, a: true, o: ['M'] },
          { id: 57215167000104, a: true, o: ['L'] },
          { id: 57215167000105, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'knit-turtleneck',
        name: 'Charcoal Turtleneck Rib Knit',
        vendor: 'KOVA Women · Knitwear',
        department: 'women',
        category: 'tops',
        badge: 'New',
        optionName: 'Size',
        price: 1990,
        image: 'assets/kova-knit-turtleneck.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Chunky dark charcoal 5-gauge ribbed turtleneck sweater designed with a tall architectural collar and fluid boxy drape.',
        fit: 'Women’s relaxed boxy fit · Structured folded turtleneck · True to size',
        materials: '70% organic combed cotton, 30% extra-fine merino wool in a lofty vertical rib. Hand wash cold, lay flat to dry.',
        variants: [
          { id: 57215167000201, a: true, o: ['XS'] },
          { id: 57215167000202, a: true, o: ['S'] },
          { id: 57215167000203, a: true, o: ['M'] },
          { id: 57215167000204, a: true, o: ['L'] },
          { id: 57215167000205, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'hoodie-olive-w',
        name: 'Olive Architectural Hoodie',
        vendor: 'KOVA Women · Fleece',
        department: 'women',
        category: 'tops',
        optionName: 'Size',
        price: 1990,
        image: 'assets/kova-hoodie-olive-w.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Drawstring-free deep olive heavyweight pullover hoodie crafted in 520gsm fleece with a self-lined sculpted hood and clean kangaroo pocket.',
        fit: 'Women’s oversized sculptural volume · Double-lined hood · Pre-shrunk',
        materials: '100% 520gsm heavyweight loopback cotton fleece dyed in muted studio olive. Machine wash cold, dry flat.',
        variants: [
          { id: 57215167000301, a: true, o: ['XS'] },
          { id: 57215167000302, a: true, o: ['S'] },
          { id: 57215167000303, a: true, o: ['M'] },
          { id: 57215167000304, a: true, o: ['L'] },
          { id: 57215167000305, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'shirt-poplin',
        name: 'Relaxed Studio Poplin Shirt',
        vendor: 'KOVA Women · Shirting',
        department: 'women',
        category: 'tops',
        optionName: 'Size',
        price: 1490,
        image: 'assets/kova-shirt-poplin.jpg',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        description: 'Crisp bone-white oversized button-down studio shirt cut from dense Japanese cotton poplin with a concealed front placket and sculpted cuffs.',
        fit: 'Women’s generous architectural drape · Dropped shoulder · Curved step hem',
        materials: '100% high-density long-staple Japanese cotton poplin with matte mother-of-pearl buttons. Cold gentle wash, steam press.',
        variants: [
          { id: 57215167000401, a: true, o: ['XS'] },
          { id: 57215167000402, a: true, o: ['S'] },
          { id: 57215167000403, a: true, o: ['M'] },
          { id: 57215167000404, a: true, o: ['L'] },
          { id: 57215167000405, a: true, o: ['XL'] },
        ],
      },
      {
        id: 'trouser-espresso',
        name: 'Pleated Wide Espresso Trouser',
        vendor: 'KOVA Women · Tailoring',
        department: 'women',
        category: 'bottoms',
        badge: 'New',
        optionName: 'Waist',
        price: 1990,
        image: 'assets/kova-trouser-espresso.jpg',
        sizes: ['24', '26', '28', '30', '32'],
        description: 'High-waisted double-pleated wide-leg trouser tailored in fluid deep espresso wool-twill for an elongated straight-column line.',
        fit: 'Women’s high-rise tailored waist · Full wide leg · 30.5" inseam',
        materials: '72% virgin wool, 28% recycled twill blend with concealed hook-and-bar closure and cupro pocket lining. Dry clean recommended.',
        variants: [
          { id: 57215167000501, a: true, o: ['24'] },
          { id: 57215167000502, a: true, o: ['26'] },
          { id: 57215167000503, a: true, o: ['28'] },
          { id: 57215167000504, a: true, o: ['30'] },
          { id: 57215167000505, a: true, o: ['32'] },
        ],
      },
      {
        id: 'trouser-slate',
        name: 'Tailored Slate Wide Trouser',
        vendor: 'KOVA Women · Tailoring',
        department: 'women',
        category: 'bottoms',
        optionName: 'Waist',
        price: 1990,
        image: 'assets/kova-trouser-slate.jpg',
        sizes: ['24', '26', '28', '30', '32'],
        description: 'Fluid charcoal-slate wide-leg wool-blend trouser structured with deep front pleats and pressed architectural center creases.',
        fit: 'Women’s high-rise tailored waist · Full wide leg · 30.5" inseam',
        materials: '72% virgin wool, 28% recycled twill blend woven in matte architectural slate. Dry clean or cool steam.',
        variants: [
          { id: 57215167000601, a: true, o: ['24'] },
          { id: 57215167000602, a: true, o: ['26'] },
          { id: 57215167000603, a: true, o: ['28'] },
          { id: 57215167000604, a: true, o: ['30'] },
          { id: 57215167000605, a: true, o: ['32'] },
        ],
      },
      {
        id: 'kova-mid-crimson',
        name: 'KOVA Mid 04 — Crimson',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        badge: 'New',
        optionName: 'Shoe size (EU)',
        price: 3490,
        image: 'assets/kova-mid-crimson.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Architectural mid-top court sneaker inspired by ’85 hardwood geometry, pairing crimson tumbled calfskin with matte obsidian pebbled overlays, perforated chalk leather, and KOVA’s signature diagonal side bar.',
        fit: 'Unisex EU 36–46 sizing · Padded mid-cut ankle collar · Cushioned leather footbed',
        materials: 'Full-grain tumbled crimson & obsidian calfskin upper, breathable calf leather lining, waxed flat cotton laces, stitched chalk rubber cupsole with matte black outsole.',
        variants: [
          { id: 57315167000101, a: true, o: ['36'] },
          { id: 57315167000102, a: true, o: ['37'] },
          { id: 57315167000103, a: true, o: ['38'] },
          { id: 57315167000104, a: true, o: ['39'] },
          { id: 57315167000105, a: true, o: ['40'] },
          { id: 57315167000106, a: true, o: ['41'] },
          { id: 57315167000107, a: true, o: ['42'] },
          { id: 57315167000108, a: true, o: ['43'] },
          { id: 57315167000109, a: true, o: ['44'] },
          { id: 57315167000110, a: true, o: ['45'] },
          { id: 57315167000111, a: true, o: ['46'] },
        ],
      },
      {
        id: 'kova-mid-mocha',
        name: 'KOVA Mid 04 — Mocha',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        badge: 'New',
        optionName: 'Shoe size (EU)',
        price: 3490,
        image: 'assets/kova-mid-mocha.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Earth-toned edition of the KOVA Mid 04 court silhouette in warm espresso-mocha tumbled calfskin, matte obsidian pebbled heel panels, crisp white quarter leather, and KOVA’s architectural diagonal side bar.',
        fit: 'Unisex EU 36–46 sizing · Padded mid-cut ankle collar · Cushioned leather footbed',
        materials: 'Full-grain tumbled espresso-mocha & obsidian calfskin upper, breathable calf leather lining, waxed flat cotton laces, stitched chalk rubber cupsole with matte black outsole.',
        variants: [
          { id: 57315167000201, a: true, o: ['36'] },
          { id: 57315167000202, a: true, o: ['37'] },
          { id: 57315167000203, a: true, o: ['38'] },
          { id: 57315167000204, a: true, o: ['39'] },
          { id: 57315167000205, a: true, o: ['40'] },
          { id: 57315167000206, a: true, o: ['41'] },
          { id: 57315167000207, a: true, o: ['42'] },
          { id: 57315167000208, a: true, o: ['43'] },
          { id: 57315167000209, a: true, o: ['44'] },
          { id: 57315167000210, a: true, o: ['45'] },
          { id: 57315167000211, a: true, o: ['46'] },
        ],
      },
      {
        id: 'kova-jlow-crimson',
        name: 'KOVA Low 05 — Crimson',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        badge: 'New',
        optionName: 'Shoe size (EU)',
        price: 3190,
        image: 'assets/kova-jlow-crimson.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Low-cut court-heritage sneaker crafted in crimson tumbled calfskin, perforated chalk leather, and matte obsidian pebbled heel counters finished with KOVA’s signature diagonal leather side bar.',
        fit: 'Unisex EU 36–46 sizing · Low-profile padded collar · Stitched rubber cupsole',
        materials: 'Full-grain tumbled crimson & obsidian calfskin upper, matte black leather collar lining, flat black cotton laces, stitched chalk cupsole with black rubber outsole.',
        variants: [
          { id: 57315167000301, a: true, o: ['36'] },
          { id: 57315167000302, a: true, o: ['37'] },
          { id: 57315167000303, a: true, o: ['38'] },
          { id: 57315167000304, a: true, o: ['39'] },
          { id: 57315167000305, a: true, o: ['40'] },
          { id: 57315167000306, a: true, o: ['41'] },
          { id: 57315167000307, a: true, o: ['42'] },
          { id: 57315167000308, a: true, o: ['43'] },
          { id: 57315167000309, a: true, o: ['44'] },
          { id: 57315167000310, a: true, o: ['45'] },
          { id: 57315167000311, a: true, o: ['46'] },
        ],
      },
      {
        id: 'kova-jlow-mocha',
        name: 'KOVA Low 05 — Mocha',
        vendor: 'KOVA Unisex · Footwear',
        department: 'unisex',
        category: 'footwear',
        badge: 'New',
        optionName: 'Shoe size (EU)',
        price: 3190,
        image: 'assets/kova-jlow-mocha.jpg',
        sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
        description: 'Minimalist low-top court silhouette rendered in warm espresso-mocha tumbled calfskin, perforated chalk leather, matte obsidian pebbled heel counters, and KOVA’s architectural diagonal side bar.',
        fit: 'Unisex EU 36–46 sizing · Low-profile padded collar · Stitched rubber cupsole',
        materials: 'Full-grain tumbled espresso-mocha & obsidian calfskin upper, matte black leather collar lining, flat black cotton laces, stitched chalk cupsole with black rubber outsole.',
        variants: [
          { id: 57315167000401, a: true, o: ['36'] },
          { id: 57315167000402, a: true, o: ['37'] },
          { id: 57315167000403, a: true, o: ['38'] },
          { id: 57315167000404, a: true, o: ['39'] },
          { id: 57315167000405, a: true, o: ['40'] },
          { id: 57315167000406, a: true, o: ['41'] },
          { id: 57315167000407, a: true, o: ['42'] },
          { id: 57315167000408, a: true, o: ['43'] },
          { id: 57315167000409, a: true, o: ['44'] },
          { id: 57315167000410, a: true, o: ['45'] },
          { id: 57315167000411, a: true, o: ['46'] },
        ],
      },
    ],
  };

  const ITEM_EXTRA_META = {
    'knit-charcoal': {
      modelFit: 'Model is 183cm wearing L',
      colorwayGroup: 'ribbed-knit',
      colorName: 'Charcoal',
      swatch: '#2c2d30',
      rating: '4.9',
      reviewCount: 142,
      fabricCaption: '5-GAUGE MERINO-COTTON VERTICAL RIB · MACRO STUDY',
    },
    'knit-olive': {
      modelFit: 'Model is 183cm wearing L',
      colorwayGroup: 'ribbed-knit',
      colorName: 'Studio Olive',
      swatch: '#626a3e',
      rating: '4.9',
      reviewCount: 98,
      fabricCaption: '5-GAUGE FISHERMAN RIB · MUTED OLIVE YARN',
    },
    'knit-rust': {
      modelFit: 'Model is 183cm wearing L',
      colorwayGroup: 'ribbed-knit',
      colorName: 'Sienna Rust',
      swatch: '#834222',
      rating: '4.8',
      reviewCount: 86,
      fabricCaption: '5-GAUGE MERINO-COTTON · YARN-DYED SIENNA',
    },
    'crew-heather': {
      modelFit: 'Models: 183cm wearing L · 172cm wearing S',
      colorwayGroup: 'crew-520',
      colorName: 'Ash Heather',
      swatch: '#b8b9bb',
      rating: '4.9',
      reviewCount: 214,
      fabricCaption: '520GSM CUSTOM LOOPBACK FLEECE · ASH HEATHER',
    },
    'crew-navy': {
      modelFit: 'Model is 178cm wearing L',
      colorwayGroup: 'crew-520',
      colorName: 'Midnight Navy',
      swatch: '#24314a',
      rating: '4.9',
      reviewCount: 74,
      fabricCaption: '520GSM GARMENT-DYED FLEECE · MIDNIGHT NAVY',
    },
    'crew-sand': {
      modelFit: 'Model is 172cm wearing S',
      colorwayGroup: 'crew-520',
      colorName: 'Limestone Sand',
      swatch: '#cfc1ab',
      rating: '4.9',
      reviewCount: 129,
      fabricCaption: '520GSM LOOPBACK COTTON · LIMESTONE SAND',
    },
    'tee-white': {
      modelFit: 'Model is 183cm wearing L',
      colorwayGroup: 'boxy-tee',
      colorName: 'Gallery White',
      swatch: '#f4f3ef',
      rating: '4.8',
      reviewCount: 184,
      fabricCaption: '320GSM DRY-HAND COMBED JERSEY · GALLERY WHITE',
    },
    'tee-noir': {
      modelFit: 'Models: 183cm wearing L · 172cm wearing S',
      colorwayGroup: 'boxy-tee',
      colorName: 'Matte Noir',
      swatch: '#181818',
      rating: '4.9',
      reviewCount: 196,
      fabricCaption: '320GSM ORGANIC JERSEY · DEEP OBSIDIAN DYE',
    },
    'denim-indigo': {
      modelFit: 'Model is 183cm wearing 32',
      colorwayGroup: 'wide-denim',
      colorName: 'Vintage Indigo',
      swatch: '#4a627d',
      rating: '4.9',
      reviewCount: 112,
      fabricCaption: '14OZ JAPANESE SELVEDGE DENIM · STONEWASH INDIGO',
    },
    'denim-charcoal': {
      modelFit: 'Model is 183cm wearing 32',
      colorwayGroup: 'wide-denim',
      colorName: 'Washed Charcoal',
      swatch: '#3a3c3e',
      rating: '4.9',
      reviewCount: 105,
      fabricCaption: '14OZ ENZYME-WASHED TWILL DENIM · SLATE CHARCOAL',
    },
    'trouser-umber': {
      modelFit: 'Model is 183cm wearing 32',
      colorwayGroup: 'wide-trouser-m',
      colorName: 'Brushed Umber',
      swatch: '#5e4637',
      rating: '4.8',
      reviewCount: 64,
      fabricCaption: '380GSM BRUSHED CAVALRY TWILL · UMBER',
    },
    'trouser-espresso': {
      modelFit: 'Model is 172cm wearing 26',
      colorwayGroup: 'wide-trouser-w',
      colorName: 'Deep Espresso',
      swatch: '#3f312a',
      rating: '4.9',
      reviewCount: 91,
      fabricCaption: 'VIRGIN WOOL-TWILL BLEND · DEEP ESPRESSO',
    },
    'trouser-slate': {
      modelFit: 'Model is 172cm wearing 26',
      colorwayGroup: 'wide-trouser-w',
      colorName: 'Slate Wool',
      swatch: '#52565c',
      rating: '4.9',
      reviewCount: 83,
      fabricCaption: 'ARCHITECTURAL WOOL-TWILL · MATTE SLATE',
    },
    'knit-turtleneck': {
      modelFit: 'Model is 172cm wearing S',
      colorwayGroup: 'women-knit',
      colorName: 'Charcoal',
      swatch: '#2e2f32',
      rating: '4.9',
      reviewCount: 77,
      fabricCaption: '5-GAUGE MERINO-COTTON RIB · SCULPTED COLLAR',
    },
    'hoodie-olive-w': {
      modelFit: 'Model is 172cm wearing S',
      colorwayGroup: 'women-fleece',
      colorName: 'Studio Olive',
      swatch: '#45513a',
      rating: '4.9',
      reviewCount: 118,
      fabricCaption: '520GSM DOUBLE-LINED FLEECE · STUDIO OLIVE',
    },
    'shirt-poplin': {
      modelFit: 'Model is 172cm wearing S',
      colorwayGroup: 'women-shirt',
      colorName: 'Bone Poplin',
      swatch: '#eae6dc',
      rating: '4.8',
      reviewCount: 69,
      fabricCaption: 'HIGH-DENSITY JAPANESE POPLIN · BONE WHITE',
    },
    'kova-low-01': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'footwear',
      colorName: 'Stone / Cream',
      swatch: '#d4cfc5',
      rating: '4.9',
      reviewCount: 238,
      fabricCaption: 'ITALIAN SUEDE & MATTE CALFSKIN · LAST 01',
    },
    'kova-court-02': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'footwear',
      colorName: 'Off-White / Noir',
      swatch: '#edeae3',
      rating: '4.9',
      reviewCount: 186,
      fabricCaption: 'TUMBLED CALFSKIN & DOVE SUEDE · COURT 02',
    },
    'kova-noir-03': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'footwear',
      colorName: 'Obsidian / Chalk',
      swatch: '#1d1d1f',
      rating: '4.9',
      reviewCount: 164,
      fabricCaption: 'MATTE OBSIDIAN CALFSKIN · CHALK CUPSOLE',
    },
    'kova-mid-crimson': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'court-mid-04',
      colorName: 'Crimson / Noir',
      swatch: '#b32028',
      rating: '4.9',
      reviewCount: 94,
      fabricCaption: 'TUMBLED CRIMSON & PEBBLED OBSIDIAN CALFSKIN · MID 04',
    },
    'kova-mid-mocha': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'court-mid-04',
      colorName: 'Mocha / Noir',
      swatch: '#5a4032',
      rating: '4.9',
      reviewCount: 82,
      fabricCaption: 'TUMBLED MOCHA & PEBBLED OBSIDIAN CALFSKIN · MID 04',
    },
    'kova-jlow-crimson': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'court-low-05',
      colorName: 'Crimson / Noir',
      swatch: '#b32028',
      rating: '4.9',
      reviewCount: 118,
      fabricCaption: 'TUMBLED CRIMSON & OBSIDIAN LEATHER · LOW 05',
    },
    'kova-jlow-mocha': {
      modelFit: 'Unisex EU 36–46 · True to size',
      colorwayGroup: 'court-low-05',
      colorName: 'Mocha / Noir',
      swatch: '#5a4032',
      rating: '4.9',
      reviewCount: 103,
      fabricCaption: 'TUMBLED MOCHA & OBSIDIAN LEATHER · LOW 05',
    },
  };

  /* ========================================================================
     PDP 5-Slot Image Manifest (populated per Gemini Nano Banana 3 batch)
     Keys map productId -> { front, side, back, fabric }
     Slot 5 always uses item.image (assets/kova-*.jpg)
     ======================================================================== */

  const PDP_IMAGE_MANIFEST = {
    'knit-charcoal': {
      front: 'assets/pdp/knit-charcoal/front.jpg?v=2',
      side: 'assets/pdp/knit-charcoal/side.jpg?v=2',
      back: 'assets/pdp/knit-charcoal/back.jpg?v=2',
      fabric: 'assets/pdp/knit-charcoal/fabric.jpg?v=2',
    },
    'knit-olive': {
      front: 'assets/pdp/knit-olive/front.jpg?v=3',
      side: 'assets/pdp/knit-olive/side.jpg?v=3',
      back: 'assets/pdp/knit-olive/back.jpg?v=3',
      fabric: 'assets/pdp/knit-olive/fabric.jpg?v=3',
    },
    'knit-rust': {
      front: 'assets/pdp/knit-rust/front.jpg?v=2',
      side: 'assets/pdp/knit-rust/side.jpg?v=2',
      back: 'assets/pdp/knit-rust/back.jpg?v=2',
      fabric: 'assets/pdp/knit-rust/fabric.jpg?v=2',
    },
    'crew-heather': {
      front: 'assets/pdp/crew-heather/front.jpg?v=1',
      side: 'assets/pdp/crew-heather/side.jpg?v=2',
      back: 'assets/pdp/crew-heather/back.jpg?v=2',
      fabric: 'assets/pdp/crew-heather/fabric.jpg?v=1',
    },
    'crew-navy': {
      front: 'assets/pdp/crew-navy/front.jpg?v=1',
      side: 'assets/pdp/crew-navy/side.jpg?v=1',
      back: 'assets/pdp/crew-navy/back.jpg?v=1',
      fabric: 'assets/pdp/crew-navy/fabric.jpg?v=1',
    },
    'crew-sand': {
      front: 'assets/pdp/crew-sand/front.jpg?v=1',
      side: 'assets/pdp/crew-sand/side.jpg?v=1',
      back: 'assets/pdp/crew-sand/back.jpg?v=1',
      fabric: 'assets/pdp/crew-sand/fabric.jpg?v=1',
    },
    'tee-white': {
      front: 'assets/pdp/tee-white/front.jpg?v=1',
      side: 'assets/pdp/tee-white/side.jpg?v=1',
      back: 'assets/pdp/tee-white/back.jpg?v=1',
      fabric: 'assets/pdp/tee-white/fabric.jpg?v=1',
    },
    'tee-noir': {
      front: 'assets/pdp/tee-noir/front.jpg?v=1',
      side: 'assets/pdp/tee-noir/side.jpg?v=1',
      back: 'assets/pdp/tee-noir/back.jpg?v=1',
      fabric: 'assets/pdp/tee-noir/fabric.jpg?v=1',
    },
    'knit-turtleneck': {
      front: 'assets/pdp/knit-turtleneck/front.jpg?v=1',
      side: 'assets/pdp/knit-turtleneck/side.jpg?v=1',
      back: 'assets/pdp/knit-turtleneck/back.jpg?v=1',
      fabric: 'assets/pdp/knit-turtleneck/fabric.jpg?v=1',
    },
    'hoodie-olive-w': {
      front: 'assets/pdp/hoodie-olive-w/front.jpg?v=1',
      side: 'assets/pdp/hoodie-olive-w/side.jpg?v=1',
      back: 'assets/pdp/hoodie-olive-w/back.jpg?v=1',
      fabric: 'assets/pdp/hoodie-olive-w/fabric.jpg?v=1',
    },
    'shirt-poplin': {
      front: 'assets/pdp/shirt-poplin/front.jpg?v=1',
      side: 'assets/pdp/shirt-poplin/side.jpg?v=1',
      back: 'assets/pdp/shirt-poplin/back.jpg?v=1',
      fabric: 'assets/pdp/shirt-poplin/fabric.jpg?v=1',
    },
    'denim-indigo': {
      front: 'assets/pdp/denim-indigo/front.jpg?v=1',
      side: 'assets/pdp/denim-indigo/side.jpg?v=1',
      back: 'assets/pdp/denim-indigo/back.jpg?v=1',
      fabric: 'assets/pdp/denim-indigo/fabric.jpg?v=1',
    },
    'denim-charcoal': {
      front: 'assets/pdp/denim-charcoal/front.jpg?v=1',
      side: 'assets/pdp/denim-charcoal/side.jpg?v=1',
      back: 'assets/pdp/denim-charcoal/back.jpg?v=1',
      fabric: 'assets/pdp/denim-charcoal/fabric.jpg?v=1',
    },
    'trouser-umber': {
      front: 'assets/pdp/trouser-umber/front.jpg?v=1',
      side: 'assets/pdp/trouser-umber/side.jpg?v=1',
      back: 'assets/pdp/trouser-umber/back.jpg?v=1',
      fabric: 'assets/pdp/trouser-umber/fabric.jpg?v=1',
    },
    'trouser-espresso': {
      front: 'assets/pdp/trouser-espresso/front.jpg?v=1',
      side: 'assets/pdp/trouser-espresso/side.jpg?v=1',
      back: 'assets/pdp/trouser-espresso/back.jpg?v=1',
      fabric: 'assets/pdp/trouser-espresso/fabric.jpg?v=1',
    },
    'trouser-slate': {
      front: 'assets/pdp/trouser-slate/front.jpg?v=2',
      side: 'assets/pdp/trouser-slate/side.jpg?v=1',
      back: 'assets/pdp/trouser-slate/back.jpg?v=1',
      fabric: 'assets/pdp/trouser-slate/fabric.jpg?v=1',
    },
    'kova-low-01': {
      front: 'assets/pdp/kova-low-01/front.jpg?v=1',
      side: 'assets/pdp/kova-low-01/side.jpg?v=1',
      back: 'assets/pdp/kova-low-01/back.jpg?v=1',
      fabric: 'assets/pdp/kova-low-01/fabric.jpg?v=1',
    },
    'kova-court-02': {
      front: 'assets/pdp/kova-court-02/front.jpg?v=1',
      side: 'assets/pdp/kova-court-02/side.jpg?v=1',
      back: 'assets/pdp/kova-court-02/back.jpg?v=1',
      fabric: 'assets/pdp/kova-court-02/fabric.jpg?v=1',
    },
    'kova-noir-03': {
      front: 'assets/pdp/kova-noir-03/front.jpg?v=1',
      side: 'assets/pdp/kova-noir-03/side.jpg?v=1',
      back: 'assets/pdp/kova-noir-03/back.jpg?v=1',
      fabric: 'assets/pdp/kova-noir-03/fabric.jpg?v=1',
    },
    'kova-mid-crimson': {
      front: 'assets/pdp/kova-mid-crimson/front.jpg?v=1',
      side: 'assets/pdp/kova-mid-crimson/side.jpg?v=1',
      back: 'assets/pdp/kova-mid-crimson/back.jpg?v=1',
      fabric: 'assets/pdp/kova-mid-crimson/fabric.jpg?v=1',
    },
    'kova-mid-mocha': {
      front: 'assets/pdp/kova-mid-mocha/front.jpg?v=1',
      side: 'assets/pdp/kova-mid-mocha/side.jpg?v=1',
      back: 'assets/pdp/kova-mid-mocha/back.jpg?v=1',
      fabric: 'assets/pdp/kova-mid-mocha/fabric.jpg?v=1',
    },
    'kova-jlow-crimson': {
      front: 'assets/pdp/kova-jlow-crimson/front.jpg?v=1',
      side: 'assets/pdp/kova-jlow-crimson/side.jpg?v=1',
      back: 'assets/pdp/kova-jlow-crimson/back.jpg?v=1',
      fabric: 'assets/pdp/kova-jlow-crimson/fabric.jpg?v=1',
    },
    'kova-jlow-mocha': {
      front: 'assets/pdp/kova-jlow-mocha/front.jpg?v=1',
      side: 'assets/pdp/kova-jlow-mocha/side.jpg?v=1',
      back: 'assets/pdp/kova-jlow-mocha/back.jpg?v=1',
      fabric: 'assets/pdp/kova-jlow-mocha/fabric.jpg?v=1',
    },
  };

  function validateCatalog(data) {
    if (!data || !Array.isArray(data.items) || !Array.isArray(data.looks)) {
      throw new Error('The product list is unavailable.');
    }
    const itemMap = new Map();
    const variantMap = new Map();
    for (const item of data.items) {
      if (
        typeof item.id !== 'string' ||
        typeof item.name !== 'string' ||
        typeof item.price !== 'number' ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Array.isArray(item.variants)
      ) {
        throw new Error('The product list is unavailable.');
      }
      const extra = ITEM_EXTRA_META[item.id];
      if (extra) {
        item.modelFit = extra.modelFit;
        item.colorwayGroup = extra.colorwayGroup;
        item.colorName = extra.colorName;
        item.swatch = extra.swatch;
        item.rating = extra.rating;
        item.reviewCount = extra.reviewCount;
        item.fabricCaption = extra.fabricCaption;
      }
      itemMap.set(item.id, item);
      for (const v of item.variants) {
        if (
          !Number.isSafeInteger(v.id) ||
          typeof v.a !== 'boolean' ||
          !Array.isArray(v.o) ||
          !v.o.every((s) => typeof s === 'string')
        ) {
          throw new Error('The product list is unavailable.');
        }
        variantMap.set(v.id, { item, variant: v });
      }
    }
    return { looks: data.looks, runways: data.runways, items: data.items, itemMap, variantMap };
  }

  const MONEY = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
  });

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const mod = (n, m) => ((n % m) + m) % m;
  const wrapPI = (a) => {
    let r = (a + Math.PI) % (2 * Math.PI);
    if (r <= 0) r += 2 * Math.PI;
    return r - Math.PI;
  };
  const escHtml = (str) =>
    String(str ?? '').replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return ch;
      }
    });

  /* ========================================================================
     5-Slot Product Gallery Resolver (Zero 404s + Smooth Fallbacks)
     Order: 1. Front (Waist-Up)  2. Side  3. Back  4. Fabric Macro  5. Studio Piece
     ======================================================================== */

  function getProductGallery(item, catalog) {
    const manifest = PDP_IMAGE_MANIFEST[item.id] || null;
    const styledLooks = catalog
      ? catalog.looks.filter((l) => l.products.includes(item.id))
      : [];
    const primaryLook = styledLooks[0] || null;
    const secondaryLook = styledLooks[1] || primaryLook;

    const isFootwear = item.category === 'footwear';
    const isBottoms = item.category === 'bottoms';

    const fallbackModelSrc = primaryLook ? primaryLook.image : item.image;
    const fallbackModel2Src = secondaryLook ? secondaryLook.image : fallbackModelSrc;

    // Focus crops used only when falling back to full-body runway cutouts
    const fallbackCrop = isFootwear
      ? 'is-crop-foot'
      : isBottoms
      ? 'is-crop-bottoms'
      : 'is-crop-waist';

    const generatedPhotoClass = isBottoms
      ? 'is-pdp-photo is-bottoms-ground'
      : isFootwear
      ? 'is-pdp-photo is-footwear-center'
      : 'is-pdp-photo';

    return [
      {
        key: 'front',
        label: isFootwear ? 'Pair' : 'Front',
        badge: '01',
        src: (manifest && manifest.front) || fallbackModelSrc,
        fallbackSrc: fallbackModelSrc,
        alt: isFootwear
          ? `${item.name} — editorial pair studio view`
          : isBottoms
          ? `${item.name} — full-length front view`
          : `${item.name} — model waist-up front view`,
        fitClass: manifest && manifest.front ? generatedPhotoClass : `is-fallback-model ${fallbackCrop}`,
        isGenerated: Boolean(manifest && manifest.front),
      },
      {
        key: 'side',
        label: isFootwear ? 'Top View' : 'Side',
        badge: '02',
        src: (manifest && manifest.side) || fallbackModel2Src,
        fallbackSrc: fallbackModel2Src,
        alt: isFootwear
          ? `${item.name} — overhead top-down pair view`
          : `${item.name} — side profile view`,
        fitClass: manifest && manifest.side ? generatedPhotoClass : `is-fallback-model ${fallbackCrop} is-crop-side`,
        isGenerated: Boolean(manifest && manifest.side),
      },
      {
        key: 'back',
        label: isFootwear ? 'Heel' : 'Back',
        badge: '03',
        src: (manifest && manifest.back) || item.image,
        fallbackSrc: item.image,
        alt: isFootwear
          ? `${item.name} — rear heel architecture view`
          : `${item.name} — back architecture view`,
        fitClass: manifest && manifest.back ? generatedPhotoClass : 'is-studio-shot is-crop-back',
        isGenerated: Boolean(manifest && manifest.back),
      },
      {
        key: 'fabric',
        label: isFootwear ? 'Detail' : 'Fabric',
        badge: '04',
        src: (manifest && manifest.fabric) || item.image,
        fallbackSrc: item.image,
        alt: isFootwear
          ? `${item.name} — macro leather and sole craftsmanship detail`
          : `${item.name} — macro fabric texture detail`,
        fitClass: manifest && manifest.fabric ? 'is-pdp-photo is-pdp-fabric' : 'is-studio-shot is-fabric-macro',
        isGenerated: Boolean(manifest && manifest.fabric),
      },
      {
        key: 'piece',
        label: isFootwear ? 'Profile' : 'Item',
        badge: '05',
        src: item.image,
        fallbackSrc: item.image,
        alt: isFootwear
          ? `${item.name} — studio side profile`
          : `${item.name} — studio product flatlay`,
        fitClass: 'is-studio-shot',
        isGenerated: true,
      },
    ];
  }

  /* ========================================================================
     Size Guide Table & Curated 3-Tab Editorial Specifications
     (Details | Materials | Size & Fit — Shipping & Returns excluded per spec)
     ======================================================================== */

  function buildSizeGuideHTML(category, department) {
    if (category === 'footwear') {
      return `
        <table>
          <thead><tr><th>EU</th><th>US W</th><th>US M</th><th>Foot (cm)</th></tr></thead>
          <tbody>
            <tr><td>36</td><td>5.5</td><td>4</td><td>22.8</td></tr>
            <tr><td>37</td><td>6.5</td><td>5</td><td>23.5</td></tr>
            <tr><td>38</td><td>7.5</td><td>5.5</td><td>24.0</td></tr>
            <tr><td>39</td><td>8</td><td>6.5</td><td>24.5</td></tr>
            <tr><td>40</td><td>8.5</td><td>7</td><td>25.0</td></tr>
            <tr><td>41</td><td>9.5</td><td>8</td><td>25.7</td></tr>
            <tr><td>42</td><td>10.5</td><td>9</td><td>26.3</td></tr>
            <tr><td>43</td><td>11.5</td><td>10</td><td>27.0</td></tr>
            <tr><td>44</td><td>12.5</td><td>11</td><td>27.7</td></tr>
            <tr><td>45</td><td>13.5</td><td>12</td><td>28.3</td></tr>
            <tr><td>46</td><td>14.5</td><td>13</td><td>29.0</td></tr>
          </tbody>
        </table>
      `;
    }
    if (category === 'bottoms' && department === 'women') {
      return `
        <table>
          <thead><tr><th>Waist</th><th>Waist (cm)</th><th>Hip (cm)</th><th>Inseam (cm)</th></tr></thead>
          <tbody>
            <tr><td>24</td><td>63</td><td>91</td><td>76</td></tr>
            <tr><td>26</td><td>68</td><td>96</td><td>77</td></tr>
            <tr><td>28</td><td>73</td><td>101</td><td>77</td></tr>
            <tr><td>30</td><td>78</td><td>106</td><td>78</td></tr>
            <tr><td>32</td><td>83</td><td>111</td><td>78</td></tr>
          </tbody>
        </table>
      `;
    }
    if (category === 'bottoms') {
      return `
        <table>
          <thead><tr><th>Waist</th><th>Waist (cm)</th><th>Inseam (cm)</th><th>Hem (cm)</th></tr></thead>
          <tbody>
            <tr><td>28</td><td>74</td><td>79</td><td>25</td></tr>
            <tr><td>30</td><td>79</td><td>80</td><td>26</td></tr>
            <tr><td>32</td><td>84</td><td>80</td><td>27</td></tr>
            <tr><td>34</td><td>89</td><td>81</td><td>28</td></tr>
            <tr><td>36</td><td>94</td><td>81</td><td>29</td></tr>
          </tbody>
        </table>
      `;
    }
    return `
      <table>
        <thead><tr><th>Size</th><th>Chest (cm)</th><th>Length (cm)</th><th>Shoulder (cm)</th></tr></thead>
        <tbody>
          <tr><td>XS</td><td>110</td><td>62</td><td>53</td></tr>
          <tr><td>S</td><td>116</td><td>65</td><td>56</td></tr>
          <tr><td>M</td><td>122</td><td>68</td><td>58</td></tr>
          <tr><td>L</td><td>128</td><td>71</td><td>60</td></tr>
          <tr><td>XL</td><td>134</td><td>74</td><td>62</td></tr>
        </tbody>
      </table>
    `;
  }

  function getProductTabsData(item) {
    const deptLabel =
      item.department === 'women'
        ? 'Women’s Studio Block'
        : item.department === 'men'
        ? 'Men’s Studio Block'
        : 'Unisex Modular Cut';

    if (item.category === 'footwear') {
      return {
        details: {
          lead: `${item.description} Engineered on KOVA’s clean architectural last so wide denim and pleated wool trousers break neatly over the vamp without visual bulk.`,
          bullets: [
            { icon: 'layers', text: 'Low-profile architectural cupsole calibrated for wide-leg hems' },
            { icon: 'shield', text: 'Zero exterior branding with tonal blind-debossed footbed' },
            { icon: 'sparkle', text: 'Hand-lasted uppers with reinforced suede heel counter' },
            { icon: 'ruler', text: 'Cushioned ergonomic calfskin insole for all-day studio wear' },
            { icon: 'users', text: `${deptLabel} — pairs seamlessly across all 14 runway looks` },
          ],
        },
        materials: {
          lead: `${item.materials} Selected for matte depth and natural creasing that develops character over years of rotation.`,
          bullets: [
            { icon: 'layers', text: 'Upper: Italian suede & full-grain matte calfskin panels' },
            { icon: 'shield', text: 'Lining: Breathable vegetable-tanned calf leather interior' },
            { icon: 'sparkle', text: 'Outsole: Stitched natural-rubber cupsole with micro-tread' },
            { icon: 'droplet', text: 'Care: Brush suede dry with a soft crepe brush; wipe leather damp' },
            { icon: 'check', text: 'Delivered in reusable unbleached cotton studio dust bags' },
          ],
        },
        sizeFit: {
          lead: `${item.fit}. Designed with a slightly roomier forefoot for immediate comfort with heavyweight cotton socks.`,
          bullets: [
            { icon: 'ruler', text: 'True to EU sizing across 36–46 (size down if strictly between half sizes)' },
            { icon: 'users', text: 'Balanced unisex width accommodating both narrow and standard feet' },
            { icon: 'check', text: 'Complimentary 30-day size exchanges directly through KOVA Studio' },
          ],
          sizeGuideHTML: buildSizeGuideHTML(item.category, item.department),
        },
      };
    }

    if (item.category === 'bottoms') {
      const isDenim = item.id.includes('denim');
      return {
        details: {
          lead: `${item.description} Tailored to hold a continuous vertical column from hip to hem, framing low-profile sneakers with an effortless single break.`,
          bullets: [
            { icon: 'layers', text: isDenim ? '14oz architectural wide-leg column with clean puddled drape' : 'Deep front pleats and pressed center crease for fluid movement' },
            { icon: 'shield', text: isDenim ? 'Matte nickel hardware & felled interior seams' : 'Concealed hook-and-bar waist closure with deep slant pockets' },
            { icon: 'sparkle', text: 'Calibrated 25–29cm hem opening engineered for KOVA footwear' },
            { icon: 'ruler', text: 'Mid-to-high rise silhouette balancing boxy cropped tops' },
            { icon: 'users', text: `${deptLabel} — modular foundation for Capsule 01 uniforms` },
          ],
        },
        materials: {
          lead: `${item.materials} Woven for dense drape recovery so knees and hems maintain crisp architectural volume across repeated wears.`,
          bullets: [
            { icon: 'layers', text: isDenim ? '100% 14oz non-stretch Japanese cotton selvedge denim' : 'Dense heavyweight wool-twill / cavalry twill studio weave' },
            { icon: 'shield', text: 'Pre-shrunk and enzyme-finished for immediate drape softness' },
            { icon: 'droplet', text: isDenim ? 'Wash cold inside-out sparingly; hang dry away from direct heat' : 'Cool steam between wears; dry clean or gentle cold wash' },
            { icon: 'check', text: 'Includes complimentary 2-year hemming & stitching care' },
            { icon: 'sparkle', text: 'Plastic-free recycled archive box & cotton storage bag' },
          ],
        },
        sizeFit: {
          lead: `${item.fit}. ${item.modelFit ? `${item.modelFit}.` : 'Relaxed architectural cut.'} Take your usual waist measurement for the intended studio drape.`,
          bullets: [
            { icon: 'users', text: item.modelFit || 'True to waist size with generous thigh and leg volume' },
            { icon: 'ruler', text: 'Take your regular waist size; belt loops accommodate 30–35mm belts' },
            { icon: 'check', text: 'Full garment measurements below for exact inseam and hem reference' },
          ],
          sizeGuideHTML: buildSizeGuideHTML(item.category, item.department),
        },
      };
    }

    const isKnit = item.id.includes('knit');
    const isTee = item.id.includes('tee');
    const isShirt = item.id.includes('shirt');
    const weightNote = isKnit
      ? 'Dense 5-gauge merino-cotton rib structure'
      : isTee
      ? 'Heavyweight 320gsm dry-hand combed cotton jersey'
      : isShirt
      ? 'High-density long-staple Japanese cotton poplin'
      : 'Custom-milled 520gsm loopback cotton fleece';

    return {
      details: {
        lead: `${item.description} Patterned with quiet architectural volume so the torso falls cleanly at the waist over wide denim and tailored trousers.`,
        bullets: [
          { icon: 'layers', text: `Boxy studio silhouette with dropped shoulder geometry` },
          { icon: 'shield', text: weightNote },
          { icon: 'sparkle', text: isShirt ? 'Concealed front placket & matte mother-of-pearl buttons' : 'Dense double-ribbed collar, cuffs, and structured hem' },
          { icon: 'ruler', text: 'Zero exterior logos — quiet tonal restraint' },
          { icon: 'users', text: `${deptLabel} — pairs effortlessly with any Capsule 01 bottom` },
        ],
      },
      materials: {
        lead: `${item.materials} Developed in small numbered studio runs with zero synthetic sheen and superior shape retention.`,
        bullets: [
          { icon: 'layers', text: weightNote },
          { icon: 'shield', text: 'Pre-shrunk and enzyme-washed to prevent post-wash torque' },
          { icon: 'sparkle', text: 'Reinforced flatlock / linked shoulder seams built for longevity' },
          { icon: 'droplet', text: isKnit ? 'Hand wash cold with mild wool wash and dry flat on towel' : 'Machine wash cold inside-out on gentle cycle; dry flat' },
          { icon: 'check', text: 'Covered by KOVA 2-year complimentary stitching & cuff care' },
        ],
      },
      sizeFit: {
        lead: `${item.fit}. ${item.modelFit ? `${item.modelFit}.` : 'Boxy relaxed fit.'} Take your true size for the runway proportion, or size down one step for a closer shoulder line.`,
        bullets: [
          { icon: 'users', text: item.modelFit || 'Relaxed architectural boxy cut' },
          { icon: 'ruler', text: 'Dropped shoulder line with slightly cropped waist to sit over wide hems' },
          { icon: 'check', text: 'Compare chest and length measurements against your favorite layer below' },
        ],
        sizeGuideHTML: buildSizeGuideHTML(item.category, item.department),
      },
    };
  }

  /* ========================================================================
     Shared Dialog Scroll Lock & Animated Close
     ======================================================================== */

  const DialogScrollLock = (() => {
    let locked = false;
    let savedY = 0;
    let obs = null;

    const hasOpenDialog = () => Boolean(document.querySelector('dialog.kova-dialog[open]'));

    const sync = () => {
      const open = hasOpenDialog();
      if (open && !locked) {
        savedY = window.scrollY || window.pageYOffset || 0;
        const sbw = window.innerWidth - document.documentElement.clientWidth;
        locked = true;
        document.documentElement.classList.add('kova-scroll-locked');
        document.body.style.position = 'fixed';
        document.body.style.top = `-${savedY}px`;
        document.body.style.left = '0';
        document.body.style.right = '0';
        document.body.style.width = '100%';
        if (sbw > 0) document.body.style.paddingRight = `${sbw}px`;
      } else if (!open && locked) {
        locked = false;
        document.documentElement.classList.remove('kova-scroll-locked');
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.paddingRight = '';
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
      }
    };

    const init = () => {
      if (obs) obs.disconnect();
      const dialogs = Array.from(document.querySelectorAll('dialog.kova-dialog'));
      obs = new MutationObserver(sync);
      dialogs.forEach((dlg) => {
        obs.observe(dlg, { attributes: true, attributeFilter: ['open'] });
        dlg.addEventListener('close', sync);
        const stopBackdropScroll = (e) => {
          if (e.target === dlg) e.preventDefault();
        };
        dlg.addEventListener('wheel', stopBackdropScroll, { passive: false });
        dlg.addEventListener('touchmove', stopBackdropScroll, { passive: false });
      });
      sync();
    };

    return { sync, init };
  })();

  function closeAnimatedDialog(dlg, onClosed, fallbackMs = 320) {
    if (!dlg || !dlg.open) {
      DialogScrollLock.sync();
      if (typeof onClosed === 'function') onClosed();
      return;
    }
    if (dlg.dataset.closing === 'true') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      dlg.classList.remove('is-closing');
      dlg.close();
      DialogScrollLock.sync();
      if (typeof onClosed === 'function') onClosed();
      return;
    }

    dlg.dataset.closing = 'true';
    dlg.classList.add('is-closing');

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      dlg.removeEventListener('animationend', onAnimEnd);
      dlg.classList.remove('is-closing');
      delete dlg.dataset.closing;
      if (dlg.open) dlg.close();
      DialogScrollLock.sync();
      if (typeof onClosed === 'function') onClosed();
    };

    const onAnimEnd = (e) => {
      if (e.target !== dlg) return;
      finish();
    };

    dlg.addEventListener('animationend', onAnimEnd);
    const timer = setTimeout(finish, fallbackMs);
  }

  /* ========================================================================
     Parabolic Fly-to-Cart Micro-Interaction (GPU transform-only Bézier arc)
     ======================================================================== */

  function triggerBagCatchBounce(targetEl) {
    const bagBtn = targetEl || document.getElementById('open-bag');
    if (!bagBtn) return;
    bagBtn.classList.remove('is-bag-catch');
    void bagBtn.offsetWidth;
    bagBtn.classList.add('is-bag-catch');
    clearTimeout(bagBtn._catchTimer);
    bagBtn._catchTimer = setTimeout(() => {
      bagBtn.classList.remove('is-bag-catch');
    }, 420);
  }

  function flyToCart({ sourceEl, imageSrc, targetEl } = {}) {
    const bagBtn = targetEl || document.getElementById('open-bag');
    if (!bagBtn) return Promise.resolve();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sourceEl) {
      triggerBagCatchBounce(bagBtn);
      return Promise.resolve();
    }

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = bagBtn.getBoundingClientRect();

    // If source or target is off-viewport/hidden, fall back cleanly to catch bounce
    if (sRect.width === 0 || sRect.height === 0 || tRect.width === 0) {
      triggerBagCatchBounce(bagBtn);
      return Promise.resolve();
    }

    const startW = Math.min(84, Math.max(54, sRect.width * 0.24));
    const startH = Math.round(startW * 1.25);

    const startX = sRect.left + sRect.width / 2 - startW / 2;
    const startY = sRect.top + Math.min(sRect.height * 0.42, 180) - startH / 2;
    const endX = tRect.left + tRect.width / 2 - startW / 2;
    const endY = tRect.top + tRect.height / 2 - startH / 2;

    // Quadratic Bézier control point lifted above the midpoint for an editorial arc
    const ctrlX = (startX + endX) * 0.5 + (endX > startX ? -36 : 36);
    const ctrlY = Math.min(startY, endY) - Math.min(140, Math.max(64, Math.hypot(endX - startX, endY - startY) * 0.22));

    const ghost = document.createElement('div');
    ghost.className = 'kova-fly-ghost';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.style.width = `${startW}px`;
    ghost.style.height = `${startH}px`;
    ghost.style.transform = `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0) scale(1)`;

    const img = document.createElement('img');
    img.src = imageSrc || (sourceEl.tagName === 'IMG' ? sourceEl.currentSrc || sourceEl.src : '');
    img.alt = '';
    ghost.appendChild(img);
    document.body.appendChild(ghost);

    const duration = 580;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        const raw = clamp((now - startTime) / duration, 0, 1);
        // Smooth ease-out-cubic with gentle lift
        const t = 1 - Math.pow(1 - raw, 3);
        const inv = 1 - t;

        const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
        const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
        // Brief lift pop (1 -> 1.08) then taper smoothly into bag (0.24)
        const scale = raw < 0.18
          ? 1 + (raw / 0.18) * 0.08
          : 1.08 - ((raw - 0.18) / 0.82) * 0.84;
        const rot = Math.sin(t * Math.PI) * (endX >= startX ? 9 : -9);
        const opacity = raw < 0.78 ? 1 : 1 - ((raw - 0.78) / 0.22);

        ghost.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        ghost.style.opacity = opacity.toFixed(3);

        if (raw < 1) {
          requestAnimationFrame(step);
        } else {
          ghost.remove();
          triggerBagCatchBounce(bagBtn);
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }

  /* ========================================================================
     Favorites Store + React Bits "Pulse Heart" Vanilla Micro-Interaction
     (560ms contract-to-dot 0.3 -> #ff4d6d flip + ring -> spring overshoot rebound)
     ======================================================================== */

  const FAV_STORAGE_KEY = 'kova-favorites-v1';

  class FavoritesStore {
    constructor(catalog) {
      this.catalog = catalog;
      this.ids = this.load();
      this.listeners = new Set();
    }

    load() {
      try {
        const raw = localStorage.getItem(FAV_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((id) => typeof id === 'string' && this.catalog.itemMap.has(id));
      } catch {
        return [];
      }
    }

    save() {
      try {
        localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(this.ids));
      } catch {
        // ignore
      }
    }

    has(productId) {
      return this.ids.includes(productId);
    }

    toggle(productId) {
      if (!this.catalog.itemMap.has(productId)) return false;
      const idx = this.ids.indexOf(productId);
      let nextLiked = false;
      if (idx >= 0) {
        this.ids.splice(idx, 1);
        nextLiked = false;
      } else {
        this.ids.unshift(productId);
        nextLiked = true;
      }
      this.save();
      this.notify(productId, nextLiked);
      return nextLiked;
    }

    remove(productId) {
      const idx = this.ids.indexOf(productId);
      if (idx < 0) return;
      this.ids.splice(idx, 1);
      this.save();
      this.notify(productId, false);
    }

    clear() {
      this.ids = [];
      this.save();
      this.notify(null, false);
    }

    subscribe(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    notify(changedId, liked) {
      this.syncDOM(changedId);
      this.listeners.forEach((fn) => {
        try {
          fn(this.ids, changedId, liked);
        } catch {
          // ignore
        }
      });
    }

    syncDOM() {
      const count = this.ids.length;
      document.querySelectorAll('[data-fav-count]').forEach((el) => {
        el.textContent = String(count);
        el.classList.toggle('is-nonzero', count > 0);
      });
      document.querySelectorAll('[data-pulse-heart]').forEach((btn) => {
        const pid = btn.dataset.pulseHeart;
        const active = this.has(pid);
        btn.classList.toggle('is-liked', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        const name = btn.dataset.heartName || 'item';
        btn.setAttribute('aria-label', active ? `Remove ${name} from saved items` : `Save ${name} to favorites`);
      });
    }
  }

  function createPulseHeartMarkup(item, { variant = 'card' } = {}) {
    const cls = variant === 'pdp' ? 'pulse-heart pulse-heart--pdp' : 'pulse-heart pulse-heart--card';
    return `
      <button
        type="button"
        class="${cls}"
        data-pulse-heart="${escHtml(item.id)}"
        data-heart-name="${escHtml(item.name)}"
        aria-pressed="false"
        aria-label="Save ${escHtml(item.name)} to favorites"
      >
        <span class="pulse-heart__ring" aria-hidden="true"></span>
        <span class="pulse-heart__glyph" aria-hidden="true">
          <svg class="pulse-heart__svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </span>
      </button>
    `;
  }

  function triggerPulseHeartAnimation(btn, liked) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    btn.classList.remove('is-pulsing', 'is-unliking');
    void btn.offsetWidth;
    if (liked) {
      btn.classList.add('is-pulsing');
      clearTimeout(btn._pulseTimer);
      btn._pulseTimer = setTimeout(() => {
        btn.classList.remove('is-pulsing');
      }, 600);
    } else {
      btn.classList.add('is-unliking');
      clearTimeout(btn._pulseTimer);
      btn._pulseTimer = setTimeout(() => {
        btn.classList.remove('is-unliking');
      }, 260);
    }
  }

  function bindGlobalPulseHearts(favStore, bag) {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pulse-heart]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const pid = btn.dataset.pulseHeart;
      const liked = favStore.toggle(pid);
      triggerPulseHeartAnimation(btn, liked);

      // Pulse navbar heart badge softly on save
      const navFav = document.getElementById('open-saved');
      if (navFav && liked) {
        navFav.classList.remove('is-bag-catch');
        void navFav.offsetWidth;
        navFav.classList.add('is-bag-catch');
        clearTimeout(navFav._catchTimer);
        navFav._catchTimer = setTimeout(() => navFav.classList.remove('is-bag-catch'), 420);
      }

      if (bag && typeof bag.toast === 'function') {
        const item = favStore.catalog.itemMap.get(pid);
        bag.toast(
          liked
            ? `Saved ${item ? item.name : 'piece'} to favorites`
            : `Removed ${item ? item.name : 'piece'} from favorites`
        );
      }
    });
    favStore.syncDOM();
  }

  /* ========================================================================
     Saved Items Slide-Over Drawer (#saved-dialog)
     ======================================================================== */

  class SavedDrawer {
    constructor(favStore, bag) {
      this.fav = favStore;
      this.bag = bag;
      this.dialog = document.getElementById('saved-dialog');
      this.itemsEl = document.getElementById('saved-items');
      this.openBtn = document.getElementById('open-saved');
      this.closeBtn = document.getElementById('close-saved');
      this.clearBtn = document.getElementById('clear-saved');
      this.isClosing = false;

      this.bindUI();
      this.fav.subscribe(() => {
        if (this.dialog && this.dialog.open) this.render();
      });
      this.fav.syncDOM();
    }

    openDrawer() {
      this.render();
      if (this.dialog && typeof this.dialog.showModal === 'function') {
        this.isClosing = false;
        this.dialog.classList.remove('is-closing');
        if (!this.dialog.open) this.dialog.showModal();
      }
    }

    closeDrawer(onClosed) {
      if (!this.dialog || !this.dialog.open) {
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
        return;
      }
      if (this.isClosing) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.dialog.classList.remove('is-closing');
        this.dialog.close();
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
        return;
      }

      this.isClosing = true;
      this.dialog.classList.add('is-closing');

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(fallbackTimer);
        this.dialog.removeEventListener('animationend', onAnimEnd);
        this.dialog.classList.remove('is-closing');
        if (this.dialog.open) this.dialog.close();
        this.isClosing = false;
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
      };

      const onAnimEnd = (e) => {
        if (e.target !== this.dialog) return;
        finish();
      };

      this.dialog.addEventListener('animationend', onAnimEnd);
      const fallbackTimer = setTimeout(finish, 520);
    }

    bindUI() {
      if (this.openBtn) {
        this.openBtn.addEventListener('click', () => this.openDrawer());
      }
      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.closeDrawer());
      }
      if (this.clearBtn) {
        this.clearBtn.addEventListener('click', () => {
          this.fav.clear();
          this.render();
        });
      }
      if (this.dialog) {
        this.dialog.addEventListener('cancel', (e) => {
          e.preventDefault();
          this.closeDrawer();
        });
        this.dialog.addEventListener('click', (e) => {
          if (e.target === this.dialog) {
            const rect = this.dialog.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) this.closeDrawer();
          }
        });
      }
      if (this.itemsEl) {
        this.itemsEl.addEventListener('click', (e) => {
          const rmBtn = e.target.closest('[data-saved-remove]');
          if (rmBtn) {
            this.fav.remove(rmBtn.dataset.savedRemove);
            this.render();
            return;
          }
          const browseBtn = e.target.closest('[data-saved-browse]');
          if (browseBtn) {
            this.closeDrawer(() => {
              const shop = document.getElementById('shop');
              if (shop) {
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                shop.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
              } else {
                window.location.href = 'index.html#shop';
              }
            });
          }
        });
      }
    }

    render() {
      if (!this.itemsEl) return;
      const items = this.fav.ids
        .map((id) => this.fav.catalog.itemMap.get(id))
        .filter(Boolean);

      if (this.clearBtn) this.clearBtn.hidden = items.length === 0;

      if (items.length === 0) {
        this.itemsEl.innerHTML = `
          <div class="bag-empty">
            <svg class="bag-empty__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <p class="bag-empty__title">No saved pieces yet</p>
            <p class="bag-empty__desc">Tap the heart icon on any KOVA silhouette to build your personal Capsule 01 shortlist.</p>
            <div class="bag-empty__actions">
              <button type="button" class="bag-empty__cta" data-saved-browse>Browse Archive (${this.fav.catalog.items.length})</button>
            </div>
          </div>
        `;
        return;
      }

      const frag = document.createDocumentFragment();
      for (const item of items) {
        const row = document.createElement('div');
        row.className = 'bag-row saved-row';
        row.innerHTML = `
          <a href="product.html?id=${encodeURIComponent(item.id)}" class="saved-row__thumb" aria-label="View ${escHtml(item.name)}">
            <img src="${escHtml(item.image)}" alt="${escHtml(item.name)}" loading="lazy">
          </a>
          <div class="saved-row__details">
            <span class="saved-row__vendor">${escHtml(item.vendor)}</span>
            <h3><a href="product.html?id=${encodeURIComponent(item.id)}">${escHtml(item.name)}</a></h3>
            <p>${MONEY.format(item.price)}${item.colorName ? ` · ${escHtml(item.colorName)}` : ''}</p>
            <div class="bag-row__controls">
              <a href="product.html?id=${encodeURIComponent(item.id)}" class="bag-row-link">View piece →</a>
            </div>
          </div>
          <button type="button" class="bag-remove" data-saved-remove="${escHtml(item.id)}" aria-label="Remove ${escHtml(item.name)} from saved items">×</button>
        `;
        frag.appendChild(row);
      }

      this.itemsEl.innerHTML = '';
      this.itemsEl.appendChild(frag);
    }
  }

  /* ========================================================================
     Styling Bag Store (Qty Stepper, Shipping Bar, Promo, Automatic Bundle)
     ======================================================================== */

  const STORAGE_KEY = 'kova-styling-bag-v1';

  class StylingBag {
    constructor(catalog) {
      this.catalog = catalog || validateCatalog(CATALOG_DATA);
      this.entries = this.load();
      this.promoCode = '';
      this.promoFeedback = '';
      this.toastTimer = null;

      this.dialog = document.getElementById('bag-dialog');
      this.shippingBox = document.getElementById('bag-shipping');
      this.shippingText = document.getElementById('bag-shipping-text');
      this.shippingFill = document.getElementById('bag-shipping-fill');
      this.itemsEl = document.getElementById('bag-items');
      this.upsellEl = document.getElementById('bag-upsell');
      this.promoWrap = document.getElementById('bag-promo-wrap');
      this.promoForm = document.getElementById('bag-promo-form');
      this.promoInput = document.getElementById('bag-promo-input');
      this.promoMsg = document.getElementById('bag-promo-msg');
      this.summaryEl = document.getElementById('bag-summary');
      this.totalEl = document.getElementById('bag-total');
      this.checkoutBtn = document.getElementById('open-checkout');
      this.exportBtn = document.getElementById('export-bag');
      this.openBtn = document.getElementById('open-bag');
      this.closeBtn = document.getElementById('close-bag');
      this.toastEl = document.getElementById('bag-status');

      this.bindUI();
      this.syncCounters();
    }

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const clean = [];
        for (const e of parsed) {
          if (clean.length >= 50) break;
          const id = Number(e && e.id);
          const quantity = Number(e && e.quantity);
          if (
            Number.isSafeInteger(id) &&
            Number.isSafeInteger(quantity) &&
            quantity >= 1 &&
            quantity <= 20 &&
            this.catalog.variantMap.has(id)
          ) {
            clean.push({ id, quantity });
          }
        }
        return clean;
      } catch {
        return [];
      }
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries));
      } catch {
        // Ignore storage errors
      }
    }

    openDrawer() {
      this.render();
      if (this.dialog && typeof this.dialog.showModal === 'function') {
        this.isClosing = false;
        this.dialog.classList.remove('is-closing');
        if (!this.dialog.open) this.dialog.showModal();
      }
    }

    closeDrawer(onClosed) {
      if (!this.dialog || !this.dialog.open) {
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
        return;
      }
      if (this.isClosing) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.dialog.classList.remove('is-closing');
        this.dialog.close();
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
        return;
      }

      this.isClosing = true;
      this.dialog.classList.add('is-closing');

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(fallbackTimer);
        this.dialog.removeEventListener('animationend', onAnimEnd);
        this.dialog.classList.remove('is-closing');
        if (this.dialog.open) this.dialog.close();
        this.isClosing = false;
        DialogScrollLock.sync();
        if (typeof onClosed === 'function') onClosed();
      };

      const onAnimEnd = (e) => {
        if (e.target !== this.dialog) return;
        finish();
      };

      this.dialog.addEventListener('animationend', onAnimEnd);
      const fallbackTimer = setTimeout(finish, 520);
    }

    bindUI() {
      if (this.openBtn) {
        this.openBtn.addEventListener('click', () => this.openDrawer());
      }

      if (this.closeBtn && this.dialog) {
        this.closeBtn.addEventListener('click', () => this.closeDrawer());
      }

      if (this.dialog) {
        this.dialog.addEventListener('cancel', (e) => {
          e.preventDefault();
          this.closeDrawer();
        });

        this.dialog.addEventListener('click', (e) => {
          if (e.target === this.dialog) {
            const rect = this.dialog.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) this.closeDrawer();
          }
        });
      }

      if (this.itemsEl) {
        this.itemsEl.addEventListener('click', (e) => {
          const qtyBtn = e.target.closest('[data-bag-qty]');
          if (qtyBtn) {
            const id = Number(qtyBtn.dataset.bagId);
            const delta = Number(qtyBtn.dataset.bagQty);
            this.setQty(id, delta);
            return;
          }
          const removeBtn = e.target.closest('[data-bag-remove]');
          if (removeBtn) {
            this.remove(Number(removeBtn.dataset.bagRemove));
            return;
          }
          const inspectBtn = e.target.closest('[data-bag-inspect]');
          if (inspectBtn) {
            const productId = inspectBtn.dataset.bagInspect;
            this.closeDrawer(() => {
              window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
            });
            return;
          }
          const emptyNav = e.target.closest('[data-bag-nav]');
          if (emptyNav) {
            const targetId = emptyNav.dataset.bagNav;
            this.closeDrawer(() => {
              const sec = document.getElementById(targetId);
              if (sec) {
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
              } else {
                window.location.href = `index.html#${targetId}`;
              }
            });
          }
        });
      }

      if (this.promoForm && this.promoInput) {
        this.promoForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const code = this.promoInput.value.trim().toUpperCase();
          if (!code) {
            this.promoCode = '';
            this.promoFeedback = '';
            this.render();
            return;
          }
          if (code === 'KOVA10') {
            this.promoCode = 'KOVA10';
            const pricing = this.computePricing();
            this.promoFeedback =
              pricing.bundleSavings > 0
                ? 'Look bundle 10% savings already active (best discount applied).'
                : 'KOVA10 applied — 10% off your bag.';
          } else {
            this.promoCode = '';
            this.promoFeedback = 'Code not recognized — try KOVA10.';
          }
          this.render();
        });
      }

      if (this.checkoutBtn) {
        this.checkoutBtn.addEventListener('click', () => {
          if (this.entries.length === 0) return;
          this.closeDrawer(() => {
            if (window.KovaCheckout) window.KovaCheckout.open();
          });
        });
      }

      if (this.exportBtn) {
        this.exportBtn.addEventListener('click', () => this.exportShortlist());
      }

      if (this.upsellEl) {
        this.upsellEl.addEventListener('click', async (e) => {
          const toggle = e.target.closest('[data-upsell-toggle]');
          if (toggle) {
            const drawer = this.upsellEl.querySelector('.bag-upsell__drawer');
            if (!drawer) return;
            const nextOpen = drawer.hidden;
            drawer.hidden = !nextOpen;
            toggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
            toggle.textContent = nextOpen ? 'Close' : '+ Add';
            return;
          }
          const btn = e.target.closest('[data-upsell-variant]');
          if (!btn) return;
          const variantId = Number(btn.dataset.upsellVariant);
          const productId = btn.dataset.upsellProduct;
          try {
            await this.add([{ id: variantId, quantity: 1 }]);
            const rw = document.querySelector('runway-section');
            if (rw && productId && typeof rw.markProductAddedInActivePanel === 'function') {
              rw.markProductAddedInActivePanel(productId);
            }
          } catch (err) {
            this.toast(err.message || 'Please choose an available size.');
          }
        });
      }
    }

    async add(items, { silentToast = false } = {}) {
      if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Please choose an available size.');
      }
      for (const entry of items) {
        const id = Number(entry.id);
        const rec = this.catalog.variantMap.get(id);
        if (!rec || !rec.variant.a) {
          throw new Error('Please choose an available size.');
        }
      }

      for (const entry of items) {
        const id = Number(entry.id);
        const qty = clamp(Number(entry.quantity || 1), 1, 20);
        const existing = this.entries.find((e) => e.id === id);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + qty);
        } else if (this.entries.length < 50) {
          this.entries.push({ id, quantity: qty });
        }
      }

      this.save();
      this.syncCounters();
      this.render();
      if (!silentToast) {
        this.toast(
          items.length > 1
            ? 'Look saved to your styling bag'
            : 'Piece saved to your styling bag'
        );
      }
      return this.entries;
    }

    setQty(variantId, delta) {
      const existing = this.entries.find((e) => e.id === variantId);
      if (!existing) return;
      const next = existing.quantity + delta;
      if (next <= 0) {
        this.remove(variantId);
        return;
      }
      existing.quantity = Math.min(20, next);
      this.save();
      this.syncCounters();
      this.render();
    }

    remove(variantId) {
      this.entries = this.entries.filter((e) => e.id !== variantId);
      this.save();
      this.syncCounters();
      this.render();
    }

    clear() {
      this.entries = [];
      this.promoCode = '';
      this.promoFeedback = '';
      if (this.promoInput) this.promoInput.value = '';
      this.save();
      this.syncCounters();
      this.render();
    }

    syncCounters() {
      const totalQty = this.entries.reduce((sum, e) => sum + e.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = String(totalQty);
      });
      const rw = document.querySelector('runway-section');
      if (rw && typeof rw.syncWithBag === 'function') {
        rw.syncWithBag();
      }
    }

    computePricing() {
      let subtotal = 0;
      const productCounts = new Map();

      for (const e of this.entries) {
        const rec = this.catalog.variantMap.get(e.id);
        if (!rec) continue;
        subtotal += rec.item.price * e.quantity;
        productCounts.set(
          rec.item.id,
          (productCounts.get(rec.item.id) || 0) + e.quantity
        );
      }

      const remaining = new Map(productCounts);
      const matchedLooks = [];
      let bundleSavings = 0;

      let found = true;
      while (found) {
        found = false;
        for (const look of this.catalog.looks) {
          const canForm = look.products.every((pid) => (remaining.get(pid) || 0) >= 1);
          if (canForm) {
            let lookTotal = 0;
            for (const pid of look.products) {
              remaining.set(pid, remaining.get(pid) - 1);
              const item = this.catalog.itemMap.get(pid);
              if (item) lookTotal += item.price;
            }
            bundleSavings += lookTotal * 0.1;
            matchedLooks.push(look.name);
            found = true;
            break;
          }
        }
      }

      bundleSavings = Math.round(bundleSavings * 100) / 100;
      let promoSavings = 0;
      if (bundleSavings === 0 && this.promoCode === 'KOVA10' && subtotal > 0) {
        promoSavings = Math.round(subtotal * 0.1 * 100) / 100;
      }

      const discount = bundleSavings > 0 ? bundleSavings : promoSavings;
      const total = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
      const freeExpress = total >= FREE_SHIPPING_THRESHOLD;
      return { subtotal, bundleSavings, promoSavings, discount, total, matchedLooks, freeExpress };
    }

    computeBundleRecommendation() {
      if (this.entries.length === 0) return null;
      const pricing = this.computePricing();
      if (pricing.bundleSavings > 0) return null;

      const inBagProducts = new Set();
      for (const e of this.entries) {
        const rec = this.catalog.variantMap.get(e.id);
        if (rec) inBagProducts.add(rec.item.id);
      }

      let best = null;
      for (const look of this.catalog.looks) {
        const missing = look.products.filter((pid) => !inBagProducts.has(pid));
        if (missing.length === 1 || missing.length === 2) {
          if (!best || missing.length < best.missing.length) {
            best = { look, missing };
          }
        }
      }
      if (!best) return null;

      const nextItem = this.catalog.itemMap.get(best.missing[0]);
      if (!nextItem) return null;

      return {
        kicker: 'Optional Pairing · Not in bag',
        title:
          best.missing.length === 1
            ? `1 piece left to complete "${best.look.name}" and unlock 10% off the full look:`
            : `Pair with "${best.look.name}" to build toward 10% full-look savings:`,
        item: nextItem,
      };
    }

    renderUpsell() {
      if (!this.upsellEl) return;
      const rec = this.computeBundleRecommendation();
      if (!rec || !rec.item) {
        this.upsellEl.hidden = true;
        this.upsellEl.innerHTML = '';
        return;
      }

      const item = rec.item;
      const sizesHtml = item.variants
        .map(
          (v) =>
            `<button type="button" class="bag-upsell__size" data-upsell-variant="${v.id}" data-upsell-product="${item.id}" aria-label="Add ${escHtml(item.name)} size ${escHtml(v.o[0])}">${escHtml(v.o[0])}</button>`
        )
        .join('');

      this.upsellEl.hidden = false;
      this.upsellEl.innerHTML = `
        <span class="bag-upsell__kicker">${escHtml(rec.kicker)}</span>
        <p class="bag-upsell__title">${escHtml(rec.title)}</p>
        <div class="bag-upsell__row">
          <img src="${escHtml(item.image)}" alt="${escHtml(item.name)}" loading="lazy">
          <div class="bag-upsell__info">
            <strong>${escHtml(item.name)}</strong>
            <span>${MONEY.format(item.price)}</span>
          </div>
          <button type="button" class="bag-upsell__toggle" data-upsell-toggle aria-expanded="false">+ Add</button>
        </div>
        <div class="bag-upsell__drawer" hidden>
          <span class="bag-upsell__drawer-label">Select ${escHtml(item.optionName.toLowerCase())} to add to bag:</span>
          <div class="bag-upsell__sizes">${sizesHtml}</div>
        </div>
      `;
    }

    render() {
      if (!this.itemsEl || !this.summaryEl) return;

      const empty = this.entries.length === 0;
      if (this.shippingBox) this.shippingBox.hidden = empty;
      if (this.promoWrap) this.promoWrap.hidden = empty;
      if (this.checkoutBtn) this.checkoutBtn.disabled = empty;
      if (this.exportBtn) this.exportBtn.disabled = empty;

      if (empty) {
        this.itemsEl.innerHTML = `
          <div class="bag-empty">
            <svg class="bag-empty__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 8h12l1 12H5L6 8z"/>
              <path d="M9 8V6a3 3 0 0 1 6 0v2"/>
            </svg>
            <p class="bag-empty__title">Your styling bag is empty</p>
            <p class="bag-empty__desc">Spin the 3D Runway to build a 3-piece uniform and unlock 10% off, or browse individual pieces in the archive.</p>
            <div class="bag-empty__actions">
              <button type="button" class="bag-empty__cta" data-bag-nav="runway">Explore 3D Runway</button>
              <button type="button" class="bag-empty__link" data-bag-nav="shop">Browse all ${this.catalog.items.length} archive pieces</button>
            </div>
          </div>
        `;
        this.summaryEl.innerHTML = '<p id="bag-total"></p>';
        this.totalEl = document.getElementById('bag-total');
        if (this.promoMsg) this.promoMsg.textContent = '';
        this.renderUpsell();
        return;
      }

      const frag = document.createDocumentFragment();
      for (const e of this.entries) {
        const rec = this.catalog.variantMap.get(e.id);
        if (!rec) continue;
        const { item, variant } = rec;
        const row = document.createElement('div');
        row.className = 'bag-row';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.loading = 'lazy';

        const details = document.createElement('div');
        const h3 = document.createElement('h3');
        h3.textContent = item.name;
        const p = document.createElement('p');
        p.textContent = `Size ${variant.o[0]} · ${MONEY.format(item.price)}`;

        const controls = document.createElement('div');
        controls.className = 'bag-row__controls';
        controls.innerHTML = `
          <div class="bag-qty" aria-label="Quantity for ${escHtml(item.name)}">
            <button type="button" data-bag-id="${e.id}" data-bag-qty="-1" aria-label="Decrease quantity of ${escHtml(item.name)}">−</button>
            <span>${e.quantity}</span>
            <button type="button" data-bag-id="${e.id}" data-bag-qty="1" aria-label="Increase quantity of ${escHtml(item.name)}">+</button>
          </div>
          <button type="button" class="bag-row-link" data-bag-inspect="${escHtml(item.id)}">View piece →</button>
        `;
        details.append(h3, p, controls);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'bag-remove';
        removeBtn.dataset.bagRemove = String(e.id);
        removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
        removeBtn.textContent = '×';

        row.append(img, details, removeBtn);
        frag.appendChild(row);
      }

      this.itemsEl.innerHTML = '';
      this.itemsEl.appendChild(frag);

      const { subtotal, bundleSavings, promoSavings, total, matchedLooks, freeExpress } =
        this.computePricing();

      if (this.shippingText && this.shippingFill) {
        const pct = clamp((total / FREE_SHIPPING_THRESHOLD) * 100, 0, 100);
        this.shippingFill.style.width = `${pct.toFixed(1)}%`;
        if (freeExpress) {
          this.shippingText.textContent = 'Free express shipping unlocked (₱2,500+ threshold)';
        } else {
          const diff = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
          this.shippingText.textContent = `Add ${MONEY.format(diff)} more to unlock free express shipping`;
        }
      }

      if (this.promoMsg) {
        this.promoMsg.textContent = this.promoFeedback;
      }

      if (bundleSavings > 0) {
        const countLabel =
          matchedLooks.length === 1
            ? `Look bundle savings (10% · ${matchedLooks[0]})`
            : `Look bundle savings (10% · ${matchedLooks.length} complete looks)`;
        this.summaryEl.innerHTML = `
          <p class="bag-summary-line"><span>Pieces subtotal</span><span>${MONEY.format(subtotal)}</span></p>
          <p class="bag-summary-line is-savings"><span>${escHtml(countLabel)}</span><span>−${MONEY.format(bundleSavings)}</span></p>
          <p id="bag-total" class="is-split"><span>Reference total</span><strong>${MONEY.format(total)}</strong></p>
        `;
      } else if (promoSavings > 0) {
        this.summaryEl.innerHTML = `
          <p class="bag-summary-line"><span>Pieces subtotal</span><span>${MONEY.format(subtotal)}</span></p>
          <p class="bag-summary-line is-savings"><span>Promo code KOVA10 (10%)</span><span>−${MONEY.format(promoSavings)}</span></p>
          <p id="bag-total" class="is-split"><span>Reference total</span><strong>${MONEY.format(total)}</strong></p>
        `;
      } else {
        this.summaryEl.innerHTML = `<p id="bag-total">Reference subtotal ${MONEY.format(subtotal)}</p>`;
      }
      this.totalEl = document.getElementById('bag-total');
      this.renderUpsell();
    }

    toast(message) {
      if (!this.toastEl) return;
      this.toastEl.textContent = message;
      this.toastEl.classList.add('is-on');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toastEl.classList.remove('is-on');
      }, 2500);
    }

    exportShortlist() {
      if (this.entries.length === 0) return;
      const parts = [
        'KOVA RUNWAY — STYLING SHORTLIST',
        'Reference prices; no order or payment has been placed.',
        '',
      ];
      for (const e of this.entries) {
        const rec = this.catalog.variantMap.get(e.id);
        if (!rec) continue;
        parts.push(
          `${rec.item.name} · Size ${rec.variant.o[0]} · Quantity ${e.quantity} · ${MONEY.format(rec.item.price)}\n${rec.item.vendor} — KOVA Capsule 01`
        );
      }
      const { subtotal, bundleSavings, promoSavings, total } = this.computePricing();
      if (bundleSavings > 0) {
        parts.push(
          `Subtotal: ${MONEY.format(subtotal)}\nBundle Savings (10%): -${MONEY.format(bundleSavings)}\nReference Total: ${MONEY.format(total)}`
        );
      } else if (promoSavings > 0) {
        parts.push(
          `Subtotal: ${MONEY.format(subtotal)}\nPromo KOVA10 (10%): -${MONEY.format(promoSavings)}\nReference Total: ${MONEY.format(total)}`
        );
      } else {
        parts.push(`Reference Subtotal: ${MONEY.format(subtotal)}`);
      }

      const blob = new Blob([parts.join('\n\n')], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kova-runway-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }

  /* ========================================================================
     3-Step Simulated Checkout Flow (shared across Home + PDP)
     ======================================================================== */

  class CheckoutFlow {
    constructor(bag) {
      this.bag = bag;
      this.dialog = document.getElementById('checkout-dialog');
      this.step1Form = document.getElementById('co-step-1');
      this.step2Form = document.getElementById('co-step-2');
      this.step3Pane = document.getElementById('co-step-3');
      this.expressPriceEl = document.getElementById('co-express-price');
      this.reviewSummaryEl = document.getElementById('co-review-summary');
      this.placeOrderBtn = document.getElementById('co-place-order');
      this.orderIdEl = document.getElementById('co-order-id');
      this.confirmNoteEl = document.getElementById('co-confirm-note');
      this.receiptEl = document.getElementById('co-receipt');

      this.shippingData = null;
      this.bind();
    }

    bind() {
      if (!this.dialog) return;

      this.dialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeAnimatedDialog(this.dialog);
      });

      this.dialog.addEventListener('click', (e) => {
        if (e.target.closest('[data-dialog-close]')) {
          closeAnimatedDialog(this.dialog);
          return;
        }
        if (e.target === this.dialog) {
          const rect = this.dialog.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (!inside) closeAnimatedDialog(this.dialog);
        }
      });

      const fillDemoBtn = document.getElementById('co-fill-demo');
      if (fillDemoBtn && this.step1Form) {
        fillDemoBtn.addEventListener('click', () => {
          this.step1Form.elements.name.value = 'Alex Rivera';
          this.step1Form.elements.email.value = 'alex@kovastudio.com';
          this.step1Form.elements.address.value = '28 Esteban St, Legazpi Village';
          this.step1Form.elements.city.value = 'Makati';
          this.step1Form.elements.zip.value = '1229';
        });
      }

      const fillCardBtn = document.getElementById('co-fill-card');
      if (fillCardBtn && this.step2Form) {
        fillCardBtn.addEventListener('click', () => {
          this.step2Form.elements.cardName.value =
            (this.shippingData && this.shippingData.name) || 'Alex Rivera';
          this.step2Form.elements.cardNumber.value = '4242 4242 4242 4242';
          this.step2Form.elements.expiry.value = '08 / 29';
          this.step2Form.elements.cvc.value = '424';
        });
      }

      if (this.step1Form) {
        this.step1Form.addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(this.step1Form);
          this.shippingData = {
            name: String(fd.get('name') || '').trim(),
            email: String(fd.get('email') || '').trim(),
            address: String(fd.get('address') || '').trim(),
            city: String(fd.get('city') || '').trim(),
            zip: String(fd.get('zip') || '').trim(),
            shipping: String(fd.get('shipping') || 'standard'),
          };
          if (this.step2Form && !this.step2Form.elements.cardName.value) {
            this.step2Form.elements.cardName.value = this.shippingData.name;
            this.step2Form.elements.cardNumber.value = '4242 4242 4242 4242';
            this.step2Form.elements.expiry.value = '08 / 29';
            this.step2Form.elements.cvc.value = '424';
          }
          this.renderReviewSummary();
          this.goToStep(2);
        });
      }

      const backBtn = document.getElementById('co-back-1');
      if (backBtn) {
        backBtn.addEventListener('click', () => this.goToStep(1));
      }

      if (this.step2Form) {
        this.step2Form.addEventListener('submit', (e) => {
          e.preventDefault();
          this.completeDemoOrder();
        });
      }

      const doneBtn = document.getElementById('co-done');
      if (doneBtn) {
        doneBtn.addEventListener('click', () => closeAnimatedDialog(this.dialog));
      }
    }

    open() {
      if (!this.dialog || this.bag.entries.length === 0) return;
      const pricing = this.bag.computePricing();
      if (this.expressPriceEl) {
        this.expressPriceEl.textContent = pricing.freeExpress
          ? 'Free'
          : MONEY.format(EXPRESS_SHIPPING_FEE);
      }
      this.goToStep(1);
      this.dialog.classList.remove('is-closing');
      delete this.dialog.dataset.closing;
      this.dialog.showModal();
    }

    goToStep(stepNum) {
      [this.step1Form, this.step2Form, this.step3Pane].forEach((pane) => {
        if (!pane) return;
        pane.hidden = Number(pane.dataset.coPane) !== stepNum;
      });
      this.dialog.querySelectorAll('[data-co-indicator]').forEach((li) => {
        const n = Number(li.dataset.coIndicator);
        li.classList.toggle('is-active', n === stepNum);
        li.classList.toggle('is-done', n < stepNum);
      });
    }

    getShippingFee(pricing) {
      if (!this.shippingData || this.shippingData.shipping !== 'express') return 0;
      return pricing.freeExpress ? 0 : EXPRESS_SHIPPING_FEE;
    }

    buildSummaryHTML(pricing, shippingFee) {
      const grandTotal = pricing.total + shippingFee;
      const itemLines = this.bag.entries
        .map((e) => {
          const rec = this.bag.catalog.variantMap.get(e.id);
          if (!rec) return '';
          return `<div class="co-summary-row"><span>${escHtml(rec.item.name)} (${escHtml(rec.variant.o[0])}) × ${e.quantity}</span><span>${MONEY.format(rec.item.price * e.quantity)}</span></div>`;
        })
        .join('');

      const savingsLine =
        pricing.bundleSavings > 0
          ? `<div class="co-summary-row"><span>Look bundle savings (10%)</span><span>−${MONEY.format(pricing.bundleSavings)}</span></div>`
          : pricing.promoSavings > 0
          ? `<div class="co-summary-row"><span>Promo code KOVA10 (10%)</span><span>−${MONEY.format(pricing.promoSavings)}</span></div>`
          : '';

      const shipLabel =
        this.shippingData && this.shippingData.shipping === 'express'
          ? 'Express Courier'
          : 'Standard Shipping';

      return `
        ${itemLines}
        ${savingsLine}
        <div class="co-summary-row"><span>${shipLabel}</span><span>${shippingFee === 0 ? 'Free' : MONEY.format(shippingFee)}</span></div>
        <div class="co-summary-row is-total"><span>Total</span><span>${MONEY.format(grandTotal)}</span></div>
      `;
    }

    renderReviewSummary() {
      const pricing = this.bag.computePricing();
      const shippingFee = this.getShippingFee(pricing);
      const grandTotal = pricing.total + shippingFee;
      if (this.reviewSummaryEl) {
        this.reviewSummaryEl.innerHTML = this.buildSummaryHTML(pricing, shippingFee);
      }
      if (this.placeOrderBtn) {
        this.placeOrderBtn.textContent = `Place order · ${MONEY.format(grandTotal)}`;
      }
    }

    completeDemoOrder() {
      const pricing = this.bag.computePricing();
      const shippingFee = this.getShippingFee(pricing);
      const code = `KV-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;

      if (this.orderIdEl) this.orderIdEl.textContent = `#${code}`;
      if (this.confirmNoteEl && this.shippingData) {
        this.confirmNoteEl.textContent = `Order confirmation generated for ${this.shippingData.name} (${this.shippingData.address}, ${this.shippingData.city} ${this.shippingData.zip}). Preview mode — no real charge was placed.`;
      }
      if (this.receiptEl) {
        this.receiptEl.innerHTML = this.buildSummaryHTML(pricing, shippingFee);
      }

      try {
        localStorage.setItem(
          'kova-last-order-v1',
          JSON.stringify({
            id: code,
            date: new Date().toISOString(),
            shipping: this.shippingData,
            items: this.bag.entries,
            total: pricing.total + shippingFee,
          })
        );
      } catch {
        // ignore
      }

      this.bag.clear();
      const rw = document.querySelector('runway-section');
      if (rw && typeof rw.resetAddedStates === 'function') {
        rw.resetAddedStates();
      }

      this.goToStep(3);
      this.bag.toast(`Order #${code} confirmed`);
    }
  }

  /* ========================================================================
     Shared Theme Toggle (persisted to localStorage)
     ======================================================================== */

  function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const syncThemeUI = (isDark) => {
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
      if (themeMeta) themeMeta.setAttribute('content', isDark ? '#0e0e0e' : '#ffffff');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeBtn.setAttribute(
          'aria-label',
          isDark ? 'Switch to light mode' : 'Switch to dark mode'
        );
      }
      const rw = document.querySelector('runway-section');
      if (rw && rw.sheetHost && typeof rw.copyTokensToSheetHost === 'function') {
        rw.copyTokensToSheetHost(rw.sheetHost);
      }
    };

    const initialDark = document.documentElement.dataset.theme === 'dark';
    syncThemeUI(initialDark);

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextDark = document.documentElement.dataset.theme !== 'dark';
        syncThemeUI(nextDark);
        try {
          localStorage.setItem('kova-theme-v1', nextDark ? 'dark' : 'light');
        } catch {
          // ignore
        }
      });
    }
  }

  /* ========================================================================
     Shared Footer Interactions (Saved Drawer, Bag Drawer & Capsule Dispatch)
     ======================================================================== */

  function initSharedFooter() {
    document.querySelectorAll('[data-open-saved]').forEach((btn) => {
      if (btn.dataset.savedBound === '1') return;
      btn.dataset.savedBound = '1';
      btn.addEventListener('click', () => {
        const trigger = document.getElementById('open-saved');
        if (trigger) trigger.click();
      });
    });

    document.querySelectorAll('[data-open-bag]').forEach((btn) => {
      if (btn.dataset.bagBound === '1') return;
      btn.dataset.bagBound = '1';
      btn.addEventListener('click', () => {
        const trigger = document.getElementById('open-bag');
        if (trigger) trigger.click();
      });
    });

    const form = document.getElementById('footer-dispatch-form');
    const input = document.getElementById('footer-dispatch-email');
    const msg = document.getElementById('footer-dispatch-msg');
    if (form && input && msg) {
      const STORAGE_KEY = 'kova-dispatch-email-v1';
      try {
        if (localStorage.getItem(STORAGE_KEY)) {
          msg.textContent = 'You are on the Capsule 02 list. Use code KOVA10 in your bag for 10% off.';
        }
      } catch {
        // ignore
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!valid) {
          msg.classList.add('is-error');
          msg.textContent = 'Enter a valid email address to join Capsule Dispatch.';
          input.focus();
          return;
        }
        msg.classList.remove('is-error');
        msg.textContent = 'Welcome to KOVA. Use code KOVA10 in your bag for 10% off.';
        input.value = '';
        try {
          localStorage.setItem(STORAGE_KEY, email);
        } catch {
          // ignore
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSharedFooter);
  } else {
    initSharedFooter();
  }

  /* ========================================================================
     Export Shared KovaCore Namespace
     ======================================================================== */

  window.KovaCore = {
    FREE_SHIPPING_THRESHOLD,
    EXPRESS_SHIPPING_FEE,
    MEN_LOOKS,
    WOMEN_LOOKS,
    CATALOG_DATA,
    ITEM_EXTRA_META,
    PDP_IMAGE_MANIFEST,
    validateCatalog,
    MONEY,
    clamp,
    mod,
    wrapPI,
    escHtml,
    getProductGallery,
    buildSizeGuideHTML,
    getProductTabsData,
    DialogScrollLock,
    closeAnimatedDialog,
    flyToCart,
    triggerBagCatchBounce,
    FavoritesStore,
    createPulseHeartMarkup,
    triggerPulseHeartAnimation,
    bindGlobalPulseHearts,
    SavedDrawer,
    StylingBag,
    CheckoutFlow,
    initThemeToggle,
  };
})();
