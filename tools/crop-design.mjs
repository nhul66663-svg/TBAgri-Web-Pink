// Cắt ảnh tạm từ file thiết kế PDF (1 trang, 1 ảnh raster 2500×14883).
// Dùng: npm run crop -- "C:\path\to\TBAgri_website_landingpage_view_compressed.pdf"
// Toạ độ bên dưới tính theo ảnh thu nhỏ 1/2 (rộng 1250px) rồi nhân 2 khi cắt.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import sharp from 'sharp';

const pdfPath =
  process.argv[2] ||
  path.join(process.env.USERPROFILE || '', 'Downloads', 'TBAgri_website_landingpage_view_compressed.pdf');
const outDir = path.resolve('public/images');
const cacheDir = path.resolve('tools/.cache');
const cachePng = path.join(cacheDir, 'design.png');
const W = 2500;
const H = 14883;

async function loadDesign() {
  if (fs.existsSync(cachePng)) return sharp(cachePng, { limitInputPixels: false });
  const buf = fs.readFileSync(pdfPath);
  const str = buf.toString('latin1');
  // Ảnh RGB không nén mất dữ liệu: object "9 0 obj" (FlateDecode + TIFF predictor 2)
  const objAt = str.indexOf('\n9 0 obj') >= 0 ? str.indexOf('\n9 0 obj') : str.indexOf('9 0 obj');
  const dict = str.slice(objAt, str.indexOf('stream', objAt));
  const len = Number(dict.match(/\/Length\s+(\d+)/)[1]);
  let p = str.indexOf('stream', objAt) + 6;
  if (buf[p] === 13) p++;
  if (buf[p] === 10) p++;
  const raw = zlib.inflateSync(buf.subarray(p, p + len));
  const C = 3;
  for (let y = 0; y < H; y++) {
    const r = y * W * C;
    for (let i = r + C; i < r + W * C; i++) raw[i] = (raw[i] + raw[i - C]) & 255;
  }
  fs.mkdirSync(cacheDir, { recursive: true });
  await sharp(raw, { raw: { width: W, height: H, channels: C }, limitInputPixels: false })
    .png({ compressionLevel: 3 })
    .toFile(cachePng);
  return sharp(cachePng, { limitInputPixels: false });
}

// [tên file, x, y, w, h, độ rộng xuất (px), định dạng]
const crops = [
  ['logo', 160, 10, 116, 50, 360, 'png'],
  ['logo-white', 158, 7182, 140, 60, 360, 'png'],
  ['hero-art', 160, 190, 925, 375, 1850, 'webp'],
  ['audience-farmers', 242, 762, 241, 153, 720, 'webp'],
  ['audience-authorities', 504, 762, 240, 153, 720, 'webp'],
  ['audience-companies', 765, 762, 241, 153, 720, 'webp'],
  ['philosophy-training', 481, 1913, 247, 162, 740, 'webp'],
  ['philosophy-guidance', 749, 1913, 247, 162, 740, 'webp'],
  ['philosophy-followup', 1026, 1913, 224, 162, 680, 'webp'],
  ['products-banner', 0, 2335, 1250, 355, 2500, 'webp'],
  ['seeds-hands', 161, 2768, 450, 417, 900, 'webp'],
  ['seedling', 635, 3269, 449, 347, 900, 'webp'],
  ['mech-land-prep', 223, 3754, 248, 176, 740, 'webp'],
  ['mech-sowing', 499, 3754, 248, 176, 740, 'webp'],
  ['mech-crop-care', 778, 3754, 248, 176, 740, 'webp'],
  ['ph-1-harvest', 158, 4440, 162, 150, 360, 'webp'],
  ['ph-2-transport', 410, 4440, 140, 150, 360, 'webp'],
  ['ph-3-screening', 636, 4440, 146, 150, 360, 'webp'],
  ['ph-4-drying', 900, 4440, 134, 150, 360, 'webp'],
  ['ph-5-husking', 918, 4675, 132, 150, 360, 'webp'],
  ['ph-6-polishing', 680, 4665, 100, 160, 360, 'webp'],
  ['ph-7-packing', 436, 4665, 112, 160, 360, 'webp'],
  ['ph-8-distribution', 168, 4680, 135, 140, 360, 'webp'],
  ['drying', 341, 4951, 270, 195, 740, 'webp'],
  ['field-harvester', 622, 5140, 628, 286, 1256, 'webp'],
  ['farmer-digital', 758, 5652, 492, 594, 984, 'webp'],
  ['contact-field', 682, 6332, 568, 808, 1136, 'webp'],
  ['footer-sprig', 878, 7183, 200, 258, 400, 'png'],
];

const img = await loadDesign();
fs.mkdirSync(outDir, { recursive: true });
for (const [name, x, y, w, h, outW, fmt] of crops) {
  const pipeline = img
    .clone()
    .extract({ left: x * 2, top: y * 2, width: Math.min(w * 2, W - x * 2), height: h * 2 })
    .resize({ width: outW, withoutEnlargement: true });
  const file = path.join(outDir, `${name}.${fmt}`);
  await (fmt === 'png' ? pipeline.png({ palette: true }) : pipeline.webp({ quality: 80 })).toFile(file);
  console.log('✓', path.relative(process.cwd(), file));
}

// Favicon: bản logo vuông có nền trắng
await img
  .clone()
  .extract({ left: 160 * 2, top: 10 * 2, width: 116 * 2, height: 50 * 2 })
  .resize({ width: 220 })
  .extend({ top: 70, bottom: 70, left: 10, right: 10, background: '#ffffff' })
  .resize(64, 64, { fit: 'contain', background: '#ffffff' })
  .png()
  .toFile(path.resolve('public/favicon.png'));
console.log('✓ public/favicon.png');
