// Generuje: portrety (240/480), ikony, OG image.
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';

const root = '/home/m/Work/wiktoria-strona';
const src = '/home/m/.hermes/cache/scratch/wiktoria/wiktoria-linkedin.jpg';
await mkdir(`${root}/public/images`, { recursive: true });

for (const size of [240, 480]) {
  await sharp(src)
    .resize(size, size, { kernel: 'lanczos3', fit: 'cover' })
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 86, progressive: true, mozjpeg: true })
    .toFile(`${root}/public/images/wiktoria-waszkiewicz-${size}.jpg`);
}

const mark = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#56715d"/>
  <text x="32" y="44" text-anchor="middle" font-family="C059, 'DejaVu Serif', Georgia, serif" font-style="italic" font-size="38" fill="#f7f3ec">W</text>
</svg>`;

await sharp(Buffer.from(mark(180))).png().toFile(`${root}/public/apple-touch-icon.png`);
await sharp(Buffer.from(mark(512))).png().toFile(`${root}/public/icon-512.png`);
// SVG favicon (wektor, bez zależności od fontów systemowych przy rasteryzacji)
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#56715d"/>
  <text x="32" y="44" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="#f7f3ec">W</text>
</svg>`;
await (await import('node:fs/promises')).writeFile(`${root}/public/favicon.svg`, favicon);

// OG image 1200x630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f3ec"/>
  <circle cx="1040" cy="120" r="330" fill="#e9efe6"/>
  <circle cx="120" cy="600" r="240" fill="#eee0cb" opacity=".7"/>
  <circle cx="1052" cy="330" r="170" fill="#c9d7c8" opacity=".55"/>
  <text x="88" y="120" font-family="'DejaVu Sans', sans-serif" font-size="22" font-weight="bold" letter-spacing="4" fill="#3d5646">PSYCHOLOG DZIECIĘCY · SŁUBICE</text>
  <text x="84" y="248" font-family="C059, 'DejaVu Serif', Georgia, serif" font-size="86" fill="#22302a">Psycholog dziecięcy</text>
  <text x="84" y="348" font-family="C059, 'DejaVu Serif', Georgia, serif" font-style="italic" font-size="86" fill="#3d5646">w Słubicach</text>
  <line x1="88" y1="410" x2="640" y2="410" stroke="#c9d7c8" stroke-width="2"/>
  <text x="88" y="470" font-family="'DejaVu Sans', sans-serif" font-size="30" fill="#3d4a43">mgr Wiktoria Waszkiewicz</text>
  <text x="88" y="522" font-family="'DejaVu Sans', sans-serif" font-size="24" fill="#5f6d64">Uniwersytet Wrocławski · Gabinet GABLENKA</text>
  <text x="88" y="580" font-family="'DejaVu Sans', sans-serif" font-size="24" fill="#3d5646" font-weight="bold">wiktoria.mahawir.pl</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(`${root}/public/og-image.png`);

console.log('done');
