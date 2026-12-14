/**
 * One-off: converts the design PNGs in design/originals/ to compressed webp in src/assets/photos/.
 * Re-run after replacing an original:  node build/optimize-images.mjs
 */
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const src = (f) => path.join(root, 'design/originals', f);
const out = (f) => path.join(root, 'src/assets/photos', f);

const map = {
  'banner.png': ['hero.webp', 2400],
  // browse the range
  '11.png': ['range-dining.webp'],
  '2.png': ['range-living.webp'],
  '10.png': ['range-bedroom.webp'],
  // products
  '9.png': ['product-syltherine.webp'],
  '1.png': ['product-leviosa.webp'],
  '3.png': ['product-lolito.webp'],
  '5.png': ['product-respira.webp'],
  '6.png': ['product-grifo.webp'],
  '4.png': ['product-muggo.webp'],
  '7.png': ['product-pingky.webp'],
  '8.png': ['product-potty.webp'],
  // rooms slider
  '12.png': ['room-inner-peace.webp'],
  '13.png': ['room-bright-dining.webp'],
  '19.png': ['room-soft-retreat.webp'],
  '17.png': ['room-family-table.webp'],
  // #FuniroFurniture gallery
  '15.png': ['gallery-desk.webp'],
  '14.png': ['gallery-armchair.webp'],
  '16.png': ['gallery-stools.webp'],
  '17.png#g': ['gallery-dining.webp'],
  '19.png#g': ['gallery-bedroom.webp'],
  '21.png': ['gallery-brick.webp'],
  '18.png': ['gallery-frame.webp'],
  '20.png': ['gallery-kitchen.webp'],
};

// page banners (Shop, Cart, ...): a wide, softly blurred crop
const banner = await sharp(src('15.png'))
  .resize({ width: 1440, height: 316, fit: 'cover', position: 'top' })
  .blur(6)
  .webp({ quality: 72 })
  .toFile(out('page-banner.webp'));
console.log(`15.png      → page-banner.webp           ${banner.width}×${banner.height} ${(banner.size / 1024).toFixed(0)} KB`);

for (const [key, [name, width]] of Object.entries(map)) {
  const file = key.split('#')[0];
  let img = sharp(src(file));
  if (width) img = img.resize({ width, withoutEnlargement: true });
  const info = await img.webp({ quality: 80 }).toFile(out(name));
  console.log(`${file.padEnd(11)} → ${name.padEnd(26)} ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
