import type { StaticImageData } from 'next/image';

import hero from '@/assets/photos/hero.webp';
import rangeDining from '@/assets/photos/range-dining.webp';
import rangeLiving from '@/assets/photos/range-living.webp';
import rangeBedroom from '@/assets/photos/range-bedroom.webp';
import syltherine from '@/assets/photos/product-syltherine.webp';
import leviosa from '@/assets/photos/product-leviosa.webp';
import lolito from '@/assets/photos/product-lolito.webp';
import respira from '@/assets/photos/product-respira.webp';
import grifo from '@/assets/photos/product-grifo.webp';
import muggo from '@/assets/photos/product-muggo.webp';
import pingky from '@/assets/photos/product-pingky.webp';
import potty from '@/assets/photos/product-potty.webp';
import roomInnerPeace from '@/assets/photos/room-inner-peace.webp';
import roomBrightDining from '@/assets/photos/room-bright-dining.webp';
import roomSoftRetreat from '@/assets/photos/room-soft-retreat.webp';
import roomFamilyTable from '@/assets/photos/room-family-table.webp';
import pageBanner from '@/assets/photos/page-banner.webp';
import galleryDesk from '@/assets/photos/gallery-desk.webp';
import galleryArmchair from '@/assets/photos/gallery-armchair.webp';
import galleryStools from '@/assets/photos/gallery-stools.webp';
import galleryDining from '@/assets/photos/gallery-dining.webp';
import galleryBedroom from '@/assets/photos/gallery-bedroom.webp';
import galleryBrick from '@/assets/photos/gallery-brick.webp';
import galleryFrame from '@/assets/photos/gallery-frame.webp';
import galleryKitchen from '@/assets/photos/gallery-kitchen.webp';

export const site = {
  name: 'Furniro',
  title: 'Furniro – Modern Furniture Store',
  description: 'Discover modern furniture for every room. Shop chairs, sofas, lamps and décor from Furniro.',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/#rooms' },
  { label: 'Contact', href: '/contact' },
];

export const heroImage = hero;
export const pageBannerImage = pageBanner;

export const categories = [
  { label: 'Dining', href: '/shop?category=dining', image: rangeDining },
  { label: 'Living', href: '/shop?category=living', image: rangeLiving },
  { label: 'Bedroom', href: '/shop?category=bedroom', image: rangeBedroom },
];

export const categoryList = [
  { id: 'dining', label: 'Dining' },
  { id: 'living', label: 'Living' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'decor', label: 'Decor' },
] as const;

export type CategoryId = (typeof categoryList)[number]['id'];

export type Product = {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  badge?: { label: string; tone: 'danger' | 'info' };
  image: StaticImageData;
};

const sale = (pct: number) => ({ label: `-${pct}%`, tone: 'danger' as const });
const fresh = { label: 'New', tone: 'info' as const };

/** The whole catalogue. The home page shows the first `productsPerPage`; the Shop page lists them all. */
export const products: Product[] = [
  {
    id: 'syltherine',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    category: 'dining',
    price: 2_500_000,
    oldPrice: 3_500_000,
    badge: sale(30),
    image: syltherine,
  },
  {
    id: 'leviosa',
    name: 'Leviosa',
    description: 'Stylish cafe chair',
    category: 'dining',
    price: 2_500_000,
    image: leviosa,
  },
  {
    id: 'lolito',
    name: 'Lolito',
    description: 'Luxury big sofa',
    category: 'living',
    price: 7_000_000,
    oldPrice: 14_000_000,
    badge: sale(50),
    image: lolito,
  },
  {
    id: 'respira',
    name: 'Respira',
    description: 'Outdoor bar table and stool',
    category: 'living',
    price: 500_000,
    badge: fresh,
    image: respira,
  },
  { id: 'grifo', name: 'Grifo', description: 'Night lamp', category: 'lighting', price: 1_500_000, image: grifo },
  {
    id: 'muggo',
    name: 'Muggo',
    description: 'Small mug',
    category: 'living',
    price: 150_000,
    badge: fresh,
    image: muggo,
  },
  {
    id: 'pingky',
    name: 'Pingky',
    description: 'Cute bed set',
    category: 'bedroom',
    price: 7_000_000,
    oldPrice: 14_000_000,
    badge: sale(50),
    image: pingky,
  },
  {
    id: 'potty',
    name: 'Potty',
    description: 'Minimalist flower pot',
    category: 'living',
    price: 500_000,
    badge: fresh,
    image: potty,
  },
  {
    id: 'nordic',
    name: 'Nordic',
    description: 'Dining table set',
    category: 'dining',
    price: 4_200_000,
    oldPrice: 5_250_000,
    badge: sale(20),
    image: rangeDining,
  },
  {
    id: 'hygge',
    name: 'Hygge',
    description: 'Linen two-seat sofa',
    category: 'living',
    price: 5_800_000,
    image: rangeLiving,
  },
  {
    id: 'bohem',
    name: 'Bohem',
    description: 'Rattan bedroom set',
    category: 'bedroom',
    price: 3_100_000,
    badge: fresh,
    image: rangeBedroom,
  },
  {
    id: 'tavola',
    name: 'Tavola',
    description: 'Family dining table',
    category: 'dining',
    price: 6_400_000,
    image: roomFamilyTable,
  },
  {
    id: 'aurum',
    name: 'Aurum',
    description: 'Velvet wingback armchair',
    category: 'living',
    price: 3_900_000,
    oldPrice: 4_900_000,
    badge: sale(20),
    image: galleryArmchair,
  },
  {
    id: 'duetto',
    name: 'Duetto',
    description: 'Birch stacking stools',
    category: 'dining',
    price: 850_000,
    image: galleryStools,
  },
  {
    id: 'serena',
    name: 'Serena',
    description: 'Upholstered queen bed',
    category: 'bedroom',
    price: 9_500_000,
    badge: fresh,
    image: galleryBedroom,
  },
  {
    id: 'cornice',
    name: 'Cornice',
    description: 'Oak picture frame',
    category: 'decor',
    price: 250_000,
    oldPrice: 350_000,
    badge: sale(30),
    image: galleryFrame,
  },
  {
    id: 'ferro',
    name: 'Ferro',
    description: 'Kitchen wall rail',
    category: 'decor',
    price: 320_000,
    image: galleryKitchen,
  },
  {
    id: 'scrittoio',
    name: 'Scrittoio',
    description: 'Compact writing desk',
    category: 'living',
    price: 2_750_000,
    badge: fresh,
    image: galleryDesk,
  },
  {
    id: 'lumen',
    name: 'Lumen',
    description: 'Linen pendant lamp',
    category: 'lighting',
    price: 1_200_000,
    image: galleryDining,
  },
  {
    id: 'rustico',
    name: 'Rustico',
    description: 'Solid acacia table',
    category: 'dining',
    price: 5_200_000,
    image: galleryBrick,
  },
  {
    id: 'nuvola',
    name: 'Nuvola',
    description: 'Kids room daybed',
    category: 'bedroom',
    price: 2_900_000,
    oldPrice: 3_600_000,
    badge: sale(20),
    image: roomInnerPeace,
  },
  {
    id: 'sereno',
    name: 'Sereno',
    description: 'Tufted bed bench',
    category: 'bedroom',
    price: 1_850_000,
    image: roomSoftRetreat,
  },
  {
    id: 'chiaro',
    name: 'Chiaro',
    description: 'Three-drawer dresser',
    category: 'bedroom',
    price: 2_200_000,
    badge: fresh,
    image: roomBrightDining,
  },
  {
    id: 'syltherine-duo',
    name: 'Syltherine Duo',
    description: 'Cafe chair, set of two',
    category: 'dining',
    price: 4_600_000,
    image: syltherine,
  },
  {
    id: 'leviosa-arm',
    name: 'Leviosa Arm',
    description: 'Shell armchair',
    category: 'living',
    price: 2_900_000,
    oldPrice: 3_400_000,
    badge: sale(15),
    image: leviosa,
  },
  {
    id: 'lolito-mini',
    name: 'Lolito Mini',
    description: 'Tufted loveseat',
    category: 'living',
    price: 4_800_000,
    image: lolito,
  },
  {
    id: 'respira-lounge',
    name: 'Respira Lounge',
    description: 'Corner sofa set',
    category: 'living',
    price: 8_900_000,
    badge: fresh,
    image: respira,
  },
  {
    id: 'grifo-floor',
    name: 'Grifo Floor',
    description: 'Arc floor lamp',
    category: 'lighting',
    price: 1_950_000,
    image: grifo,
  },
  {
    id: 'muggo-sectional',
    name: 'Muggo Sectional',
    description: 'L-shaped sofa',
    category: 'living',
    price: 6_300_000,
    oldPrice: 7_400_000,
    badge: sale(15),
    image: muggo,
  },
  {
    id: 'pingky-glass',
    name: 'Pingky Glass',
    description: 'Glass coffee table',
    category: 'living',
    price: 1_650_000,
    image: pingky,
  },
  {
    id: 'potty-leather',
    name: 'Potty Leather',
    description: 'Cognac leather sofa',
    category: 'living',
    price: 10_500_000,
    badge: fresh,
    image: potty,
  },
  {
    id: 'aurum-lamp',
    name: 'Aurum Glow',
    description: 'Brass table lamp',
    category: 'lighting',
    price: 780_000,
    image: galleryDining,
  },
];

/** How many products the home page shows. */
export const productsPerPage = 8;

export const rooms = [
  { room: 'Bed Room', title: 'Inner Peace', href: '/shop', image: roomInnerPeace },
  { room: 'Dining', title: 'Bright Mornings', href: '/shop', image: roomBrightDining },
  { room: 'Bed Room', title: 'Soft Retreat', href: '/shop', image: roomSoftRetreat },
  { room: 'Dining', title: 'Family Table', href: '/shop', image: roomFamilyTable },
];

/**
 * #FuniroFurniture collage. `box` is the tile's position in the 1440px design (x, y, width, height in px,
 * relative to the collage), used from xl up; smaller screens get a simple masonry.
 */
export const gallery = [
  { image: roomBrightDining, alt: 'Shelves styled with plants and books', box: [-196, 59, 274, 382] },
  { image: galleryArmchair, alt: 'Vintage mustard armchair', box: [-196, 458, 381, 323] },
  { image: galleryDesk, alt: 'Work desk with a laptop and a vintage radio', box: [94, 130, 451, 312] },
  { image: galleryStools, alt: 'Two wooden stools with a vase and a camera', box: [201, 458, 344, 242] },
  { image: galleryDining, alt: 'Dining room under a pendant lamp', box: [561, 215, 295, 392] },
  { image: galleryBedroom, alt: 'Bedroom with a tufted bench', box: [872, 158, 290, 348] },
  { image: galleryFrame, alt: 'Frame and a dried palm leaf in a vase', box: [872, 522, 178, 242] },
  { image: galleryKitchen, alt: 'Kitchen wall rail with utensils', box: [1066, 522, 258, 196] },
  { image: galleryBrick, alt: 'Sunny dining table by a brick wall', box: [1177, 73, 425, 433] },
];

export const footer = {
  address: ['400 University Drive Suite 200 Coral Gables,', 'FL 33134 USA'],
  columns: [
    {
      title: 'Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Shop', href: '/shop' },
        { label: 'About', href: '/#rooms' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Payment Options', href: '#' },
        { label: 'Returns', href: '#' },
        { label: 'Privacy Policies', href: '#' },
      ],
    },
  ],
};

export const features = [
  { icon: 'trophy', title: 'High Quality', text: 'crafted from top materials' },
  { icon: 'warranty', title: 'Warranty Protection', text: 'Over 2 years' },
  { icon: 'shipping', title: 'Free Shipping', text: 'Order over 150 $' },
  { icon: 'support', title: '24 / 7 Support', text: 'Dedicated support' },
] as const;

export const contact: {
  icon: 'address' | 'phone' | 'hours';
  title: string;
  lines: string[];
  href?: (line: string) => string;
}[] = [
  { icon: 'address', title: 'Address', lines: ['236 5th SE Avenue, New York NY10000, United States'] },
  {
    icon: 'phone',
    title: 'Phone',
    lines: ['Mobile: +(84) 546-6789', 'Hotline: +(84) 456-6789'],
    href: (line) => `tel:${line.replace(/[^\d+]/g, '')}`,
  },
  { icon: 'hours', title: 'Working Time', lines: ['Monday-Friday: 9:00 - 22:00', 'Saturday-Sunday: 9:00 - 21:00'] },
];
