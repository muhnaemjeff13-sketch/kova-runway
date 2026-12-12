(() => {
  'use strict';

  /* ========================================================================
     1. Inline KOVA Editorial Catalog & Validation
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
    ],
  };

  const ITEM_EXTRA_META = {
    'knit-charcoal': { modelFit: 'Model is 183cm wearing L', colorwayGroup: 'ribbed-knit', colorName: 'Charcoal', swatch: '#2c2d30' },
    'knit-olive': { modelFit: 'Model is 183cm wearing L', colorwayGroup: 'ribbed-knit', colorName: 'Olive', swatch: '#4e5740' },
    'knit-rust': { modelFit: 'Model is 183cm wearing L', colorwayGroup: 'ribbed-knit', colorName: 'Rust', swatch: '#7a4630' },
    'crew-heather': { modelFit: 'Models: 183cm wearing L · 172cm wearing S', colorwayGroup: 'crew-520', colorName: 'Ash Heather', swatch: '#b8b9bb' },
    'crew-navy': { modelFit: 'Model is 178cm wearing L', colorwayGroup: 'crew-520', colorName: 'Midnight Navy', swatch: '#24314a' },
    'crew-sand': { modelFit: 'Model is 172cm wearing S', colorwayGroup: 'crew-520', colorName: 'Limestone Sand', swatch: '#cfc1ab' },
    'tee-white': { modelFit: 'Model is 183cm wearing L', colorwayGroup: 'boxy-tee', colorName: 'Gallery White', swatch: '#f4f3ef' },
    'tee-noir': { modelFit: 'Models: 183cm wearing L · 172cm wearing S', colorwayGroup: 'boxy-tee', colorName: 'Matte Noir', swatch: '#181818' },
    'denim-indigo': { modelFit: 'Model is 183cm wearing 32', colorwayGroup: 'wide-denim', colorName: 'Vintage Indigo', swatch: '#4a627d' },
    'denim-charcoal': { modelFit: 'Model is 183cm wearing 32', colorwayGroup: 'wide-denim', colorName: 'Washed Charcoal', swatch: '#3a3c3e' },
    'trouser-umber': { modelFit: 'Model is 183cm wearing 32', colorwayGroup: 'wide-trouser-m', colorName: 'Brushed Umber', swatch: '#5e4637' },
    'trouser-espresso': { modelFit: 'Model is 172cm wearing 26', colorwayGroup: 'wide-trouser-w', colorName: 'Deep Espresso', swatch: '#3f312a' },
    'trouser-slate': { modelFit: 'Model is 172cm wearing 26', colorwayGroup: 'wide-trouser-w', colorName: 'Slate Wool', swatch: '#52565c' },
    'knit-turtleneck': { modelFit: 'Model is 172cm wearing S', colorwayGroup: 'women-knit', colorName: 'Charcoal', swatch: '#2e2f32' },
    'hoodie-olive-w': { modelFit: 'Model is 172cm wearing S', colorwayGroup: 'women-fleece', colorName: 'Studio Olive', swatch: '#45513a' },
    'shirt-poplin': { modelFit: 'Model is 172cm wearing S', colorwayGroup: 'women-shirt', colorName: 'Bone Poplin', swatch: '#eae6dc' },
    'kova-low-01': { modelFit: 'Unisex EU 36–46 · True to size', colorwayGroup: 'footwear', colorName: 'Stone / Cream', swatch: '#d4cfc5' },
    'kova-court-02': { modelFit: 'Unisex EU 36–46 · True to size', colorwayGroup: 'footwear', colorName: 'Off-White / Noir', swatch: '#edeae3' },
    'kova-noir-03': { modelFit: 'Unisex EU 36–46 · True to size', colorwayGroup: 'footwear', colorName: 'Obsidian / Chalk', swatch: '#1d1d1f' },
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

  const DialogScrollLock = (() => {
    let locked = false;
    let savedY = 0;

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
      const dialogs = Array.from(document.querySelectorAll('dialog.kova-dialog'));
      const obs = new MutationObserver(sync);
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
     2. Upgraded Styling Bag Store (Qty Stepper, Shipping Bar, Promo, Bundle)
     ======================================================================== */

  const STORAGE_KEY = 'kova-styling-bag-v1';

  class StylingBag {
    constructor() {
      this.catalog = validateCatalog(CATALOG_DATA);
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
              if (window.KovaModals) window.KovaModals.openQuickView(productId);
            });
            return;
          }
          const emptyNav = e.target.closest('[data-bag-nav]');
          if (emptyNav) {
            const targetId = emptyNav.dataset.bagNav;
            this.closeDrawer(() => {
              const sec = document.getElementById(targetId);
              const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              if (sec) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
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
            if (rw && productId) rw.markProductAddedInActivePanel(productId);
          } catch (err) {
            this.toast(err.message || 'Please choose an available size.');
          }
        });
      }
    }

    async add(items) {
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
      this.toast(
        items.length > 1
          ? 'Look saved to your styling bag'
          : 'Piece saved to your styling bag'
      );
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

      // Detect complete 3-piece looks for automatic 10% bundle savings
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
      // Never show suggestions when bag is empty (prevents empty-cart confusion)
      if (this.entries.length === 0) return null;

      const pricing = this.computePricing();
      // Once a full 3-piece bundle is already unlocked, keep the cart calm & focused
      if (pricing.bundleSavings > 0) return null;

      const inBagProducts = new Set();
      for (const e of this.entries) {
        const rec = this.catalog.variantMap.get(e.id);
        if (rec) inBagProducts.add(rec.item.id);
      }

      // Find the look closest to completion (missing 1 piece first, then 2 pieces)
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
            `<button type="button" class="bag-upsell__size" data-upsell-variant="${v.id}" data-upsell-product="${item.id}" aria-label="Add ${item.name} size ${v.o[0]}">${v.o[0]}</button>`
        )
        .join('');

      this.upsellEl.hidden = false;
      this.upsellEl.innerHTML = `
        <span class="bag-upsell__kicker">${rec.kicker}</span>
        <p class="bag-upsell__title">${rec.title}</p>
        <div class="bag-upsell__row">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="bag-upsell__info">
            <strong>${item.name}</strong>
            <span>${MONEY.format(item.price)}</span>
          </div>
          <button type="button" class="bag-upsell__toggle" data-upsell-toggle aria-expanded="false">+ Add</button>
        </div>
        <div class="bag-upsell__drawer" hidden>
          <span class="bag-upsell__drawer-label">Select ${item.optionName.toLowerCase()} to add to bag:</span>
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
          <div class="bag-qty" aria-label="Quantity for ${item.name}">
            <button type="button" data-bag-id="${e.id}" data-bag-qty="-1" aria-label="Decrease quantity of ${item.name}">−</button>
            <span>${e.quantity}</span>
            <button type="button" data-bag-id="${e.id}" data-bag-qty="1" aria-label="Increase quantity of ${item.name}">+</button>
          </div>
          <button type="button" class="bag-row-link" data-bag-inspect="${item.id}">Inspect ↗</button>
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

      // Free shipping progress bar
      if (this.shippingText && this.shippingFill) {
        const pct = clamp((total / FREE_SHIPPING_THRESHOLD) * 100, 0, 100);
        this.shippingFill.style.width = `${pct.toFixed(1)}%`;
        if (freeExpress) {
          this.shippingText.textContent = 'Free express shipping unlocked (₱15,000+ threshold)';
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
          <p class="bag-summary-line is-savings"><span>${countLabel}</span><span>−${MONEY.format(bundleSavings)}</span></p>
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
     3. Filterable "Shop All" Catalog Controller
     ======================================================================== */

  class ShopCatalog {
    constructor(bag) {
      this.bag = bag;
      this.gridEl = document.getElementById('shop-grid');
      this.filtersEl = document.getElementById('shop-filters');
      this.categorySelectEl = document.getElementById('shop-category');
      this.searchEl = document.getElementById('shop-search');
      this.sortEl = document.getElementById('shop-sort');
      this.emptyEl = document.getElementById('shop-empty');

      this.department = 'all';
      this.category = 'all';
      this.query = '';
      this.sort = 'featured';
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.cardObserver = null;
      this.tabIndicator = null;

      if (this.gridEl) {
        this.initTabIndicator();
        this.initScrollReveal();
        this.bindEvents();
        this.syncCategoryCounts();
        this.render({ animateTab: false });
      }
    }

    setDepartment(dept, { animate = true } = {}) {
      const valid = ['all', 'women', 'men', 'unisex'].includes(dept) ? dept : 'all';
      const changed = this.department !== valid;
      this.department = valid;

      if (this.filtersEl) {
        this.filtersEl.querySelectorAll('[data-dept]').forEach((btn) => {
          const active = btn.dataset.dept === valid;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      // If active category has 0 pieces in the new department, reset cleanly to All
      const deptItems =
        valid === 'all'
          ? this.bag.catalog.items
          : this.bag.catalog.items.filter((it) => it.department === valid);
      if (this.category !== 'all' && !deptItems.some((it) => it.category === this.category)) {
        this.category = 'all';
        if (this.categorySelectEl) this.categorySelectEl.value = 'all';
      }

      this.syncCategoryCounts();
      requestAnimationFrame(() => this.moveTabIndicator(animate));
      if (changed) this.render({ animateTab: animate });
    }

    syncCategoryCounts() {
      if (!this.categorySelectEl) return;
      const base =
        this.department === 'all'
          ? this.bag.catalog.items
          : this.bag.catalog.items.filter((it) => it.department === this.department);
      const counts = {
        all: base.length,
        tops: base.filter((it) => it.category === 'tops').length,
        bottoms: base.filter((it) => it.category === 'bottoms').length,
        footwear: base.filter((it) => it.category === 'footwear').length,
      };
      const labels = {
        all: `Category: All (${counts.all})`,
        tops: `Tops & Knitwear (${counts.tops})`,
        bottoms: `Bottoms (${counts.bottoms})`,
        footwear: `Footwear (${counts.footwear})`,
      };
      Array.from(this.categorySelectEl.options).forEach((opt) => {
        const key = opt.value;
        if (labels[key]) opt.textContent = labels[key];
        opt.hidden = key !== 'all' && (counts[key] || 0) === 0;
        opt.disabled = key !== 'all' && (counts[key] || 0) === 0;
      });
    }

    initTabIndicator() {
      if (!this.filtersEl) return;
      this.tabIndicator = document.createElement('span');
      this.tabIndicator.className = 'shop__tab-indicator';
      this.tabIndicator.setAttribute('aria-hidden', 'true');
      this.filtersEl.appendChild(this.tabIndicator);

      const sync = () => this.moveTabIndicator(false);
      requestAnimationFrame(sync);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(sync).catch(() => {});
      }
      window.addEventListener('resize', () => this.moveTabIndicator(false), { passive: true });
    }

    moveTabIndicator(animate = true) {
      if (!this.filtersEl || !this.tabIndicator) return;
      const active = this.filtersEl.querySelector('.shop__chip.is-active');
      if (!active) return;
      const left = active.offsetLeft;
      const width = active.offsetWidth;
      if (!animate || this.reducedMotion) {
        this.tabIndicator.style.transition = 'none';
      } else {
        this.tabIndicator.style.transition = '';
      }
      this.tabIndicator.style.transform = `translate3d(${left}px, 0, 0)`;
      this.tabIndicator.style.width = `${width}px`;
      this.tabIndicator.style.opacity = '1';
      if (!animate) {
        void this.tabIndicator.offsetWidth;
        this.tabIndicator.style.transition = '';
      }
    }

    initScrollReveal() {
      if (this.reducedMotion || typeof IntersectionObserver === 'undefined') return;
      this.cardObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const card = entry.target;
            if (entry.isIntersecting) {
              card.classList.remove('is-off-up', 'is-off-down');
              card.classList.add('is-revealed');
            } else {
              card.classList.remove('is-revealed', 'shop-card--tab-in');
              if (entry.boundingClientRect.bottom <= 0) {
                card.classList.add('is-off-up');
                card.classList.remove('is-off-down');
              } else {
                card.classList.add('is-off-down');
                card.classList.remove('is-off-up');
              }
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      );
    }

    bindEvents() {
      if (this.filtersEl) {
        this.filtersEl.addEventListener('click', (e) => {
          const chip = e.target.closest('[data-dept]');
          if (!chip) return;
          this.setDepartment(chip.dataset.dept, { animate: true });
        });
      }

      if (this.categorySelectEl) {
        this.categorySelectEl.addEventListener('change', () => {
          this.category = this.categorySelectEl.value;
          this.render({ animateTab: true });
        });
      }

      if (this.searchEl) {
        this.searchEl.addEventListener('input', () => {
          this.query = this.searchEl.value.trim().toLowerCase();
          this.render({ animateTab: true });
        });
      }

      if (this.sortEl) {
        this.sortEl.addEventListener('change', () => {
          this.sort = this.sortEl.value;
          this.render({ animateTab: true });
        });
      }

      this.gridEl.addEventListener('click', async (e) => {
        const quickToggle = e.target.closest('[data-shop-quick]');
        if (quickToggle) {
          const card = quickToggle.closest('.shop-card');
          const sizesBox = card && card.querySelector('.shop-card__sizes');
          if (!card || !sizesBox) return;
          const open = sizesBox.hidden;
          sizesBox.hidden = !open;
          card.classList.toggle('is-open', open);
          quickToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          return;
        }

        const sizeBtn = e.target.closest('[data-shop-variant]');
        if (sizeBtn) {
          const variantId = Number(sizeBtn.dataset.shopVariant);
          const productId = sizeBtn.dataset.shopProduct;
          try {
            await this.bag.add([{ id: variantId, quantity: 1 }]);
            const rw = document.querySelector('runway-section');
            if (rw && productId) rw.markProductAddedInActivePanel(productId);
            const card = sizeBtn.closest('.shop-card');
            if (card) {
              card.classList.remove('is-open');
              const sizesBox = card.querySelector('.shop-card__sizes');
              const toggle = card.querySelector('[data-shop-quick]');
              if (sizesBox) sizesBox.hidden = true;
              if (toggle) toggle.setAttribute('aria-expanded', 'false');
            }
          } catch (err) {
            this.bag.toast(err.message || 'Please choose an available size.');
          }
          return;
        }

        const openQv = e.target.closest('[data-shop-qv]');
        if (openQv && window.KovaModals) {
          window.KovaModals.openQuickView(openQv.dataset.shopQv);
        }
      });
    }

    getFilteredItems() {
      let list = this.bag.catalog.items.slice();
      if (this.department !== 'all') {
        list = list.filter((it) => it.department === this.department);
      }
      if (this.category !== 'all') {
        list = list.filter((it) => it.category === this.category);
      }
      if (this.query) {
        list = list.filter(
          (it) =>
            it.name.toLowerCase().includes(this.query) ||
            it.vendor.toLowerCase().includes(this.query) ||
            it.department.toLowerCase().includes(this.query) ||
            it.description.toLowerCase().includes(this.query)
        );
      }
      if (this.sort === 'featured' && this.department === 'all' && this.category === 'all' && !this.query) {
        // 18 items + 3 span-2 sneaker leads = 21 cells (7 exact rows of 3, 0 orphans)
        const editorialOrder = [
          'kova-low-01',
          'crew-sand',
          'knit-charcoal',
          'trouser-espresso',
          'denim-indigo',
          'knit-turtleneck',
          'kova-court-02',
          'tee-white',
          'denim-charcoal',
          'hoodie-olive-w',
          'trouser-slate',
          'knit-olive',
          'trouser-umber',
          'kova-noir-03',
          'shirt-poplin',
          'tee-noir',
          'knit-rust',
          'crew-heather',
        ];
        list.sort((a, b) => editorialOrder.indexOf(a.id) - editorialOrder.indexOf(b.id));
      } else if (this.sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (this.sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      }
      return list;
    }

    render({ animateTab = false } = {}) {
      const items = this.getFilteredItems();
      if (this.emptyEl) this.emptyEl.hidden = items.length > 0;
      if (this.cardObserver) this.cardObserver.disconnect();
      this.gridEl.innerHTML = '';

      const isEditorialGrid =
        this.department === 'all' && this.category === 'all' && !this.query && this.sort === 'featured';
      const leadIds = new Set(['kova-low-01', 'kova-court-02', 'kova-noir-03']);

      const frag = document.createDocumentFragment();
      items.forEach((item, idx) => {
        const card = document.createElement('article');
        const classes = ['shop-card'];
        if (isEditorialGrid && leadIds.has(item.id)) classes.push('shop-card--lead');
        if (animateTab && !this.reducedMotion) classes.push('shop-card--tab-in');
        else classes.push('is-revealed');
        card.className = classes.join(' ');
        card.style.setProperty('--card-i', String(Math.min(idx, 8)));

        const badgeHtml = item.badge
          ? `<span class="shop-card__badge">${item.badge}</span>`
          : '';
        const sizesHtml = item.variants
          .map(
            (v) =>
              `<button type="button" class="shop-card__size-btn" data-shop-variant="${v.id}" data-shop-product="${item.id}" aria-label="Add ${item.name} size ${v.o[0]} to bag">${v.o[0]}</button>`
          )
          .join('');

        card.innerHTML = `
          <button type="button" class="shop-card__media" data-shop-qv="${item.id}" aria-label="Preview ${item.name}">
            ${badgeHtml}
            <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
          </button>
          <div class="shop-card__meta">
            <div class="shop-card__copy">
              <span class="shop-card__vendor">${item.vendor}</span>
              <button type="button" class="shop-card__name" data-shop-qv="${item.id}">${item.name}</button>
            </div>
            <div class="shop-card__right">
              <span class="shop-card__price">${MONEY.format(item.price)}</span>
              <button type="button" class="shop-card__quick-toggle" data-shop-quick aria-expanded="false">Quick add +</button>
            </div>
          </div>
          <div class="shop-card__sizes" hidden>${sizesHtml}</div>
        `;
        frag.appendChild(card);
      });
      this.gridEl.appendChild(frag);

      if (this.cardObserver) {
        this.gridEl.querySelectorAll('.shop-card').forEach((card) => {
          this.cardObserver.observe(card);
        });
      }
    }
  }

  /* ========================================================================
     4. 3-Step Simulated Checkout Flow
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
          return `<div class="co-summary-row"><span>${rec.item.name} (${rec.variant.o[0]}) × ${e.quantity}</span><span>${MONEY.format(rec.item.price * e.quantity)}</span></div>`;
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
     5. Zero-Dead-Link Portfolio Modals & Sticky Nav Scroll-Spy
     ======================================================================== */

  class PortfolioModals {
    constructor(bag) {
      this.bag = bag;
      this.lookbookDialog = document.getElementById('lookbook-dialog');
      this.lookbookGrid = document.getElementById('lookbook-grid');
      this.qvDialog = document.getElementById('quickview-dialog');
      this.mobileNavDialog = document.getElementById('mobile-nav-dialog');
      this.mobileNavBtn = document.getElementById('open-mobile-nav');
      this.qvState = { productId: null, variantId: null };

      this.bindDialogs();
      this.bindMobileNav();
      this.bindNav();
      this.initScrollSpy();
    }

    getRunway() {
      return document.querySelector('runway-section');
    }

    bindDialogs() {
      [this.lookbookDialog, this.qvDialog].forEach((dlg) => {
        if (!dlg) return;
        dlg.addEventListener('cancel', (e) => {
          e.preventDefault();
          closeAnimatedDialog(dlg);
        });
        dlg.addEventListener('click', (e) => {
          if (e.target.closest('[data-dialog-close]')) {
            closeAnimatedDialog(dlg);
            return;
          }
          if (e.target === dlg) {
            const rect = dlg.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            if (!inside) closeAnimatedDialog(dlg);
          }
        });
      });

      const qvPills = document.getElementById('qv-pills');
      if (qvPills) {
        qvPills.addEventListener('change', (e) => {
          const input = e.target.closest('input[type="radio"]');
          if (!input) return;
          this.qvState.variantId = Number(input.value);
        });
      }

      const qvAdd = document.getElementById('qv-add');
      if (qvAdd) {
        qvAdd.addEventListener('click', async () => {
          if (!this.qvState.variantId) return;
          try {
            await this.bag.add([{ id: this.qvState.variantId, quantity: 1 }]);
            const rw = this.getRunway();
            if (rw && this.qvState.productId) {
              rw.markProductAddedInActivePanel(this.qvState.productId);
            }
            if (this.qvDialog) closeAnimatedDialog(this.qvDialog);
          } catch (err) {
            this.bag.toast(err.message || 'Please choose an available size.');
          }
        });
      }

      // Interactive Zoom Loupe on #qv-stage
      const qvStage = document.getElementById('qv-stage');
      const qvImg = document.getElementById('qv-img');
      const qvZoomHint = document.getElementById('qv-zoom-hint');
      if (qvStage && qvImg) {
        const toggleZoom = (forceOff = false) => {
          const next = forceOff ? false : !qvStage.classList.contains('is-zoomed');
          qvStage.classList.toggle('is-zoomed', next);
          if (!next) qvImg.style.transformOrigin = 'center center';
          if (qvZoomHint) qvZoomHint.textContent = next ? 'Click to reset' : 'Click to zoom';
        };
        qvStage.addEventListener('click', () => toggleZoom(false));
        qvStage.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleZoom(false);
          }
        });
        qvStage.addEventListener('pointermove', (e) => {
          if (!qvStage.classList.contains('is-zoomed') || e.pointerType !== 'mouse') return;
          const rect = qvStage.getBoundingClientRect();
          const px = clamp(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100, 0, 100);
          const py = clamp(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100, 0, 100);
          qvImg.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
        });
        qvStage.addEventListener('pointerleave', (e) => {
          if (e.pointerType === 'mouse' && qvStage.classList.contains('is-zoomed')) {
            toggleZoom(true);
          }
        });
        this._resetQvZoom = () => toggleZoom(true);
      }

      // Size guide toggle (mutually exclusive with detail accordions)
      const sgBtn = document.getElementById('qv-sizeguide-toggle');
      const sgBox = document.getElementById('qv-sizeguide');
      const qvAcc = document.getElementById('qv-accordions');

      const closeAllQvAccordions = (except = null) => {
        if (!qvAcc) return;
        qvAcc.querySelectorAll('.qv-acc').forEach((acc) => {
          if (acc === except) return;
          acc.classList.remove('is-open');
          const b = acc.querySelector('.qv-acc__btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      };

      const closeSizeGuide = () => {
        if (!sgBtn || !sgBox) return;
        sgBox.hidden = true;
        sgBtn.setAttribute('aria-expanded', 'false');
      };

      if (sgBtn && sgBox) {
        sgBtn.addEventListener('click', () => {
          const nextOpen = sgBox.hidden;
          if (nextOpen) closeAllQvAccordions();
          sgBox.hidden = !nextOpen;
          sgBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        });
      }

      // 3 Editorial Detail Accordions inside Quick-View (single-open like FAQs)
      if (qvAcc) {
        qvAcc.addEventListener('click', (e) => {
          const btn = e.target.closest('.qv-acc__btn');
          if (!btn) return;
          const item = btn.closest('.qv-acc');
          if (!item) return;
          const nextOpen = !item.classList.contains('is-open');
          closeAllQvAccordions(nextOpen ? item : null);
          if (nextOpen) closeSizeGuide();
          item.classList.toggle('is-open', nextOpen);
          btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        });
      }

      // Jump directly to styled look on 3D Runway (switches Men/Women edit if needed)
      const jumpBtn = document.getElementById('qv-jump-runway');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', () => {
          const lookIdx = this.qvState.activeLookIndex;
          const lookEdit = this.qvState.activeLookEdit || 'men';
          if (typeof lookIdx !== 'number') return;
          closeAnimatedDialog(this.qvDialog, () => {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            const rw = this.getRunway();
            if (rw) {
              rw.closePopup();
              if (typeof rw.setEdit === 'function' && rw.edit !== lookEdit) {
                rw.setEdit(lookEdit, lookIdx);
              } else {
                rw.go(lookIdx);
              }
            }
          });
        });
      }

      // Dual Men/Women Lookbook Contact Sheet tabs
      const lbTabs = document.getElementById('lookbook-tabs');
      if (lbTabs) {
        lbTabs.addEventListener('click', (e) => {
          const tab = e.target.closest('[data-lb-edit]');
          if (!tab) return;
          this.renderLookbookEdit(tab.dataset.lbEdit);
        });
      }

      // Quick View thumbnail horizontal scroll arrows
      const qvThumbs = document.getElementById('qv-thumbs');
      const prevThumbBtn = document.querySelector('[data-qv-thumbs-prev]');
      const nextThumbBtn = document.querySelector('[data-qv-thumbs-next]');
      const syncThumbArrows = () => {
        if (!qvThumbs || !prevThumbBtn || !nextThumbBtn) return;
        const overflow = qvThumbs.scrollWidth > qvThumbs.clientWidth + 4;
        prevThumbBtn.hidden = !overflow || qvThumbs.scrollLeft <= 2;
        nextThumbBtn.hidden = !overflow || qvThumbs.scrollLeft + qvThumbs.clientWidth >= qvThumbs.scrollWidth - 2;
      };
      this._syncQvThumbArrows = syncThumbArrows;
      if (qvThumbs && prevThumbBtn && nextThumbBtn) {
        prevThumbBtn.addEventListener('click', () => {
          qvThumbs.scrollBy({ left: -160, behavior: 'smooth' });
        });
        nextThumbBtn.addEventListener('click', () => {
          qvThumbs.scrollBy({ left: 160, behavior: 'smooth' });
        });
        qvThumbs.addEventListener('scroll', syncThumbArrows, { passive: true });
        window.addEventListener('resize', syncThumbArrows, { passive: true });
      }
    }

    bindMobileNav() {
      if (!this.mobileNavDialog || !this.mobileNavBtn) return;
      const syncExpanded = (open) => {
        this.mobileNavBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      const closeNav = (onClosed) => {
        syncExpanded(false);
        closeAnimatedDialog(this.mobileNavDialog, onClosed);
      };

      this.mobileNavBtn.addEventListener('click', () => {
        if (this.mobileNavDialog.open) {
          closeNav();
          return;
        }
        this.mobileNavDialog.classList.remove('is-closing');
        delete this.mobileNavDialog.dataset.closing;
        this.mobileNavDialog.showModal();
        syncExpanded(true);
      });

      this.mobileNavDialog.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeNav();
      });

      this.mobileNavDialog.addEventListener('close', () => syncExpanded(false));

      this.mobileNavDialog.addEventListener('click', (e) => {
        if (e.target.closest('[data-dialog-close]')) {
          closeNav();
          return;
        }
        if (e.target === this.mobileNavDialog) {
          const rect = this.mobileNavDialog.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (!inside) closeNav();
          return;
        }

        const deptLink = e.target.closest('[data-mobile-dept]');
        if (deptLink) {
          e.preventDefault();
          const dept = deptLink.dataset.mobileDept;
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const behavior = reduced ? 'auto' : 'smooth';
          closeNav(() => {
            const rw = this.getRunway();
            if (window.KovaShop) window.KovaShop.setDepartment(dept, { animate: true });
            this.setActiveDeptNav(dept);
            if ((dept === 'women' || dept === 'men') && rw && typeof rw.setEdit === 'function') {
              rw.setEdit(dept, 0);
              const sec = document.getElementById('runway');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            } else {
              const sec = document.getElementById('shop');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            }
          });
          return;
        }

        const navLink = e.target.closest('[data-mobile-nav]');
        if (navLink) {
          e.preventDefault();
          const action = navLink.dataset.mobileNav;
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const behavior = reduced ? 'auto' : 'smooth';
          closeNav(() => {
            if (action === 'lookbook') {
              this.openLookbook();
            } else if (action === 'shop') {
              this.setActiveDeptNav(null);
              if (window.KovaShop) window.KovaShop.setDepartment('all', { animate: true });
              const sec = document.getElementById('shop');
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            } else {
              const sec = document.getElementById(action);
              if (sec) sec.scrollIntoView({ behavior, block: 'start' });
            }
          });
        }
      });

      window.addEventListener(
        'resize',
        () => {
          if (window.innerWidth > 959 && this.mobileNavDialog.open) {
            closeNav();
          }
        },
        { passive: true }
      );
    }

    bindNav() {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior = reduced ? 'auto' : 'smooth';

      document.addEventListener('click', (e) => {
        const deptNav = e.target.closest('[data-dept-nav]');
        if (deptNav) {
          e.preventDefault();
          const dept = deptNav.dataset.deptNav;
          const rw = this.getRunway();
          if (window.KovaShop) window.KovaShop.setDepartment(dept, { animate: true });
          this.setActiveDeptNav(dept);

          if ((dept === 'women' || dept === 'men') && rw && typeof rw.setEdit === 'function') {
            rw.setEdit(dept, 0);
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else {
            const sec = document.getElementById('shop');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          }
          return;
        }

        const nav = e.target.closest('[data-nav]');
        if (nav) {
          e.preventDefault();
          const action = nav.dataset.nav;
          if (action === 'home') {
            this.setActiveDeptNav(null);
            this.setActiveNav('home');
            window.scrollTo({ top: 0, behavior });
          } else if (action === 'runway') {
            this.setActiveNav('runway');
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'shop') {
            this.setActiveDeptNav(null);
            if (window.KovaShop) window.KovaShop.setDepartment('all', { animate: true });
            this.setActiveNav('shop');
            const sec = document.getElementById('shop');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'lookbook') {
            this.openLookbook();
          } else if (action === 'craft') {
            const sec = document.getElementById('craft');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'faq') {
            const sec = document.getElementById('faq');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          } else if (action === 'about') {
            this.setActiveNav('about');
            const sec = document.getElementById('about');
            if (sec) sec.scrollIntoView({ behavior, block: 'start' });
          }
          return;
        }

        const qvLink = e.target.closest('[data-quick-view]');
        if (qvLink) {
          e.preventDefault();
          const rw = this.getRunway();
          if (rw) rw.engage();
          this.openQuickView(qvLink.dataset.quickView);
        }
      });
    }

    setActiveDeptNav(dept) {
      document.querySelectorAll('.site-header nav a[data-dept-nav]').forEach((a) => {
        if (dept && a.dataset.deptNav === dept) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    setActiveNav(key) {
      document.querySelectorAll('.site-header nav a[data-nav]').forEach((a) => {
        if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    }

    initScrollSpy() {
      const map = [
        { id: 'hero', nav: 'home' },
        { id: 'runway', nav: 'runway' },
        { id: 'shop', nav: 'shop' },
        { id: 'about', nav: 'about' },
      ];
      let raf = 0;
      const update = () => {
        raf = 0;
        const offset = 160;
        let current = 'home';
        for (const { id, nav } of map) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= offset) current = nav;
        }
        this.setActiveNav(current);
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!raf) raf = requestAnimationFrame(update);
        },
        { passive: true }
      );
      update();
    }

    openLookbook(preferredEdit) {
      if (!this.lookbookDialog || !this.lookbookGrid) return;
      const rw = this.getRunway();
      const edit = preferredEdit || (rw && rw.edit) || 'men';
      this.renderLookbookEdit(edit);

      this.lookbookDialog.classList.remove('is-closing');
      delete this.lookbookDialog.dataset.closing;
      this.lookbookDialog.showModal();
      const body = this.lookbookDialog.querySelector('.lookbook-modal__body');
      if (body) body.scrollTop = 0;
    }

    renderLookbookEdit(edit) {
      if (!this.lookbookGrid) return;
      const safeEdit = edit === 'women' ? 'women' : 'men';
      const rw = this.getRunway();
      const activeEdit = (rw && rw.edit) || 'men';
      const activeIdx = rw ? rw.index : 0;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const lbTabs = document.getElementById('lookbook-tabs');
      if (lbTabs) {
        lbTabs.querySelectorAll('[data-lb-edit]').forEach((btn) => {
          const active = btn.dataset.lbEdit === safeEdit;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      const looks =
        (this.bag.catalog.runways && this.bag.catalog.runways[safeEdit]) || this.bag.catalog.looks;
      const prefix = safeEdit === 'women' ? 'WOMEN' : 'MEN';

      this.lookbookGrid.innerHTML = '';
      for (const look of looks) {
        const card = document.createElement('button');
        card.type = 'button';
        const isCurrent = activeEdit === safeEdit && look.index === activeIdx;
        card.className = 'lookbook-card' + (isCurrent ? ' is-current' : '');
        const num = String(look.index + 1).padStart(2, '0');
        card.innerHTML = `
          <div class="lookbook-card-stage">
            <img src="${look.image}" alt="${look.name}" loading="lazy">
          </div>
          <div class="lookbook-card-head">
            <span class="lookbook-card-num">${prefix} ${num}</span>
            ${isCurrent ? '<span class="lookbook-card-status">Active</span>' : ''}
          </div>
          <span class="lookbook-card-name">${look.name}</span>
          <span class="lookbook-card-desc">${look.description}</span>
        `;
        card.addEventListener('click', () => {
          closeAnimatedDialog(this.lookbookDialog, () => {
            const sec = document.getElementById('runway');
            if (sec) sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            if (rw) {
              rw.closePopup();
              if (typeof rw.setEdit === 'function' && rw.edit !== safeEdit) {
                rw.setEdit(safeEdit, look.index);
              } else {
                rw.go(look.index);
              }
            }
          });
        });
        this.lookbookGrid.appendChild(card);
      }
    }

    buildSizeGuideHTML(category, department) {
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

    openQuickView(productId) {
      if (!this.qvDialog) return;
      const item = this.bag.catalog.itemMap.get(productId);
      if (!item) return;

      if (this._resetQvZoom) this._resetQvZoom();

      document.getElementById('qv-vendor').textContent = item.vendor;
      document.getElementById('qv-title').textContent = item.name;
      const mobileTitleEl = document.getElementById('qv-mobile-title');
      if (mobileTitleEl) mobileTitleEl.textContent = item.name;
      const badgeEl = document.getElementById('qv-badge');
      if (badgeEl) {
        badgeEl.hidden = !item.badge;
        badgeEl.textContent = item.badge || '';
      }

      document.getElementById('qv-price').textContent = MONEY.format(item.price);
      document.getElementById('qv-desc').textContent = item.description;
      const modelFitEl = document.getElementById('qv-model-fit');
      if (modelFitEl) {
        modelFitEl.textContent = item.modelFit || '';
        modelFitEl.hidden = !item.modelFit;
      }

      // Render sibling colorway switcher if item shares a silhouette family
      const cwWrap = document.getElementById('qv-colorways');
      if (cwWrap) {
        const siblings = item.colorwayGroup
          ? this.bag.catalog.items.filter((it) => it.colorwayGroup === item.colorwayGroup)
          : [];
        if (siblings.length > 1) {
          cwWrap.hidden = false;
          cwWrap.innerHTML = `<span class="qv-colorways__label">Finish: <strong>${item.colorName || ''}</strong></span><div class="qv-colorways__list"></div>`;
          const list = cwWrap.querySelector('.qv-colorways__list');
          siblings.forEach((sib) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'qv-swatch' + (sib.id === item.id ? ' is-active' : '');
            btn.setAttribute('aria-pressed', sib.id === item.id ? 'true' : 'false');
            btn.setAttribute('aria-label', `Switch to ${sib.name} (${sib.colorName || ''})`);
            btn.innerHTML = `<span class="qv-swatch__dot" style="background:${sib.swatch || '#151413'}" aria-hidden="true"></span><span>${sib.colorName || sib.name}</span>`;
            if (sib.id !== item.id) {
              btn.addEventListener('click', () => this.openQuickView(sib.id));
            }
            list.appendChild(btn);
          });
        } else {
          cwWrap.hidden = true;
          cwWrap.innerHTML = '';
        }
      }

      document.getElementById('qv-legend').textContent = item.optionName;
      const accFit = document.getElementById('qv-acc-fit');
      if (accFit) accFit.textContent = item.fit || '';
      const accMat = document.getElementById('qv-acc-materials');
      if (accMat) accMat.textContent = item.materials || '';

      // Reset size guide collapsed & populate matching chart
      const sgBtn = document.getElementById('qv-sizeguide-toggle');
      const sgBox = document.getElementById('qv-sizeguide');
      if (sgBox && sgBtn) {
        sgBox.hidden = true;
        sgBtn.setAttribute('aria-expanded', 'false');
        sgBox.innerHTML = this.buildSizeGuideHTML(item.category, item.department);
      }

      // Reset accordions (1st open, 2nd & 3rd closed)
      const accItems = this.qvDialog.querySelectorAll('.qv-acc');
      accItems.forEach((el, idx) => {
        const open = idx === 0;
        el.classList.toggle('is-open', open);
        const btn = el.querySelector('.qv-acc__btn');
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      // Build gallery views: Studio Flat Shot + Styled-in-Runway Looks
      const styledLooks = this.bag.catalog.looks.filter((l) => l.products.includes(item.id));
      const views = [
        {
          label: 'Studio',
          src: item.image,
          alt: item.name,
          isCover: true,
          look: styledLooks[0] || null,
        },
        ...styledLooks.map((look) => {
          const prefix = look.edit === 'women' ? 'W' : 'M';
          return {
            label: `${prefix}${String(look.index + 1).padStart(2, '0')}`,
            src: look.image,
            alt: `${item.name} styled in ${look.name}`,
            isCover: false,
            look,
          };
        }),
      ];

      const imgEl = document.getElementById('qv-img');
      const stageEl = document.getElementById('qv-stage');
      const thumbsEl = document.getElementById('qv-thumbs');
      const runwayBar = document.getElementById('qv-runway-bar');
      const runwayLabel = document.getElementById('qv-runway-label');

      const setView = (viewIdx) => {
        const v = views[viewIdx] || views[0];
        if (this._resetQvZoom) this._resetQvZoom();
        imgEl.src = v.src;
        imgEl.alt = v.alt;
        if (stageEl) stageEl.classList.toggle('is-cover', Boolean(v.isCover));
        if (thumbsEl) {
          thumbsEl.querySelectorAll('.qv-thumb').forEach((btn, idx) => {
            const active = idx === viewIdx;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
          });
        }
        if (v.look && runwayBar && runwayLabel) {
          const num = String(v.look.index + 1).padStart(2, '0');
          const editLabel = v.look.edit === 'women' ? 'Women' : 'Men';
          runwayLabel.textContent = `Styled in ${editLabel} Look ${num} · ${v.look.name}`;
          this.qvState.activeLookIndex = v.look.index;
          this.qvState.activeLookEdit = v.look.edit || 'men';
          runwayBar.hidden = false;
        } else if (runwayBar) {
          this.qvState.activeLookIndex = null;
          this.qvState.activeLookEdit = null;
          runwayBar.hidden = true;
        }
      };

      if (thumbsEl) {
        thumbsEl.innerHTML = '';
        views.forEach((v, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'qv-thumb' + (idx === 0 ? ' is-active' : '');
          btn.setAttribute('role', 'tab');
          btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
          btn.innerHTML = `<img src="${v.src}" alt="" aria-hidden="true"><span>${v.label}</span>`;
          btn.addEventListener('click', () => setView(idx));
          thumbsEl.appendChild(btn);
        });
      }

      const pillsEl = document.getElementById('qv-pills');
      pillsEl.innerHTML = '';
      item.variants.forEach((v, idx) => {
        const label = document.createElement('label');
        label.className = 'rw__pill' + (v.a ? '' : ' is-unavailable');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'qv-size';
        input.value = String(v.id);
        if (idx === 0) {
          input.checked = true;
          this.qvState = {
            productId: item.id,
            variantId: v.id,
            activeLookIndex: styledLooks[0] ? styledLooks[0].index : null,
          };
        }
        const span = document.createElement('span');
        span.className = 'rw__pill-label';
        span.textContent = v.o[0];
        label.append(input, span);
        pillsEl.appendChild(label);
      });

      setView(0);
      this.qvDialog.classList.remove('is-closing');
      delete this.qvDialog.dataset.closing;
      if (!this.qvDialog.open) this.qvDialog.showModal();
      const splitEl = this.qvDialog.querySelector('.qv-split');
      const specScroll = this.qvDialog.querySelector('.qv-spec__scroll');
      if (splitEl) splitEl.scrollTop = 0;
      if (specScroll) specScroll.scrollTop = 0;
      if (thumbsEl) thumbsEl.scrollLeft = 0;
      if (this._syncQvThumbArrows) requestAnimationFrame(() => this._syncQvThumbArrows());
    }
  }

  /* ========================================================================
     6. <runway-section> Web Component (3D Ring & Classic Diagonal Queue)
     ======================================================================== */

  const SHEET_TOKENS = [
    '--rw-panel',
    '--rw-text',
    '--rw-muted',
    '--rw-line',
    '--rw-accent',
    '--rw-on-accent',
    '--rw-btn-bg',
    '--rw-btn-fg',
    '--rw-btn-radius',
    '--rw-pill-radius',
    '--rw-bar-r',
    '--rw-thumb-radius',
    '--rw-pt-size',
    '--rw-price',
    '--rw-opt',
    '--rw-ease',
    '--rw-ease-sheet',
    '--rw-ease-spring',
  ];

  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._init) return;
      this._init = true;

      this.bag = window.KovaBag;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      this.stage = this.querySelector('[data-rw-stage]');
      this.actorsEl = this.querySelector('[data-rw-actors]');
      this.heroesEl = this.querySelector('[data-rw-heroes]');
      this.panelEl = this.querySelector('.rw__panel');
      this.liveEl = this.querySelector('[data-rw-live]');
      this.piecesEl = this.querySelector('[data-rw-pieces]');
      this.counterEl = this.querySelector('[data-rw-counter]');
      this.autoBtn = this.querySelector('[data-rw-auto]');
      this.cursorEl = this.querySelector('[data-rw-cursor]');
      this.lbEl = this.querySelector('[data-rw-lb]');
      this.lbStage = this.querySelector('[data-rw-lb-stage]');
      this.lbKicker = this.querySelector('[data-rw-lb-kicker]');
      this.lbName = this.querySelector('[data-rw-lb-name]');
      this.lbCloseBtn = this.querySelector('[data-rw-zoom-close]');

      this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
      this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
      this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
      this.n = this.heroes.length;

      this.blurOn = this.dataset.blur !== 'false';
      this.desktopStyle = this.dataset.style || 'ring';
      this.mobileStyle = this.dataset.mstyle || 'classic';
      this.autoplayWanted = this.dataset.autoplay === 'true';
      this.speed = Math.max(1500, Number(this.dataset.speed || 5000));
      this.msgChoose = this.dataset.msgChoose || 'Pick a size for: [items]';
      this.msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      this.msgSoldout = this.dataset.msgSoldout || 'Sold out';

      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.lag = 0.04;

      const origModels = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.N = this.n * Math.ceil(8 / this.n);
      for (let i = origModels.length; i < this.N; i++) {
        const clone = origModels[i % this.n].cloneNode(true);
        clone.setAttribute('data-rw-clone', '');
        clone.querySelectorAll('img').forEach((img) => {
          img.setAttribute('loading', 'lazy');
        });
        this.actorsEl.appendChild(clone);
      }

      this.bodyEls = Array.from(this.actorsEl.querySelectorAll('[data-rw-model]'));
      this.startOffset = this.reducedMotion ? 0 : 1.15;

      this.edit = 'men';
      this.editTabsEl = this.querySelector('[data-rw-edit-tabs]');
      this.index = 0;
      this.target = 0;
      this.cur = -this.startOffset;
      this.vel = 0;
      this.still = false;
      this.dragging = false;
      this.suppressClickUntil = 0;
      this.visible = false;
      this.playing = false;
      this.engaged = false;
      this.panelHover = false;
      this.zoomed = false;
      this.autoTimer = null;
      this.lbClearTimer = null;
      this.rafId = 0;
      this.measureRaf = 0;
      this.lastFrameTime = 0;
      this.wheelAcc = 0;
      this.wheelLockUntil = 0;
      this.vh = window.innerHeight;
      this.lastWinW = window.innerWidth;
      this.isMobile = window.innerWidth <= 749;
      this.mode = this.isMobile ? this.mobileStyle : this.desktopStyle;
      this.W = 0;
      this.H = 0;
      this.unit = 200;
      this.fs = 1.08;

      this.sheetHost = null;
      this.openSheet = null;

      this.bodies = this.bodyEls.map((el, a) => {
        const goal = mod(a, this.N);
        const startX = goal + this.startOffset;
        return {
          a,
          look: a % this.n,
          el,
          hit: el.querySelector('.rw__hit'),
          w: 315,
          lastBlur: '',
          x: startX,
          g: startX,
          v: 0,
          goal,
          trip: false,
          from: startX,
        };
      });

      this.initImageDecodes();
      this.initFeetProbes();
      this.initPickers();

      this.classList.add('rw--js');
      if (this.reducedMotion) {
        this.classList.add('is-revealed');
      } else {
        this.revealObs = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              this.revealObs.disconnect();
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                  this.kick();
                });
              });
            }
          },
          { threshold: 0, rootMargin: '0px 0px -18% 0px' }
        );
        this.revealObs.observe(this);
      }

      this.visObs = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible) {
            this.kick();
          } else {
            this.stopLoop();
          }
        },
        { threshold: 0 }
      );
      this.visObs.observe(this);

      this.resizeTimer = null;
      this.onWinResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.measure(), 120);
      };
      window.addEventListener('resize', this.onWinResize, { passive: true });

      this.stageRO = new ResizeObserver(() => {
        if (this.measureRaf) return;
        this.measureRaf = requestAnimationFrame(() => {
          this.measureRaf = 0;
          this.measure();
        });
      });
      this.stageRO.observe(this.stage);

      this.onVisChange = () => {
        if (!document.hidden && this.visible) {
          this.lastFrameTime = 0;
          this.kick();
        } else {
          this.stopLoop();
        }
      };
      document.addEventListener('visibilitychange', this.onVisChange);

      this.bindStagePointer();
      this.bindWheelAndKeys();
      this.bindClickAndChange();
      this.bindPanelHover();
      this.initCursor();

      this.measure();
      this.setIndex(0, true);
      if (this.reducedMotion) {
        this.cur = this.target;
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
      }

      if (this.autoplayWanted && !this.reducedMotion) {
        this.play(true);
      }
    }

    disconnectedCallback() {
      this.stopLoop();
      this.stopCursorLoop();
      if (this.measureRaf) {
        cancelAnimationFrame(this.measureRaf);
        this.measureRaf = 0;
      }
      clearTimeout(this.autoTimer);
      clearTimeout(this.resizeTimer);
      clearTimeout(this.lbClearTimer);
      if (this.revealObs) this.revealObs.disconnect();
      if (this.visObs) this.visObs.disconnect();
      if (this.stageRO) this.stageRO.disconnect();
      window.removeEventListener('resize', this.onWinResize);
      document.removeEventListener('visibilitychange', this.onVisChange);
      this.dockAllSheets();
      if (this.sheetHost) {
        this.sheetHost.remove();
        this.sheetHost = null;
      }
    }

    initImageDecodes() {
      this.querySelectorAll('img[data-model-image]').forEach((img) => {
        const show = () => img.classList.add('is-decoded');
        if (img.complete && img.naturalWidth > 0) {
          show();
          return;
        }
        if (typeof img.decode === 'function') {
          img.decode().then(show).catch(() => {
            if (img.naturalWidth > 0) show();
            else img.addEventListener('load', show, { once: true });
          });
        } else {
          img.addEventListener('load', show, { once: true });
        }
      });
    }

    initFeetProbes() {
      this.heroes.forEach((hero, lookIndex) => {
        const url = hero.dataset.probe;
        if (!url) return;
        const probeImg = new Image();
        probeImg.crossOrigin = 'anonymous';
        probeImg.onload = () => {
          try {
            const w = 48;
            const ratio = probeImg.naturalHeight / (probeImg.naturalWidth || 1);
            const h = Math.max(1, Math.round(w * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) return;
            ctx.drawImage(probeImg, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            let lastRow = h - 1;
            outer: for (let y = h - 1; y >= 0; y--) {
              for (let x = 0; x < w; x++) {
                if (data[(y * w + x) * 4 + 3] > 40) {
                  lastRow = y;
                  break outer;
                }
              }
            }
            const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
            const val = foot.toFixed(4);
            hero.style.setProperty('--rw-foot', val);
            this.bodies.forEach((b) => {
              if (b.look === lookIndex) b.el.style.setProperty('--rw-foot', val);
            });
          } catch {
            // Silently retain 0 offset
          }
        };
        probeImg.src = url;
      });
    }

    measure() {
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const wasMobile = this.isMobile;
      this.isMobile = winW <= 749;
      this.mode = this.isMobile ? this.mobileStyle : this.desktopStyle;

      if (wasMobile && !this.isMobile) {
        this.dockAllSheets();
      }

      let frameH;
      if (this.isMobile) {
        if (winW !== this.lastWinW || Math.abs(winH - this.vh) >= 160) {
          this.vh = winH;
          this.lastWinW = winW;
        }
        const pct = clamp(Number(this.dataset.mheightVh || 109), 50, 120);
        frameH = Math.round((this.vh * pct) / 100);
      } else {
        this.vh = winH;
        this.lastWinW = winW;
        let headerH = 0;
        document
          .querySelectorAll(
            '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar'
          )
          .forEach((el) => {
            if (!el.contains(this)) {
              const rect = el.getBoundingClientRect();
              if (rect.height > 0) headerH += rect.height;
            }
          });
        frameH = Math.max(380, Math.round(winH - headerH));
      }

      const nextFrameStr = `${frameH}px`;
      if (this.style.getPropertyValue('--rw-frame-h') !== nextFrameStr) {
        this.style.setProperty('--rw-frame-h', nextFrameStr);
      }

      const rect = this.stage.getBoundingClientRect();
      this.W = rect.width || winW;
      this.H = rect.height || Math.max(300, frameH - 120);

      this.fs = this.mode === 'ring' ? 1.08 : 1;
      this.stage.style.setProperty('--rw-fs', String(this.fs));

      let modelH;
      if (this.mode === 'ring') {
        modelH = Math.max(200, Math.round((this.H - 34 - 18) / 1.08));
      } else {
        const padBottom = this.isMobile ? 24 : 36;
        modelH = Math.max(200, Math.round(this.H - padBottom - 18));
      }
      this.stage.style.setProperty('--rw-model-h', `${modelH}px`);

      let hx, hy;
      if (this.mode === 'ring') {
        hx = 0.5 * this.W;
        hy = 34;
        this.unit = Math.max(this.isMobile ? 90 : 120, 0.3 * this.W);
      } else {
        const ax = this.isMobile ? 0.3 : 0.4;
        const sx = this.isMobile ? 0.32 : 0.125;
        hx = ax * this.W;
        hy = this.isMobile ? 22 : 36;
        this.unit = Math.max(this.isMobile ? 90 : 120, this.W * sx * 1.6);
      }

      this.stage.style.setProperty('--rw-hx', `${hx.toFixed(1)}px`);
      this.stage.style.setProperty('--rw-hy', `${hy}px`);
      this.style.setProperty('--rw-ax', `${((hx / Math.max(1, this.W)) * 100).toFixed(2)}%`);

      for (const b of this.bodies) {
        b.w = b.el.offsetWidth || modelH * 0.5625;
      }

      if (this.zoomed) this.updatePopupModelSize();
      this.renderAll();
    }

    setStill(val) {
      if (this.still === val) return;
      this.still = val;
      this.classList.toggle('rw--still', val);
    }

    put(s, x, bottom, scale, opacity, blur, z) {
      const halfW = (s.w * scale) / 2;
      if (x + halfW < -4 || x - halfW > this.W + 4) {
        opacity = 0;
      }

      const st = s.el.style;
      st.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      st.opacity = opacity.toFixed(3);
      st.zIndex = String(z);
      st.visibility = opacity < 0.01 ? 'hidden' : 'visible';
      st.pointerEvents = opacity < 0.5 ? 'none' : '';

      const bVal = blur <= 0.05 ? '' : `blur(${blur.toFixed(1)}px)`;
      if (s.lastBlur !== bVal) {
        st.filter = bVal;
        s.lastBlur = bVal;
      }
    }

    renderRing() {
      const W = this.W;
      const H = this.H;
      const cx = 0.5 * W;
      const R = (this.isMobile ? 0.72 : 0.62) * W;
      const P = (this.isMobile ? 1.9 : 1.65) * W;
      const floor = H - 34;
      const horizon = 0.36 * H;
      const step = (2 * Math.PI) / this.N;

      for (const b of this.bodies) {
        const phi = wrapPI((b.a - this.cur) * step);
        const z = R * (1 - Math.cos(phi));
        const persp = P / (P + z);
        const sl = Math.abs(phi) / step;
        const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const bottom = H - feet;
        const blur = this.blurOn
          ? sl <= 1
            ? 1.8 * sl
            : Math.min(1.8 + (sl - 1) * 2, 6.5)
          : 0;
        let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this.still && sl < 0.02) opacity = 0;
        const zIndex = Math.round(scale * 1000);
        this.put(b, x, bottom, scale, opacity, blur, zIndex);
      }
    }

    renderClassic() {
      const W = this.W;
      const mobile = this.isMobile;
      const ax = mobile ? 0.3 : 0.4;
      const ay = mobile ? 22 : 36;
      const sx = mobile ? 0.32 : 0.125;
      const sy = mobile ? 22 : 58;
      const sr = 0.76;
      const ex = mobile ? 0.55 : 0.38;
      const d = mobile ? 4 : 5;

      for (const b of this.bodies) {
        let k = b.x;
        let e = -1;

        if (b.trip) {
          const span = Math.abs(b.goal - b.from) || 1;
          const u = clamp(Math.abs(b.x - b.from) / span, 0, 1);
          if (b.goal > b.from) {
            if (u < 0.5) e = 2 * u * 1.4;
            else k = b.goal + 2 * (1 - u);
          } else {
            if (u < 0.5) k = b.from + 2 * u;
            else e = 2 * (1 - u) * 1.4;
          }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }

        if (e >= 0) {
          const x = W * (ax - ex * e);
          const bottom = ay - 22 * e;
          const scale = 1 + 0.14 * e;
          const opacity = Math.max(0, 1 - 1.05 * e);
          const blur = this.blurOn ? 4 * Math.min(e, 1) : 0;
          this.put(b, x, bottom, scale, opacity, blur, 1100);
        } else {
          const x = W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity =
            k <= d - 1
              ? 1 - 0.13 * k
              : Math.max(0, (1 - 0.13 * (d - 1)) * (d - k));
          if (this.still && Math.abs(k) < 0.02) opacity = 0;
          const blur = this.blurOn ? Math.min(0.9 * k, 3.2) : 0;
          const zIndex = 1000 - Math.round(10 * k);
          this.put(b, x, bottom, scale, opacity, blur, zIndex);
        }
      }
    }

    renderAll() {
      if (this.mode === 'ring') this.renderRing();
      else this.renderClassic();
    }

    kick() {
      if (!this.visible || document.hidden) return;
      if (this.rafId) return;
      this.lastFrameTime = 0;
      this.rafId = requestAnimationFrame((ts) => this.step(ts));
    }

    stopLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }

    step(ts) {
      this.rafId = 0;
      if (!this.visible || document.hidden) return;

      const dt = this.lastFrameTime
        ? Math.min(0.034, (ts - this.lastFrameTime) / 1000)
        : 1 / 60;
      this.lastFrameTime = ts;

      let settled = true;

      if (this.mode === 'ring') {
        if (this.reducedMotion) {
          this.cur = this.target;
          this.vel = 0;
        } else {
          const h = dt / 3;
          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
            this.vel += acc * h;
            this.cur += this.vel * h;
          }
          if (
            !this.dragging &&
            Math.abs(this.cur - this.target) <= 0.0005 &&
            Math.abs(this.vel) <= 0.0005
          ) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            settled = false;
          }
        }
      } else {
        const h = dt / 3;
        for (const b of this.bodies) {
          const newGoal = mod(b.a - this.target, this.N);
          if (!this.reducedMotion && Math.abs(newGoal - b.goal) > this.N / 2) {
            b.trip = true;
            b.from = b.x;
          }
          b.goal = newGoal;

          if (this.reducedMotion) {
            b.x = b.goal;
            b.g = b.goal;
            b.v = 0;
            b.trip = false;
            continue;
          }

          const tau = this.dragging
            ? 0.016
            : b.trip
            ? 0.1
            : 0.03 + this.lag * Math.min(b.goal, 4);
          b.g += (b.goal - b.g) * (1 - Math.exp(-dt / tau));

          for (let s = 0; s < 3; s++) {
            const acc = -this.K * (b.x - b.g) - this.C * b.v;
            b.v += acc * h;
            b.x += b.v * h;
          }

          if (b.trip && Math.abs(b.x - b.goal) < 0.02) b.trip = false;

          if (
            !this.dragging &&
            Math.abs(b.x - b.goal) <= 0.0006 &&
            Math.abs(b.v) <= 0.0006
          ) {
            b.x = b.goal;
            b.g = b.goal;
            b.v = 0;
            b.trip = false;
          } else {
            settled = false;
          }
        }
      }

      if (settled && !this.dragging) {
        this.setStill(true);
        this.renderAll();
      } else {
        this.setStill(false);
        this.renderAll();
        this.rafId = requestAnimationFrame((nextTs) => this.step(nextTs));
      }
    }

    getBodyRank(b) {
      if (this.mode === 'ring') {
        const raw = mod(b.a - Math.round(this.target), this.N);
        return raw > this.N / 2 ? raw - this.N : raw;
      }
      return mod(b.a - Math.round(this.target), this.N);
    }

    updateBodyAccessibility() {
      const limit = this.mode === 'ring' ? 2 : 3;
      for (const b of this.bodies) {
        const k = this.getBodyRank(b);
        const focusable = k !== 0 && Math.abs(k) <= limit;
        if (focusable) {
          b.el.removeAttribute('aria-hidden');
          if (b.hit) {
            b.hit.tabIndex = 0;
            b.hit.setAttribute('aria-hidden', 'false');
          }
        } else {
          b.el.setAttribute('aria-hidden', 'true');
          if (b.hit) {
            b.hit.tabIndex = -1;
            b.hit.setAttribute('aria-hidden', 'true');
          }
        }
      }
    }

    setIndex(i, silent = false) {
      const nextIdx = mod(i, this.n);
      const prevIdx = this.index;
      this.index = nextIdx;
      this.kick();
      this.updateBodyAccessibility();

      this.style.setProperty('--rw-progress', ((nextIdx + 1) / this.n).toFixed(3));
      if (this.counterEl) {
        this.counterEl.textContent = `${String(nextIdx + 1).padStart(2, '0')} / ${String(this.n).padStart(2, '0')}`;
      }

      if (silent) {
        this.ticks.forEach((t, j) => {
          t.setAttribute('aria-current', j === nextIdx ? 'true' : 'false');
          t.classList.toggle('is-past', j < nextIdx);
        });
        return;
      }

      if (this.zoomed) this.closePopup();
      if (this.isMobile) this.dockAllSheets();

      this.heroes.forEach((hero, j) => {
        const isOn = j === nextIdx;
        const was = j === prevIdx && prevIdx !== nextIdx;
        hero.classList.toggle('is-on', isOn);
        hero.classList.toggle('was', was);
        hero.setAttribute('aria-hidden', isOn ? 'false' : 'true');
        const zoomBtn = hero.querySelector('[data-rw-zoom]');
        if (zoomBtn) zoomBtn.tabIndex = isOn ? 0 : -1;
      });

      if (!this.reducedMotion) {
        this.stage.classList.remove('is-sweep');
        void this.stage.offsetWidth;
        this.stage.classList.add('is-sweep');
      }

      const activeHero = this.heroes[nextIdx];
      if (this.liveEl && activeHero) {
        this.liveEl.textContent = activeHero.dataset.label || '';
      }

      this.ticks.forEach((t, j) => {
        t.setAttribute('aria-current', j === nextIdx ? 'true' : 'false');
        t.classList.toggle('is-past', j < nextIdx);
      });

      this.panels.forEach((p, j) => {
        p.hidden = j !== nextIdx;
        p.classList.remove('is-in');
      });
      const activePanel = this.panels[nextIdx];
      if (activePanel) {
        void activePanel.offsetWidth;
        activePanel.classList.add('is-in');
        const tpl = activePanel.querySelector('template[data-rw-pieces-text]');
        if (this.piecesEl && tpl) {
          this.piecesEl.textContent = tpl.content.textContent.trim();
          this.piecesEl.classList.remove('is-swap');
          void this.piecesEl.offsetWidth;
          this.piecesEl.classList.add('is-swap');
        }
      }

      this.clearHot();
      this.restartAutoplayBar();
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(mod(Math.round(T), this.n));
      if (this.reducedMotion) {
        this.cur = T;
        this.bodies.forEach((b) => {
          b.goal = mod(b.a - T, this.N);
          b.x = b.goal;
          b.g = b.goal;
          b.v = 0;
          b.trip = false;
        });
        this.setStill(true);
        this.renderAll();
      }
    }

    next() {
      this.moveTo(Math.round(this.target) + 1);
    }

    prev() {
      this.moveTo(Math.round(this.target) - 1);
    }

    go(i) {
      const targetIdx = mod(i, this.n);
      let d = mod(targetIdx - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      if (d === 0) return;
      this.moveTo(Math.round(this.target) + d);
    }

    buildLookPanelHTML(look, lookIdx, editKey, isActive) {
      const itemMap = this.bag.catalog.itemMap;
      const esc = (s) =>
        String(s)
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      const sum = look.products.reduce((acc, pid) => {
        const it = itemMap.get(pid);
        return acc + (it ? it.price : 0);
      }, 0);
      const discounted = Math.round(sum * 0.9 * 100) / 100;

      const itemsHtml = look.products
        .map((pid, idx) => {
          const item = itemMap.get(pid);
          if (!item) return '';
          const cardNum = idx + 1;
          const pickerId = `Picker-kova-${editKey}-${lookIdx}-${cardNum}`;
          const radioName = `Opt-kova-${editKey}-${lookIdx}-${cardNum}`;
          const tagHtml = item.badge
            ? `<span class="rw__tag" aria-hidden="true"><span class="rw__tag-text">${esc(item.badge)}</span></span>`
            : '';
          const pillsHtml = item.variants
            .map(
              (v, vIdx) =>
                `<label class="rw__pill"><input type="radio" name="${radioName}" value="${esc(v.o[0])}" data-rw-option="0"${vIdx === 0 ? ' checked' : ''}><span class="rw__pill-label">${esc(v.o[0])}</span></label>`
            )
            .join('');
          const variantsJson = JSON.stringify(item.variants);

          return `
            <li class="rw__item" data-rw-card="${cardNum}" style="--i:${cardNum}" data-title="${esc(item.name)}" data-product-id="${esc(item.id)}">
              ${tagHtml}
              <a class="rw__media" href="#product-${esc(item.id)}" data-quick-view="${esc(item.id)}" tabindex="-1" aria-hidden="true">
                <img src="${esc(item.image)}" width="400" height="500" loading="lazy" decoding="async" alt="">
                <span class="rw__num">${cardNum}</span>
              </a>
              <div class="rw__info">
                <span class="rw__type">${esc(item.vendor)}</span>
                <a class="rw__name" href="#product-${esc(item.id)}" data-quick-view="${esc(item.id)}">${esc(item.name)}</a>
                <span class="rw__price"><span>${MONEY.format(item.price)}</span></span>
                ${item.modelFit ? `<span class="rw__fit-note">${esc(item.modelFit)}</span>` : ''}
              </div>
              <button type="button" class="rw__add" data-rw-add aria-expanded="false" aria-controls="${pickerId}" aria-label="Add to bag: ${esc(item.name)}" data-added-label="Added to bag: ${esc(item.name)}">
                <svg class="rw__add-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>
                <svg class="rw__add-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                <svg class="rw__add-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
              </button>
              <div class="rw__picker" id="${pickerId}" data-rw-picker hidden>
                <div class="rw__picker-head">
                  <img class="rw__picker-thumb" src="${esc(item.image)}" width="160" height="200" loading="lazy" decoding="async" alt="">
                  <div class="rw__picker-meta">
                    <span class="rw__picker-title">${esc(item.name)}</span>
                    <span class="rw__picker-price">${MONEY.format(item.price)}</span>
                  </div>
                  <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close size picker">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
                  </button>
                </div>
                <fieldset class="rw__opt">
                  <legend class="rw__opt-name">${esc(item.optionName)}</legend>
                  <div class="rw__pills">${pillsHtml}</div>
                </fieldset>
                <button type="button" class="rw__confirm" data-rw-confirm><span data-rw-confirm-label data-add="Add to bag">Add to bag</span><span class="rw__sr"> — ${esc(item.name)}</span></button>
                <script type="application/json" data-rw-variants>${variantsJson}</script>
              </div>
            </li>
          `;
        })
        .join('');

      return `
        <div class="rw__look-panel${isActive ? ' is-in' : ''}" data-rw-panel="${lookIdx}"${isActive ? '' : ' hidden'}>
          <div class="rw__mhead">
            <span class="rw__mhead-title">${esc(look.name)}</span>
            <span class="rw__label">3 pieces</span>
          </div>
          <ul class="rw__items" role="list">${itemsHtml}</ul>
          <div class="rw__bundle has-rule">
            <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>
            <div class="rw__bundle-row">
              <div class="rw__bundle-copy">
                <span class="rw__bundle-title">Complete the look</span>
                <span class="rw__bundle-note">Bundle all 3 and save 10%</span>
              </div>
              <div class="rw__bundle-price">
                <s>${MONEY.format(sum)}</s>
                <strong>${MONEY.format(discounted)}</strong>
              </div>
            </div>
            <button type="button" class="rw__cta" data-rw-all>
              <span class="rw__cta-add">Add full look to bag</span>
              <span class="rw__cta-m">Add full look — ${MONEY.format(discounted)}</span>
              <span class="rw__cta-done">Full look in your bag</span>
              <svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
              <svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
            </button>
          </div>
          <template data-rw-pieces-text>3 pieces</template>
        </div>
      `;
    }

    setEdit(edit, targetIdx = 0) {
      const safeEdit = edit === 'women' ? 'women' : 'men';
      const runways = this.bag && this.bag.catalog && this.bag.catalog.runways;
      const looks = runways && runways[safeEdit];
      if (!looks || looks.length !== this.n) return;

      if (this.edit === safeEdit) {
        if (typeof targetIdx === 'number' && targetIdx !== this.index) {
          this.go(targetIdx);
        }
        return;
      }

      this.edit = safeEdit;
      if (this.zoomed) this.closePopup();
      this.querySelectorAll('[data-rw-card].is-picking').forEach((c) => this.closePicker(c, false));
      if (this.openSheet && this.openSheet.card) this.closePicker(this.openSheet.card, false);

      // Update Men/Women edit switcher buttons
      if (this.editTabsEl) {
        this.editTabsEl.querySelectorAll('[data-rw-edit]').forEach((btn) => {
          const active = btn.dataset.rwEdit === safeEdit;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      const applySwap = () => {
        const safeTarget = mod(typeof targetIdx === 'number' ? targetIdx : 0, this.n);
        const itemMap = this.bag.catalog.itemMap;

        // 1. Swap all 12 actor ring bodies
        this.bodies.forEach((b) => {
          const look = looks[b.look];
          const img = b.el.querySelector('img[data-model-image]');
          if (img) {
            img.src = look.image;
            if (look.srcset) img.setAttribute('srcset', look.srcset);
            else img.removeAttribute('srcset');
            img.alt = look.name;
          }
          if (b.hit) {
            b.hit.setAttribute('aria-label', `Look ${look.index + 1}: ${look.name}`);
          }
        });

        // 2. Swap all 6 hero figures & anatomical pins
        this.heroes.forEach((hero, i) => {
          const look = looks[i];
          hero.dataset.name = look.name;
          hero.dataset.label = `Look ${i + 1}: ${look.name}`;
          hero.dataset.probe = look.image;
          const img = hero.querySelector('img[data-model-image]');
          if (img) {
            img.src = look.image;
            if (look.srcset) img.setAttribute('srcset', look.srcset);
            else img.removeAttribute('srcset');
            img.alt = look.name;
          }
          const zoomBtn = hero.querySelector('[data-rw-zoom]');
          if (zoomBtn) zoomBtn.setAttribute('aria-label', `View look: ${look.name}`);
          const pins = hero.querySelectorAll('[data-rw-pin]');
          pins.forEach((pin, pIdx) => {
            const pid = look.products[pIdx];
            const it = itemMap.get(pid);
            if (!it) return;
            pin.dataset.tip = it.name;
            pin.setAttribute('aria-label', `${pIdx + 1}: ${it.name}`);
          });
        });

        // 3. Swap 6 tick labels
        this.ticks.forEach((tick, i) => {
          const look = looks[i];
          tick.setAttribute('aria-label', `Look ${i + 1}: ${look.name}`);
          const nameEl = tick.querySelector('.rw__tick-name');
          if (nameEl) nameEl.innerHTML = `&nbsp;&nbsp;${look.name}`;
        });

        // 4. Rebuild 6 side panels & initialize variant pickers
        const panelInner = this.panelEl && this.panelEl.querySelector('.rw__panel-inner');
        if (panelInner) {
          panelInner.querySelectorAll('[data-rw-panel]').forEach((el) => el.remove());
          const html = looks
            .map((look, i) => this.buildLookPanelHTML(look, i, safeEdit, i === safeTarget))
            .join('');
          panelInner.insertAdjacentHTML('beforeend', html);
          this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
          this.initPickers();
        }

        // 5. Snap/glide index to safeTarget & refresh states
        this.index = safeTarget;
        this.target = safeTarget;
        this.cur = safeTarget;
        this.vel = 0;
        this.heroes.forEach((h, i) => {
          const on = i === safeTarget;
          h.classList.toggle('is-on', on);
          h.setAttribute('aria-hidden', on ? 'false' : 'true');
          const z = h.querySelector('[data-rw-zoom]');
          if (z) z.tabIndex = on ? 0 : -1;
        });
        this.ticks.forEach((t, i) => {
          t.setAttribute('aria-current', i === safeTarget ? 'true' : 'false');
        });
        this.style.setProperty('--rw-progress', String((safeTarget + 1) / this.n));
        if (this.liveEl) {
          const label = safeEdit === 'women' ? 'Women' : 'Men';
          this.liveEl.textContent = `${label} Runway — Look ${safeTarget + 1}: ${looks[safeTarget].name}`;
        }
        this.measure();
        this.kick();
        this.classList.remove('rw--switching');
      };

      if (this.reducedMotion) {
        applySwap();
      } else {
        this.classList.add('rw--switching');
        clearTimeout(this._editTimer);
        this._editTimer = setTimeout(applySwap, 160);
      }
    }

    play(on) {
      this.playing = Boolean(on) && !this.reducedMotion;
      this.classList.toggle('is-playing', this.playing);
      if (this.autoBtn) {
        this.autoBtn.setAttribute('aria-pressed', this.playing ? 'true' : 'false');
        this.autoBtn.setAttribute('aria-label', this.playing ? 'Pause autoplay' : 'Play autoplay');
      }
      clearTimeout(this.autoTimer);
      if (this.playing) this.restartAutoplayBar();
      else this.ticks.forEach((t) => t.classList.remove('is-run'));
    }

    restartAutoplayBar() {
      clearTimeout(this.autoTimer);
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (!this.playing) return;

      const curTick = this.ticks[this.index];
      if (curTick) {
        void curTick.offsetWidth;
        curTick.classList.add('is-run');
      }

      this.autoTimer = setTimeout(() => {
        if (
          this.playing &&
          this.visible &&
          !this.dragging &&
          !document.hidden &&
          !this.panelHover &&
          !this.zoomed &&
          !this.engaged
        ) {
          this.next();
        } else if (this.playing) {
          this.restartAutoplayBar();
        }
      }, this.speed);
    }

    engage() {
      this.engaged = true;
      if (this.playing) this.play(false);
    }

    bindPanelHover() {
      if (!this.panelEl) return;
      this.panelEl.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') this.panelHover = true;
      });
      this.panelEl.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
          this.panelHover = false;
          if (this.playing) this.restartAutoplayBar();
        }
      });

      this.panelEl.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('[data-rw-card]');
        if (card) this.hot(card.dataset.rwCard, false);
      });
      this.panelEl.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('[data-rw-card]');
        if (card && !card.contains(e.relatedTarget)) this.clearHot();
      });
    }

    bindStagePointer() {
      let down = false;
      let startX = 0;
      let startY = 0;
      let startTarget = 0;
      let pointerId = null;
      let samples = [];

      const endDrag = (e) => {
        if (!down) return;
        down = false;
        if (this.dragging) {
          this.dragging = false;
          this.classList.remove('is-dragging');
          try {
            this.stage.releasePointerCapture(pointerId);
          } catch {
            // ignore
          }
          const dx = e ? e.clientX - startX : 0;
          let vx = 0;
          if (samples.length >= 2) {
            const first = samples[0];
            const last = samples[samples.length - 1];
            const dt = last.time - first.time;
            if (dt > 0) vx = (last.x - first.x) / dt;
          }
          const sign = -1;
          const from = Math.round(startTarget);

          if (this.isMobile) {
            if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
              this.moveTo(from + sign * (dx > 0 ? 1 : -1));
            } else {
              this.moveTo(from);
            }
          } else {
            let i = Math.round(this.target + (sign * vx * 160) / Math.max(1, this.unit));
            if (i === from && Math.abs(vx) > 0.3) {
              i = from + sign * (vx > 0 ? 1 : -1);
            }
            i = clamp(i, from - 2, from + 2);
            this.moveTo(i);
          }

          this.suppressClickUntil = performance.now() + 60;
        }
      };

      this.stage.addEventListener('pointerdown', (e) => {
        if (this.zoomed) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        down = true;
        startX = e.clientX;
        startY = e.clientY;
        startTarget = this.target;
        pointerId = e.pointerId;
        samples = [{ x: e.clientX, time: performance.now() }];
      });

      this.stage.addEventListener('pointermove', (e) => {
        if (!down || e.pointerId !== pointerId) return;
        if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
          endDrag(e);
          return;
        }
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!this.dragging) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            down = false;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            this.dragging = true;
            this.classList.add('is-dragging');
            try {
              this.stage.setPointerCapture(pointerId);
            } catch {
              // ignore
            }
          } else {
            return;
          }
        }

        const now = performance.now();
        samples.push({ x: e.clientX, time: now });
        if (samples.length > 6) samples.shift();

        this.target = startTarget - dx / Math.max(1, this.unit);
        this.setStill(false);
        this.kick();
      });

      this.stage.addEventListener('pointerup', (e) => {
        if (e.pointerId === pointerId) endDrag(e);
      });
      this.stage.addEventListener('pointercancel', (e) => {
        if (e.pointerId === pointerId) endDrag(e);
      });

      this.addEventListener(
        'click',
        (e) => {
          if (performance.now() < this.suppressClickUntil) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );
    }

    bindWheelAndKeys() {
      this.stage.addEventListener(
        'wheel',
        (e) => {
          if (this.zoomed) return;
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          const now = performance.now();
          if (now < this.wheelLockUntil) return;
          this.wheelAcc += e.deltaX;
          if (Math.abs(this.wheelAcc) > 45) {
            if (this.wheelAcc > 0) this.next();
            else this.prev();
            this.wheelAcc = 0;
            this.wheelLockUntil = now + 520;
          }
        },
        { passive: false }
      );

      this.stage.addEventListener('keydown', (e) => {
        if (this.zoomed) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prev();
        }
      });

      this.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this.openSheet) {
            e.preventDefault();
            const card = this.openSheet.card;
            this.dockAllSheets();
            const addBtn = card && card.querySelector('[data-rw-add]');
            if (addBtn) addBtn.focus();
          } else if (this.zoomed) {
            e.preventDefault();
            this.closePopup(true);
          }
        }
      });
    }

    routeClick(e) {
      const target = e.target;

      if (
        this.panelEl &&
        this.panelEl.contains(target) &&
        target.closest('button, a, input, select, label')
      ) {
        this.engage();
      }

      const pickClose = target.closest('[data-rw-pick-close]');
      if (pickClose) {
        const card = this.openSheet ? this.openSheet.card : pickClose.closest('[data-rw-card]');
        this.closePicker(card, true);
        return;
      }

      if (target.closest('[data-rw-zoom-close]')) {
        this.closePopup();
        return;
      }

      if (this.zoomed && (target === this.lbEl || target === this.lbStage)) {
        this.closePopup();
        return;
      }

      if (target.closest('[data-rw-zoom]')) {
        this.openPopup();
        return;
      }

      if (target.closest('[data-rw-next]')) {
        this.next();
        return;
      }

      if (target.closest('[data-rw-prev]')) {
        this.prev();
        return;
      }

      const editBtn = target.closest('[data-rw-edit]');
      if (editBtn) {
        this.engage();
        this.setEdit(editBtn.dataset.rwEdit, 0);
        return;
      }

      const tickBtn = target.closest('[data-rw-tick]');
      if (tickBtn) {
        this.go(Number(tickBtn.dataset.rwTick));
        return;
      }

      if (target.closest('[data-rw-auto]')) {
        if (!this.playing) this.engaged = false;
        this.play(!this.playing);
        return;
      }

      const pinBtn = target.closest('[data-rw-pin]');
      if (pinBtn) {
        this.engage();
        this.hot(pinBtn.dataset.rwPin, true);
        return;
      }

      const goBtn = target.closest('[data-rw-go]');
      if (goBtn) {
        const modelEl = goBtn.closest('[data-rw-model]');
        const b = this.bodies.find((item) => item.el === modelEl);
        if (b) {
          const k = this.getBodyRank(b);
          if (k === 0) this.openPopup();
          else if (Math.abs(k) < this.n) this.moveTo(Math.round(this.target) + k);
        }
        return;
      }

      const confirmBtn = target.closest('[data-rw-confirm]');
      if (confirmBtn) {
        const picker = confirmBtn.closest('[data-rw-picker]');
        const card = this.getCardForPicker(picker);
        if (card) this.confirmSingleCard(card);
        return;
      }

      const addBtn = target.closest('[data-rw-add]');
      if (addBtn) {
        const card = addBtn.closest('[data-rw-card]');
        if (card && !card.classList.contains('is-added') && !card.classList.contains('is-loading')) {
          this.togglePicker(card);
        }
        return;
      }

      const allBtn = target.closest('[data-rw-all]');
      if (allBtn) {
        const panel = allBtn.closest('[data-rw-panel]');
        if (panel) this.addFullLook(panel, allBtn);
      }
    }

    bindClickAndChange() {
      this.addEventListener('click', (e) => this.routeClick(e));
      this.addEventListener('change', (e) => {
        if (this.panelEl && this.panelEl.contains(e.target)) this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) {
          const card = this.getCardForPicker(picker);
          if (card) this.syncPickerOptions(card, picker, true);
        }
      });
    }

    initCursor() {
      if (!this.cursorEl) return;
      if (!this.finePointer) {
        this.cursorEl.remove();
        this.cursorEl = null;
        return;
      }

      this.classList.add('rw--cursor');
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let active = false;
      this.cursorRaf = 0;

      const loop = () => {
        this.cursorRaf = 0;
        const factor = this.reducedMotion ? 1 : 0.18;
        cx += (tx - cx) * factor;
        cy += (ty - cy) * factor;
        this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        if (Math.hypot(tx - cx, ty - cy) >= 0.2) {
          this.cursorRaf = requestAnimationFrame(loop);
        } else {
          cx = tx;
          cy = ty;
          this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        }
      };

      this.stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || this.zoomed) return;
        const rect = this.stage.getBoundingClientRect();
        tx = e.clientX - rect.left;
        ty = e.clientY - rect.top;

        if (!active) {
          active = true;
          cx = tx;
          cy = ty;
          this.cursorEl.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
          this.cursorEl.classList.add('is-on');
        }

        const isZoom = !this.dragging && Boolean(e.target.closest('[data-rw-zoom]'));
        const isLink = !this.dragging && Boolean(e.target.closest('.rw__pin, .rw__hit'));

        this.cursorEl.classList.toggle('is-view', isZoom && !isLink);
        this.cursorEl.classList.toggle('is-link', isLink);

        if (!this.cursorRaf) this.cursorRaf = requestAnimationFrame(loop);
      });

      this.stage.addEventListener('pointerleave', () => {
        active = false;
        this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      });
    }

    stopCursorLoop() {
      if (this.cursorRaf) {
        cancelAnimationFrame(this.cursorRaf);
        this.cursorRaf = 0;
      }
    }

    updatePopupModelSize() {
      if (!this.lbStage) return;
      const model = this.lbStage.querySelector('.rw__lb-model');
      if (!model) return;
      const sRect = this.lbStage.getBoundingClientRect();
      const h = Math.max(160, Math.min(sRect.height, sRect.width / 0.5625));
      model.style.setProperty('--rw-model-h', `${Math.round(h)}px`);
      model.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.sizes = `${Math.round(h * 0.5625)}px`;
      });
    }

    openPopup() {
      if (this.zoomed || !this.lbEl || !this.lbStage) return;
      const hero = this.heroes[this.index];
      if (!hero) return;

      this.engage();
      this.clearHot();
      clearTimeout(this.lbClearTimer);
      this.classList.remove('rw--zoom-closing');

      const heroFigure = hero.querySelector('.rw__figure');
      const heroShadow = hero.querySelector('.rw__shadow');
      if (!heroFigure) return;

      const a = heroFigure.getBoundingClientRect();

      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      const foot = hero.style.getPropertyValue('--rw-foot');
      if (foot) wrap.style.setProperty('--rw-foot', foot);

      if (heroShadow) wrap.appendChild(heroShadow.cloneNode(true));
      const figClone = heroFigure.cloneNode(true);
      const zoomBtn = figClone.querySelector('[data-rw-zoom]');
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll('[data-rw-pin]').forEach((p) => {
        p.tabIndex = 0;
      });
      figClone.querySelectorAll('img[data-model-image]').forEach((img) => {
        img.loading = 'eager';
        img.classList.add('is-decoded');
      });
      wrap.appendChild(figClone);

      this.lbStage.innerHTML = '';
      this.lbStage.appendChild(wrap);
      this.updatePopupModelSize();

      const word = this.lbEl.dataset.word || 'Look';
      if (this.lbKicker) {
        this.lbKicker.textContent = `${word} ${String(this.index + 1).padStart(2, '0')}`;
      }
      if (this.lbName) {
        this.lbName.textContent = hero.dataset.name || '';
      }

      if (!this.reducedMotion && a.height > 0) {
        const b = figClone.getBoundingClientRect();
        if (b.height > 0) {
          const dx = a.left - b.left;
          const dy = a.bottom - b.bottom;
          const sc = a.height / b.height;
          wrap.style.transition = 'none';
          wrap.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
          void wrap.offsetWidth;
          wrap.style.transition = '';
          wrap.style.transform = '';
        }
      }

      this.zoomed = true;
      this.classList.add('rw--zoom');
      if (this.isMobile) document.documentElement.classList.add('kova-lb-locked');
      this.lbEl.setAttribute('aria-hidden', 'false');
      if (this.cursorEl) this.cursorEl.classList.remove('is-on', 'is-link', 'is-view');
      if (this.lbCloseBtn) this.lbCloseBtn.focus({ preventScroll: true });
    }

    closePopup(restoreKeyboardFocus = false) {
      if (!this.zoomed || !this.lbEl || !this.lbStage) return;
      const focusInside = this.lbEl.contains(document.activeElement);
      const wrap = this.lbStage.querySelector('.rw__lb-model');
      const hero = this.heroes[this.index];
      const heroFigure = hero && hero.querySelector('.rw__figure');
      const figClone = wrap && wrap.querySelector('.rw__figure');

      this.zoomed = false;
      this.clearHot();

      if (!this.reducedMotion && wrap && heroFigure && figClone) {
        const a = heroFigure.getBoundingClientRect();
        const b = figClone.getBoundingClientRect();
        if (a.height > 0 && b.height > 0) {
          const dx = a.left - b.left;
          const dy = a.bottom - b.bottom;
          const sc = a.height / b.height;
          this.classList.add('rw--zoom-closing');
          this.classList.remove('rw--zoom');
          void wrap.offsetWidth;
          wrap.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        } else {
          this.classList.remove('rw--zoom', 'rw--zoom-closing');
        }
      } else {
        this.classList.remove('rw--zoom', 'rw--zoom-closing');
      }

      this.lbEl.setAttribute('aria-hidden', 'true');

      clearTimeout(this.lbClearTimer);
      this.lbClearTimer = setTimeout(
        () => {
          if (!this.zoomed) {
            this.classList.remove('rw--zoom-closing');
            document.documentElement.classList.remove('kova-lb-locked');
            if (this.lbStage) this.lbStage.innerHTML = '';
          }
        },
        this.reducedMotion ? 0 : 480
      );

      if (restoreKeyboardFocus && focusInside && this.stage) {
        this.stage.focus({ preventScroll: true });
      }
    }

    clearHot() {
      this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
    }

    hot(n, scroll = false) {
      this.clearHot();
      const num = String(n);

      const pinScope = this.zoomed ? this.lbStage : this.heroes[this.index];
      const pin = pinScope && pinScope.querySelector(`[data-rw-pin="${num}"]`);
      if (pin) pin.classList.add('is-hot');

      const panel = this.panels[this.index];
      const card = panel && panel.querySelector(`[data-rw-card="${num}"]`);
      if (card) {
        card.classList.add('is-hot');
        if (scroll) this.revealCard(card);
      }
    }

    revealCard(card) {
      const list = card.closest('.rw__items');
      const behavior = this.reducedMotion ? 'auto' : 'smooth';
      if (list) {
        if (list.scrollWidth > list.clientWidth + 4) {
          const left =
            card.getBoundingClientRect().left -
            list.getBoundingClientRect().left +
            list.scrollLeft -
            20;
          list.scrollTo({ left: Math.max(0, left), behavior });
          return;
        }
        if (list.scrollHeight > list.clientHeight + 4) {
          const top = card.offsetTop - list.offsetTop - 12;
          list.scrollTo({ top: Math.max(0, top), behavior });
          return;
        }
      }
      const rect = card.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight - 140) {
        window.scrollBy({ top: rect.top - 0.3 * window.innerHeight, behavior });
      }
    }

    initPickers() {
      const itemMap = this.bag && this.bag.catalog && this.bag.catalog.itemMap;
      this.querySelectorAll('[data-rw-card]').forEach((card) => {
        const picker = card.querySelector('[data-rw-picker]');
        if (picker) this.syncPickerOptions(card, picker, false);
        // Enrich static cards with model fit context if not already present
        if (itemMap && card.dataset.productId) {
          const info = card.querySelector('.rw__info');
          const item = itemMap.get(card.dataset.productId);
          if (info && item && item.modelFit && !info.querySelector('.rw__fit-note')) {
            const note = document.createElement('span');
            note.className = 'rw__fit-note';
            note.textContent = item.modelFit;
            info.appendChild(note);
          }
        }
      });
    }

    getVariantsForPicker(picker) {
      if (picker._variants) return picker._variants;
      const script = picker.querySelector('script[data-rw-variants]');
      try {
        picker._variants = script ? JSON.parse(script.textContent) : [];
      } catch {
        picker._variants = [];
      }
      return picker._variants;
    }

    getPickerForCard(card) {
      if (this.openSheet && this.openSheet.card === card) return this.openSheet.picker;
      return card.querySelector('[data-rw-picker]');
    }

    getCardForPicker(picker) {
      if (!picker) return null;
      if (this.openSheet && this.openSheet.picker === picker) return this.openSheet.card;
      return picker.closest('[data-rw-card]');
    }

    syncPickerOptions(card, picker, touched) {
      const variants = this.getVariantsForPicker(picker);
      const checkedInputs = Array.from(picker.querySelectorAll('input[data-rw-option]:checked'));
      const selectedValues = [];
      checkedInputs.forEach((inp) => {
        selectedValues[Number(inp.dataset.rwOption || 0)] = inp.value;
      });

      picker.querySelectorAll('input[data-rw-option]').forEach((inp) => {
        const optIdx = Number(inp.dataset.rwOption || 0);
        const pill = inp.closest('.rw__pill');
        if (!pill) return;
        const ok = variants.some((v) => {
          if (!v.a) return false;
          if (v.o[optIdx] !== inp.value) return false;
          return selectedValues.every(
            (sv, k) => k === optIdx || sv === undefined || v.o[k] === sv
          );
        });
        pill.classList.toggle('is-unavailable', !ok);
      });

      const match = variants.find((v) => selectedValues.every((sv, k) => v.o[k] === sv));
      const confirmBtn = picker.querySelector('[data-rw-confirm]');
      const confirmLabel = picker.querySelector('[data-rw-confirm-label]');

      if (match && match.a) {
        card.dataset.selected = String(match.id);
        if (confirmBtn) confirmBtn.disabled = false;
        if (confirmLabel) confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
      } else {
        delete card.dataset.selected;
        if (confirmBtn) confirmBtn.disabled = true;
        if (confirmLabel) confirmLabel.textContent = this.msgSoldout;
      }

      if (touched) card.dataset.touched = '1';
    }

    ensureSheetHost() {
      if (this.sheetHost) return this.sheetHost;
      const host = document.createElement('div');
      host.className = 'rw-sheet-host';
      const scrim = document.createElement('button');
      scrim.type = 'button';
      scrim.className = 'rw__pick-scrim';
      scrim.setAttribute('data-rw-pick-close', '');
      scrim.tabIndex = -1;
      scrim.setAttribute('aria-hidden', 'true');
      host.appendChild(scrim);

      host.addEventListener('click', (e) => this.routeClick(e));
      host.addEventListener('change', (e) => {
        this.engage();
        const picker = e.target.closest('[data-rw-picker]');
        if (picker) {
          const card = this.getCardForPicker(picker);
          if (card) this.syncPickerOptions(card, picker, true);
        }
      });
      host.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.openSheet) {
          e.preventDefault();
          const card = this.openSheet.card;
          this.dockAllSheets();
          const addBtn = card && card.querySelector('[data-rw-add]');
          if (addBtn) addBtn.focus();
        }
      });

      document.body.appendChild(host);
      this.sheetHost = host;
      return host;
    }

    copyTokensToSheetHost(host) {
      const cs = getComputedStyle(this);
      for (const token of SHEET_TOKENS) {
        const val = cs.getPropertyValue(token).trim();
        if (val) host.style.setProperty(token, val);
      }
      host.style.fontFamily = cs.fontFamily;
      host.style.color = cs.color;
    }

    openPicker(card) {
      const picker = this.getPickerForCard(card);
      const addBtn = card.querySelector('[data-rw-add]');
      if (!picker || !addBtn) return;

      if (this.isMobile) {
        this.dockAllSheets();
        const host = this.ensureSheetHost();
        this.copyTokensToSheetHost(host);

        const placeholder = document.createComment('rw-picker-slot');
        card.insertBefore(placeholder, picker);
        picker.hidden = false;
        host.appendChild(picker);
        this.openSheet = { card, picker, placeholder };
        this.classList.add('rw--picking');
        requestAnimationFrame(() => host.classList.add('is-open'));
      } else {
        picker.hidden = false;
        this.revealCard(card);
      }

      card.classList.add('is-picking');
      addBtn.setAttribute('aria-expanded', 'true');

      const checked = picker.querySelector('input[type="radio"]:checked');
      if (checked) checked.focus({ preventScroll: true });
    }

    closePicker(card, returnFocus = false) {
      if (!card) return;
      const addBtn = card.querySelector('[data-rw-add]');

      if (this.openSheet && this.openSheet.card === card) {
        this.dockAllSheets();
      } else {
        const picker = card.querySelector('[data-rw-picker]');
        if (picker) picker.hidden = true;
      }

      card.classList.remove('is-picking');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
        if (returnFocus) addBtn.focus({ preventScroll: true });
      }
    }

    togglePicker(card) {
      if (card.classList.contains('is-picking')) this.closePicker(card, false);
      else this.openPicker(card);
    }

    dockAllSheets() {
      if (!this.openSheet) return;
      const { card, picker, placeholder } = this.openSheet;
      picker.hidden = true;
      if (placeholder && placeholder.parentNode) {
        placeholder.parentNode.insertBefore(picker, placeholder);
        placeholder.remove();
      } else if (card) {
        card.appendChild(picker);
      }
      card.classList.remove('is-picking');
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn && !card.classList.contains('is-added')) {
        addBtn.setAttribute('aria-expanded', 'false');
      }
      this.openSheet = null;
      this.classList.remove('rw--picking');
      if (this.sheetHost) this.sheetHost.classList.remove('is-open');
    }

    markCardAdded(card) {
      card.classList.remove('is-loading', 'is-picking');
      card.classList.add('is-added');
      this.closePicker(card, false);
      const addBtn = card.querySelector('[data-rw-add]');
      if (addBtn) {
        if (addBtn.dataset.addedLabel) {
          addBtn.setAttribute('aria-label', addBtn.dataset.addedLabel);
        }
        addBtn.removeAttribute('aria-expanded');
      }
      if (this.isMobile && !this.reducedMotion && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(12);
        } catch {
          // ignore
        }
      }
      const panel = card.closest('[data-rw-panel]');
      if (panel) this.checkPanelComplete(panel);
    }

    markProductAddedInActivePanel(productId) {
      const panel = this.panels[this.index];
      if (!panel) return;
      const card = panel.querySelector(`[data-product-id="${productId}"]`);
      if (card && !card.classList.contains('is-added')) {
        card.dataset.touched = '1';
        this.markCardAdded(card);
      }
    }

    syncWithBag() {
      if (!this.bag || !this.panels) return;
      const inBagProducts = new Set();
      for (const e of this.bag.entries) {
        const rec = this.bag.catalog.variantMap.get(e.id);
        if (rec && e.quantity > 0) inBagProducts.add(rec.item.id);
      }
      this.panels.forEach((panel) => {
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        cards.forEach((card) => {
          const pid = card.dataset.productId;
          const present = pid && inBagProducts.has(pid);
          if (!present && card.classList.contains('is-added')) {
            card.classList.remove('is-added', 'is-loading');
            delete card.dataset.touched;
            const addBtn = card.querySelector('[data-rw-add]');
            if (addBtn) {
              addBtn.setAttribute('aria-expanded', 'false');
              addBtn.setAttribute('aria-label', `Add to bag: ${card.dataset.title || ''}`);
            }
          }
        });
        if (cards.length > 0 && cards.every((c) => c.classList.contains('is-added'))) {
          panel.classList.add('is-complete');
        } else {
          panel.classList.remove('is-complete');
        }
      });
    }

    resetAddedStates() {
      this.dockAllSheets();
      this.panels.forEach((panel) => {
        panel.classList.remove('is-complete');
        const msg = panel.querySelector('[data-rw-msg]');
        if (msg) msg.textContent = '';
        panel.querySelectorAll('[data-rw-card]').forEach((card) => {
          card.classList.remove('is-added', 'is-loading', 'is-picking');
          delete card.dataset.touched;
          const picker = card.querySelector('[data-rw-picker]');
          if (picker) picker.hidden = true;
          const addBtn = card.querySelector('[data-rw-add]');
          if (addBtn) {
            addBtn.setAttribute('aria-expanded', 'false');
            addBtn.setAttribute('aria-label', `Add to bag: ${card.dataset.title || ''}`);
          }
        });
      });
    }

    checkPanelComplete(panel) {
      const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      if (cards.length < 2) return;
      if (cards.every((c) => c.classList.contains('is-added'))) {
        panel.classList.add('is-complete');
        const msg = panel.querySelector('[data-rw-msg]');
        if (msg) msg.textContent = '';
      }
    }

    async confirmSingleCard(card) {
      if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
      card.dataset.touched = '1';
      const variantId = Number(card.dataset.selected);
      const panel = card.closest('[data-rw-panel]');
      const msgEl = panel && panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      card.classList.add('is-loading');
      try {
        await new Promise((r) => setTimeout(r, this.reducedMotion ? 0 : 260));
        await this.bag.add([{ id: variantId, quantity: 1 }]);
        this.markCardAdded(card);
      } catch {
        card.classList.remove('is-loading');
        if (msgEl) msgEl.textContent = this.msgError;
      }
    }

    ensureBundleModal() {
      if (this._bundleBound) return document.getElementById('bundle-dialog');
      const dlg = document.getElementById('bundle-dialog');
      if (!dlg) return null;
      this._bundleBound = true;

      dlg.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeAnimatedDialog(dlg);
      });
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-dialog-close]')) {
          closeAnimatedDialog(dlg);
          return;
        }
        if (e.target === dlg) {
          const rect = dlg.getBoundingClientRect();
          const inside =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          if (!inside) closeAnimatedDialog(dlg);
        }
      });

      const confirmBtn = document.getElementById('bundle-dialog-confirm');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', async () => {
          const state = this._bundleState;
          if (!state || confirmBtn.disabled) return;
          const body = document.getElementById('bundle-dialog-body');
          const toAdd = [];
          const addedCards = [];

          state.cards.forEach((card, idx) => {
            if (card.classList.contains('is-added')) return;
            const checked = body && body.querySelector(`input[name="bundle-opt-${idx}"]:checked`);
            const vid = checked ? Number(checked.value) : Number(card.dataset.selected || 0);
            if (vid) {
              toAdd.push({ id: vid, quantity: 1 });
              addedCards.push(card);
            }
          });

          if (toAdd.length === 0) {
            closeAnimatedDialog(dlg);
            return;
          }

          confirmBtn.disabled = true;
          try {
            await this.bag.add(toAdd);
            addedCards.forEach((card) => {
              card.dataset.touched = '1';
              this.markCardAdded(card);
            });
            closeAnimatedDialog(dlg);
          } catch {
            this.bag.toast(this.msgError);
          } finally {
            confirmBtn.disabled = false;
          }
        });
      }

      return dlg;
    }

    async addFullLook(panel, ctaBtn) {
      if (panel.classList.contains('is-complete') || ctaBtn.classList.contains('is-loading')) {
        return;
      }
      this.engage();
      const msgEl = panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';

      const allCards = Array.from(panel.querySelectorAll('[data-rw-card]'));
      const remaining = allCards.filter((c) => !c.classList.contains('is-added'));
      if (remaining.length === 0) return;

      const dlg = this.ensureBundleModal();
      const body = document.getElementById('bundle-dialog-body');
      const titleEl = document.getElementById('bundle-dialog-title');
      const kickerEl = document.getElementById('bundle-dialog-kicker');
      const origEl = document.getElementById('bundle-dialog-orig');
      const totalEl = document.getElementById('bundle-dialog-total');
      const savingsEl = document.getElementById('bundle-dialog-savings');
      const ctaLabelEl = document.getElementById('bundle-dialog-cta-label');

      if (!dlg || !body) return;

      const hero = this.heroes[this.index];
      const lookName = (hero && hero.dataset.name) || 'Runway Look';
      const editLabel = this.edit === 'women' ? 'Women' : 'Men';
      const lookNum = String(this.index + 1).padStart(2, '0');
      if (kickerEl) kickerEl.textContent = `${editLabel} Look ${lookNum} · 10% Bundle`;
      if (titleEl) titleEl.textContent = lookName;

      const itemMap = this.bag.catalog.itemMap;
      let sum = 0;
      body.innerHTML = '';

      allCards.forEach((card, idx) => {
        const pid = card.dataset.productId;
        const item = itemMap.get(pid);
        if (!item) return;
        sum += item.price;

        const isAdded = card.classList.contains('is-added');
        const currentSelected = Number(card.dataset.selected || (item.variants[0] && item.variants[0].id));

        const row = document.createElement('div');
        row.className = 'bundle-row' + (isAdded ? ' is-added' : '');

        const pillsHtml = item.variants
          .map((v) => {
            const checked = v.id === currentSelected ? ' checked' : '';
            const disabled = !v.a || isAdded ? ' disabled' : '';
            return `<label class="rw__pill${v.a ? '' : ' is-unavailable'}"><input type="radio" name="bundle-opt-${idx}" value="${v.id}"${checked}${disabled}><span class="rw__pill-label">${v.o[0]}</span></label>`;
          })
          .join('');

        row.innerHTML = `
          <div class="bundle-row__top">
            <img class="bundle-row__thumb" src="${item.image}" width="72" height="90" alt="">
            <div class="bundle-row__meta">
              <span class="bundle-row__num">0${idx + 1} · ${item.vendor}</span>
              <strong class="bundle-row__name">${item.name}</strong>
              <span class="bundle-row__sub">${MONEY.format(item.price)}${item.modelFit ? ` · ${item.modelFit}` : ''}</span>
            </div>
            ${isAdded ? '<span class="bundle-row__badge">In bag</span>' : ''}
          </div>
          ${
            isAdded
              ? ''
              : `<fieldset class="rw__opt bundle-row__opt">
                  <legend class="rw__opt-name">${item.optionName}</legend>
                  <div class="rw__pills">${pillsHtml}</div>
                </fieldset>`
          }
        `;
        body.appendChild(row);
      });

      const discount = Math.round(sum * 0.1 * 100) / 100;
      const finalTotal = Math.round((sum - discount) * 100) / 100;
      if (origEl) origEl.textContent = MONEY.format(sum);
      if (totalEl) totalEl.textContent = MONEY.format(finalTotal);
      if (savingsEl) savingsEl.textContent = `Save ${MONEY.format(discount)} (10% full-look bundle)`;
      if (ctaLabelEl) {
        ctaLabelEl.textContent =
          remaining.length === allCards.length
            ? `Add full look to bag — ${MONEY.format(finalTotal)}`
            : `Add remaining ${remaining.length} piece${remaining.length > 1 ? 's' : ''} — ${MONEY.format(finalTotal)}`;
      }

      this._bundleState = { panel, cards: allCards };
      dlg.classList.remove('is-closing');
      delete dlg.dataset.closing;
      dlg.showModal();
      body.scrollTop = 0;
    }
  }

  /* ========================================================================
     7. Phase 3 Interactive Polish (Sliding Craft Hover, Marquee, FAQ, Bag CTA)
     ======================================================================== */

  function initPhase3Interactions(bag) {
    // 1. Aceternity-inspired Sliding Card Hover Plate on #craft-grid
    const craftGrid = document.getElementById('craft-grid');
    const craftBg = document.getElementById('craft-hover-bg');
    if (craftGrid && craftBg) {
      const movePlate = (card) => {
        craftBg.style.width = `${card.offsetWidth}px`;
        craftBg.style.height = `${card.offsetHeight}px`;
        craftBg.style.transform = `translate3d(${card.offsetLeft}px, ${card.offsetTop}px, 0)`;
        craftBg.style.opacity = '1';
      };

      craftGrid.querySelectorAll('.craft__card').forEach((card) => {
        card.addEventListener('pointerenter', () => movePlate(card));
        card.addEventListener('focus', () => movePlate(card));
      });

      craftGrid.addEventListener('pointerleave', () => {
        craftBg.style.opacity = '0';
      });
      craftGrid.addEventListener('focusout', (e) => {
        if (!craftGrid.contains(e.relatedTarget)) {
          craftBg.style.opacity = '0';
        }
      });
    }

    // 2. Duplicate Infinite Moving Reviews track cleanly for seamless -50% loop
    const reviewsTrack = document.getElementById('reviews-track');
    if (reviewsTrack) {
      const originals = Array.from(reviewsTrack.children);
      originals.forEach((node) => {
        const clone = node.cloneNode(true);
        clone.setAttribute('data-clone', 'true');
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('button, a').forEach((el) => {
          el.tabIndex = -1;
        });
        reviewsTrack.appendChild(clone);
      });
    }

    // 3. Asymmetric FAQ Accordion (allows opening one or several)
    const faqList = document.getElementById('faq-list');
    if (faqList) {
      faqList.addEventListener('click', (e) => {
        const trigger = e.target.closest('.faq__trigger');
        if (!trigger) return;
        const item = trigger.closest('.faq__item');
        if (!item) return;
        const nextOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
    }

    // 4. Closing Panel "Open Styling Bag" trigger
    document.querySelectorAll('[data-open-bag]').forEach((btn) => {
      btn.addEventListener('click', () => bag.openDrawer());
    });

    // 5. Light / Dark Mode Theme Toggle (persisted to localStorage)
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
      // Re-copy tokens if a mobile size sheet host is open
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
     8. Bootstrap
     ======================================================================== */

  DialogScrollLock.init();
  const bag = new StylingBag();
  window.KovaBag = bag;
  window.KovaShop = new ShopCatalog(bag);
  window.KovaCheckout = new CheckoutFlow(bag);
  window.KovaModals = new PortfolioModals(bag);
  initPhase3Interactions(bag);

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }
})();
