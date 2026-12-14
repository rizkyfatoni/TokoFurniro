import { categoryList, products, type Product } from './data';

/** Extra product-page content. Derived from the product so the catalogue in data.ts stays short —
 *  replace with real per-product data (or your store API) as needed. */
export type ProductDetails = {
  sku: string;
  rating: number;
  reviewCount: number;
  summary: string;
  description: string[];
  sizes: string[];
  colors: { name: string; value: string }[];
  tags: string[];
  specs: { label: string; value: string }[];
  /** gallery: the product photo first, then related shots */
  gallery: Product['image'][];
};

const copy: Record<Product['category'], { summary: string; description: string[]; material: string }> = {
  dining: {
    summary:
      'Made for long dinners and slow mornings, it pairs a solid frame with a finish that wipes clean in seconds and still looks warm under evening light.',
    description: [
      'Every piece in our dining range starts with sustainably sourced wood, dried slowly so it stays true for years. Joints are glued and pinned by hand, then sanded through three grits for a finish that feels as good as it looks.',
      'The proportions work with most tables and chairs in the collection, so you can mix finishes and still get a set that belongs together. Felt pads under every foot keep floors quiet and scratch-free.',
    ],
    material: 'Solid oak, matte lacquer',
  },
  living: {
    summary:
      'Deep seats, supportive cushions and a frame built to last — the kind of piece the whole family ends up fighting over on movie night.',
    description: [
      'The frame is kiln-dried hardwood with corner blocks at every joint, and the cushions combine high-resilience foam with a feather wrap, so they stay plump without feeling stiff.',
      'Covers are woven from a hard-wearing blend that resists pilling and fading. Most are removable and machine-washable, which makes life with kids and pets a lot easier.',
    ],
    material: 'Hardwood frame, linen-blend upholstery',
  },
  bedroom: {
    summary:
      'Calm lines and soft textures turn the bedroom into a place to slow down. Easy to assemble, built to stay squeak-free.',
    description: [
      'We design our bedroom pieces around rest: rounded edges, quiet hardware and finishes that feel natural to the touch. Slats and drawers run on solid supports, so nothing rattles when you move.',
      'Neutral tones work with any bedding and layer well with the rest of the collection. Everything ships flat-packed with clear instructions and all the tools you need.',
    ],
    material: 'Ash veneer, cotton upholstery',
  },
  lighting: {
    summary:
      'Warm, glare-free light that makes any corner feel inviting. The shade diffuses the bulb evenly and the base is weighted to stay put.',
    description: [
      'Each lamp is wired and tested by hand. The fabric shade softens the light into an even glow, while the metal frame is powder-coated for a finish that resists fingerprints and scratches.',
      'Works with any E27 LED bulb up to 12 W. Pair it with a dimmable bulb for a light that adapts from bright reading light to soft evening mood.',
    ],
    material: 'Powder-coated steel, linen shade',
  },
  decor: {
    summary:
      'Small details make a house a home. This piece adds texture and character to shelves, tables and walls without taking over the room.',
    description: [
      'Our decor is made in small batches by independent makers, so every item has its own subtle variations in glaze, grain and colour.',
      'Designed to complement the rest of the collection, it layers easily with plants, books and textiles. Wipe clean with a soft, dry cloth.',
    ],
    material: 'Ceramic and natural wood',
  },
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function categoryLabel(p: Product) {
  return categoryList.find((c) => c.id === p.category)?.label ?? p.category;
}

export function productDetails(p: Product): ProductDetails {
  const index = products.indexOf(p) + 1;
  const h = hash(p.id);
  const c = copy[p.category];
  const sameCategory = products.filter((x) => x.category === p.category && x.image !== p.image);
  const others = products.filter((x) => x.image !== p.image && !sameCategory.includes(x));
  const gallery = [p.image, ...new Set([...sameCategory, ...others].map((x) => x.image))].slice(0, 4);

  return {
    sku: `FN${String(index).padStart(3, '0')}`,
    rating: 4 + (h % 3) * 0.25 + 0.25 * ((h >>> 3) % 2),
    reviewCount: 3 + (h % 9),
    summary: c.summary,
    description: c.description,
    sizes: ['L', 'XL', 'XS'],
    colors: [
      { name: 'Lavender', value: '#816dfa' },
      { name: 'Black', value: '#000000' },
      { name: 'Gold', value: '#b88e2f' },
    ],
    tags: [categoryLabel(p), 'Furniture', 'Home', 'Shop'],
    specs: [
      { label: 'Category', value: categoryLabel(p) },
      { label: 'Material', value: c.material },
      { label: 'Dimensions', value: `${80 + (h % 120)} × ${45 + (h % 50)} × ${40 + (h % 60)} cm` },
      { label: 'Weight', value: `${4 + (h % 40)} kg` },
      { label: 'Assembly', value: h % 2 ? 'Required, tools included' : 'Arrives fully assembled' },
      { label: 'Warranty', value: '2 years' },
    ],
    gallery,
  };
}

export function relatedProducts(p: Product, count = 4) {
  const same = products.filter((x) => x.id !== p.id && x.category === p.category);
  const rest = products.filter((x) => x.id !== p.id && x.category !== p.category);
  return [...same, ...rest].slice(0, count);
}

export const sampleReviews = [
  {
    name: 'Hannah W.',
    rating: 5,
    date: 'March 4, 2026',
    text: 'Even better in person. The colour is exactly as pictured and it was easy to put together.',
  },
  {
    name: 'Marco D.',
    rating: 5,
    date: 'February 18, 2026',
    text: 'Solid build and really comfortable. Delivery was on time and the packaging was excellent.',
  },
  {
    name: 'Aisha K.',
    rating: 4,
    date: 'January 27, 2026',
    text: 'Lovely quality for the price. Took off one star because assembly took longer than expected.',
  },
  {
    name: 'Tom R.',
    rating: 5,
    date: 'January 9, 2026',
    text: 'Second piece we have bought from Furniro and both have held up beautifully.',
  },
  {
    name: 'Lena S.',
    rating: 4,
    date: 'December 15, 2025',
    text: 'Looks great in our living room. The fabric feels durable and is easy to clean.',
  },
];

/** Side-by-side specs for the comparison page, grouped like the design. */
export type SpecGroup = { title: string; rows: { label: string; value: string }[] };

const groupLabels = {
  General: [
    'Sales Package',
    'Model Number',
    'Secondary Material',
    'Configuration',
    'Upholstery Material',
    'Upholstery Color',
  ],
  Product: ['Filling Material', 'Finish Type', 'Adjustable Headrest', 'Maximum Load Capacity', 'Origin of Manufacture'],
  Dimensions: ['Width', 'Height', 'Depth', 'Weight', 'Seat Height', 'Leg Height'],
  Warranty: [
    'Warranty Summary',
    'Warranty Service Type',
    'Covered in Warranty',
    'Not Covered in Warranty',
    'Domestic Warranty',
  ],
} as const;

export const compareGroups = Object.entries(groupLabels).map(([title, labels]) => ({ title, labels: [...labels] }));

export function compareSpecs(p: Product): Record<string, string> {
  const h = hash(p.id);
  const pick = <T>(list: readonly T[], salt = 0) => list[(h >>> salt) % list.length];
  const seats = p.category === 'living' || p.category === 'dining';
  const cm = (base: number, spread: number, salt: number) =>
    `${(base + ((h >>> salt) % spread) + ((h >>> (salt + 2)) % 100) / 100).toFixed(2)} cm`;
  const na = '—';
  return {
    'Sales Package': pick([`1 ${p.description.toLowerCase()}`, `1 ${p.name}, assembly kit`, `1 ${p.name}, care guide`]),
    'Model Number': `FN${p.id
      .replace(/[^a-z]/g, '')
      .slice(0, 5)
      .toUpperCase()}${100 + (h % 900)}`,
    'Secondary Material': pick(['Solid Wood', 'Engineered Wood', 'Powder-coated Steel', 'Rattan'], 1),
    Configuration: seats ? pick(['L-shaped', 'Straight', 'Modular'], 2) : 'Standalone',
    'Upholstery Material':
      seats || p.category === 'bedroom' ? pick(['Fabric + Cotton', 'Linen Blend', 'Velvet'], 3) : na,
    'Upholstery Color': pick(['Bright Grey & Lion', 'Natural Oat', 'Charcoal', 'Sand Beige'], 4),
    'Filling Material': seats || p.category === 'bedroom' ? pick(['Foam', 'Foam + Feather', 'Pocket Springs'], 5) : na,
    'Finish Type': pick(['Matte', 'Satin', 'Natural Oil'], 6),
    'Adjustable Headrest': seats ? pick(['No', 'Yes'], 7) : na,
    'Maximum Load Capacity': seats || p.category === 'bedroom' ? `${200 + (h % 15) * 10} KG` : na,
    'Origin of Manufacture': pick(['Indonesia', 'India', 'Vietnam', 'Portugal'], 8),
    Width: cm(seats ? 180 : 40, seats ? 100 : 60, 9),
    Height: cm(seats ? 70 : 30, 40, 10),
    Depth: cm(seats ? 80 : 25, 90, 11),
    Weight: `${5 + (h % 60)} KG`,
    'Seat Height': seats ? cm(40, 8, 12) : na,
    'Leg Height': seats || p.category === 'bedroom' ? cm(4, 12, 13) : na,
    'Warranty Summary': `${1 + (h % 3)} Year Manufacturing Warranty`,
    'Warranty Service Type': 'For warranty claims or any product related issues, email support@furniro.com',
    'Covered in Warranty': 'Warranty against manufacturing defects',
    'Not Covered in Warranty':
      'The warranty does not cover damages due to usage of the product beyond its intended use and wear & tear in the natural course of product usage.',
    'Domestic Warranty': pick(['1 Year', '2 Years', '6 Months'], 14),
  };
}
