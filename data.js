/**
 * Dor by Sanjana — Catalog, Categories, Swatches, Lookbook & Reviews
 * Sample launch prices in INR — update anytime in this file.
 */
window.DOR_CATEGORIES = [
  { id: 'all', label: 'All Creations', image: 'sacred-pink-lotus.jpg' },
  { id: 'festive', label: 'Festive & Puja', image: 'diwali-lotus-diyas.jpg' },
  { id: 'keychains', label: 'Keychains & Charms', image: 'mendak-frog-keychain.jpg' },
  { id: 'accessories', label: 'Lifestyle & Pouches', image: 'bow-phone-pouch.jpg' },
  { id: 'pets-custom', label: 'Pets & Plushies', image: 'granny-dog-collar.jpg' }
];

window.DOR_OCCASIONS = [
  { id: 'Festive', title: 'Puja & Festive Corners', subtitle: 'Lotus asans & thali covers', image: 'lotus-diya-glow.jpg' },
  { id: 'Gift Ready', title: 'Thoughtful Gifting', subtitle: 'Pocket keepsakes & florals', image: 'blush-lily-flower.jpg' },
  { id: 'Customisable', title: 'Custom Yarn Orders', subtitle: 'Made in your colours', image: 'custom-combo-set.jpg' },
  { id: 'pets-cat', title: 'Furry Besties & Plush', subtitle: 'Pet collars & buddies', image: 'granny-dog-collar.jpg', categoryTarget: 'pets-custom' }
];

window.DOR_PRODUCTS = [
  {
    id: 'bow-phone-pouch',
    name: 'Pearl-Handle Bow Phone Pouch',
    category: 'accessories',
    categoryLabel: 'Lifestyle & Pouches',
    price: 549,
    mrp: 699,
    occasion: 'Gift Ready',
    customisable: true,
    badge: 'Bestseller',
    swatches: ['#5A1424', '#EFE17A', '#CDA8A2'],
    image: 'bow-phone-pouch.jpg',
    description: 'Deep maroon hand-crocheted phone sleeve trimmed with buttery lemon scallops, a structured crochet bow, and a pearl wrist strap.'
  },
  {
    id: 'mendak-frog-keychain',
    name: 'Cute Lil Mendak Keychain',
    category: 'keychains',
    categoryLabel: 'Keychains & Charms',
    price: 249,
    mrp: 299,
    occasion: 'Gift Ready',
    customisable: true,
    badge: 'Fan Favourite',
    swatches: ['#2AB048', '#F8EFC2', '#E88D9A'],
    image: 'mendak-frog-keychain.jpg',
    description: 'Pocket-sized cheerful green frog amigurumi keychain with cream belly stitchwork and sturdy silver keyring.'
  },
  {
    id: 'diwali-lotus-diyas',
    name: 'Lotus Diya & Candle Asan',
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 399,
    mrp: 499,
    occasion: 'Festive',
    customisable: true,
    badge: 'Festive Pick',
    swatches: ['#E83862', '#F7A99A', '#EFA824'],
    image: 'diwali-lotus-diyas.jpg',
    description: 'Layered coral-pink and marigold crochet lotus holder crafted for diyas, tea-light candles, and cozy festive corners.'
  },
  {
    id: 'puja-thali-cover',
    name: 'Scalloped Puja Thali Cover',
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 699,
    mrp: 849,
    occasion: 'Festive',
    customisable: true,
    badge: 'Traditional',
    swatches: ['#E7E1D8', '#7D1118', '#CDA8A2'],
    image: 'puja-thali-cover.jpg',
    description: 'Cream and sindoor-maroon circular crochet thali cover with delicate picot-scalloped edging for auspicious occasions.'
  },
  {
    id: 'cowrie-mobile-lanyard',
    name: 'Cowrie & Ghungroo Mobile Lanyard',
    category: 'accessories',
    categoryLabel: 'Lifestyle & Pouches',
    price: 449,
    mrp: 549,
    occasion: 'Customisable',
    customisable: true,
    badge: 'Viral Reel',
    swatches: ['#4E1B24', '#F1EAE2', '#C9A24D'],
    image: 'cowrie-mobile-lanyard.jpg',
    description: 'Hands-free crossbody crochet mobile cord accented with natural cowrie shells and tiny brass bells.'
  },
  {
    id: 'evil-eye-turtle',
    name: 'Peace & Protection Evil-Eye Turtle',
    category: 'keychains',
    categoryLabel: 'Keychains & Charms',
    price: 329,
    mrp: 399,
    occasion: 'Gift Ready',
    customisable: false,
    badge: 'Good Vibes',
    swatches: ['#1F1AA8', '#E9ECF4', '#86B6EA'],
    image: 'evil-eye-turtle.jpg',
    description: 'Cobalt blue and ivory mini crochet turtle featuring an evil-eye shell motif for bags, car mirrors, or desks.'
  },
  {
    id: 'granny-dog-collar',
    name: 'Granny-Square Pet Collar',
    category: 'pets-custom',
    categoryLabel: 'Pets & Plushies',
    price: 499,
    mrp: 599,
    occasion: 'Customisable',
    customisable: true,
    badge: 'Custom Size',
    swatches: ['#F3EFEA', '#7E2B5E', '#E3B939'],
    image: 'granny-dog-collar.jpg',
    description: 'Soft, breathable floral granny-square crochet collar custom-fitted to your dog or cat with secure metal D-ring.'
  },
  {
    id: 'lalla-peacock-bed',
    name: "Lalla's Peacock Feather Bed",
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 749,
    mrp: 899,
    occasion: 'Festive',
    customisable: true,
    badge: 'Devotional',
    swatches: ['#E7DDD9', '#122E6E', '#219A92'],
    image: 'lalla-peacock-bed.jpg',
    description: 'Plush cream and royal-blue circular Laddu Gopal cushion framed by hand-crocheted mor-pankh peacock feathers.'
  },
  {
    id: 'sacred-pink-lotus',
    name: 'Sacred Pink Crochet Lotus',
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 479,
    mrp: 599,
    occasion: 'Festive',
    customisable: false,
    badge: 'Handmade',
    swatches: ['#F5A7B8', '#F9C9D2', '#EFC231'],
    image: 'sacred-pink-lotus.jpg',
    description: 'Multi-petal blush pink lotus with golden stamen centre — symbol of purity, peace, and prosperity for home altars.'
  },
  {
    id: 'blush-lily-flower',
    name: 'Blush-Tipped Crochet Lily',
    category: 'accessories',
    categoryLabel: 'Lifestyle & Pouches',
    price: 349,
    mrp: 429,
    occasion: 'Gift Ready',
    customisable: true,
    badge: 'Everlasting',
    swatches: ['#F2F2F4', '#E59AA8', '#E9DE82'],
    image: 'blush-lily-flower.jpg',
    description: 'Wire-sculpted crochet lily with delicate blush shading along each petal — a bloom that never wilts.'
  },
  {
    id: 'monkey-pig-duo',
    name: 'Bestie Plushie Keychain Duo',
    category: 'pets-custom',
    categoryLabel: 'Pets & Plushies',
    price: 599,
    mrp: 749,
    occasion: 'Gift Ready',
    customisable: true,
    badge: 'Gift Set',
    swatches: ['#5D1F28', '#F6BFAA', '#EDE4CE'],
    image: 'monkey-pig-duo.jpg',
    description: 'Matching handmade monkey and pastel piglet amigurumi buddies — boxed and ready for sibling or best-friend gifting.'
  },
  {
    id: 'white-mini-turtle',
    name: 'Snowy Pocket Turtle Plushie',
    category: 'pets-custom',
    categoryLabel: 'Pets & Plushies',
    price: 299,
    mrp: 369,
    occasion: 'Customisable',
    customisable: true,
    badge: 'Repeat Fav',
    swatches: ['#F6F5F4', '#162873', '#CDA8A2'],
    image: 'white-mini-turtle.jpg',
    description: 'Cloud-white pocket turtle with navy shell and glossy safety eyes, made to bring calm smiles to study desks.'
  },
  {
    id: 'lotus-coaster',
    name: 'Blossom Mug & Diya Coaster',
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 229,
    mrp: 279,
    occasion: 'Gift Ready',
    customisable: true,
    badge: 'Under ₹250',
    swatches: ['#F3B21A', '#E81F63', '#F5B8B4'],
    image: 'lotus-coaster.jpg',
    description: 'Bright sunflower-yellow and magenta scalloped flower coaster for chai mugs, tabletops, or small brass diyas.'
  },
  {
    id: 'custom-combo-set',
    name: 'Personalised Gift Hamper Set',
    category: 'pets-custom',
    categoryLabel: 'Pets & Plushies',
    price: 899,
    mrp: 1099,
    occasion: 'Customisable',
    customisable: true,
    badge: 'Made to Order',
    swatches: ['#CDA8A2', '#222F84', '#EEDB9E'],
    image: 'custom-combo-set.jpg',
    description: 'Curated custom set combining your choice of granny-square collar, bow charms, or evil-eye keychains in custom yarn hues.'
  },
  {
    id: 'glowing-diwali-lotus-pair',
    name: 'Festive Lotus Diya Holder Pair',
    category: 'festive',
    categoryLabel: 'Festive & Puja',
    price: 749,
    mrp: 899,
    occasion: 'Festive',
    customisable: true,
    badge: 'Value Pair',
    swatches: ['#F7A99A', '#E83862', '#EFA824'],
    image: 'lotus-diya-glow.jpg',
    description: 'Set of two blooming coral-and-blush crochet lotus diya asans sized for festive corners, entrance torans, and gifting.'
  },
  {
    id: 'blush-puja-lotus-bloom',
    name: 'Prosperity Pink Lotus Keepsake',
    category: 'accessories',
    categoryLabel: 'Lifestyle & Pouches',
    price: 429,
    mrp: 529,
    occasion: 'Gift Ready',
    customisable: false,
    badge: 'Handmade',
    swatches: ['#F4A5B5', '#F9CED7', '#EFC231'],
    image: 'lotus-bloom-closeup.jpg',
    description: 'Hand-sculpted 3D pink lotus bloom with golden centre — symbol of purity, warmth, and positivity for desks or gift boxes.'
  }
];

window.DOR_REELS_LOOKBOOK = [
  { productId: 'mendak-frog-keychain', title: 'Cute Lil Mendak Reel', image: 'mendak-frog-keychain.jpg' },
  { productId: 'diwali-lotus-diyas', title: 'Festive Lotus Asans', image: 'lotus-diya-glow.jpg' },
  { productId: 'cowrie-mobile-lanyard', title: 'Viral Cowrie Lanyard', image: 'cowrie-mobile-lanyard.jpg' },
  { productId: 'granny-dog-collar', title: 'Custom Pet Collar', image: 'granny-dog-collar.jpg' }
];

window.DOR_REVIEWS = [
  {
    quote: 'This was my 3rd purchase from Dor! Sanjana matched every detail of what I had imagined — the stitchwork feels so personal and neat.',
    author: 'Repeat Customer • Custom Plushie Order',
    stars: '★★★★★'
  },
  {
    quote: 'Ordered the lotus diya asans for Diwali and everyone asked where they were from. Packed so thoughtfully all the way from Silchar!',
    author: 'Ananya D. • Bengaluru',
    stars: '★★★★★'
  },
  {
    quote: 'Our dog looks adorable in the granny-square collar and the Mendak keychain never leaves my college tote. Totally worth it.',
    author: 'Rhea S. • Guwahati',
    stars: '★★★★★'
  }
];

