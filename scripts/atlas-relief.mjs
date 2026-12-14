// Offline cartography pass. Re-run from the repo root after changing india.json.
// Mapzen Terrarium, z7. Sources and attribution in docs/ATLAS.md.
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const dir = '.qa/terrain';
await mkdir(dir, { recursive: true });
const geometry = JSON.parse(await readFile('public/atlas/india.json', 'utf8'));
const scale = 4,
  width = 650 * scale,
  height = 665 * scale;
const projectX = (x) => (((x - 60) / 18 + 68 + 180) / 360) * 32768;
const projectY = (y) =>
  (1 - Math.asinh(Math.tan(((37.1 - (y - 35) / 19.4) * Math.PI) / 180)) / Math.PI) * 16384;
const left = Math.floor(projectX(50) / 256),
  top = Math.floor(projectY(30) / 256);
const cols = Math.floor(projectX(600) / 256) - left + 1,
  rows = Math.floor(projectY(630) / 256) - top + 1;
const stride = cols * 256;
const dem = new Float32Array(stride * rows * 256);
async function tile(x, y) {
  const file = dir + '/' + x + '-' + y + '.png';
  try {
    return await readFile(file);
  } catch {
    /* first render */
  }
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(
        'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/7/' + x + '/' + y + '.png',
        { signal: AbortSignal.timeout(16000) },
      );
      if (response.ok) {
        const png = Buffer.from(await response.arrayBuffer());
        await writeFile(file, png);
        return png;
      }
    } catch {
      /* retry transient errors */
    }
  }
  throw Error('Missing terrain tile ' + file);
}
let next = 0;
await Promise.all(
  Array.from({ length: 7 }, async () => {
    while (next < cols * rows) {
      const idx = next++,
        col = idx % cols,
        row = Math.floor(idx / cols);
      const data = await sharp(await tile(left + col, top + row))
        .removeAlpha()
        .raw()
        .toBuffer();
      for (let y = 0; y < 256; y++)
        for (let x = 0; x < 256; x++) {
          const i = 3 * (y * 256 + x);
          dem[(row * 256 + y) * stride + col * 256 + x] =
            data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
        }
    }
  }),
);
console.log('Terrain tiles:', cols * rows);

// Each state gets a wash of pigment. Borders and text stay vector in the browser.
const washes = [
  ['#ddbd80', 'rajasthan gujarat ladakh'],
  ['#b4c89d', 'punjab bihar assam odisha karnataka kerala west-bengal'],
  ['#c3cc99', 'madhya-pradesh haryana jharkhand nagaland sikkim telangana'],
  ['#dfcd95', 'maharashtra uttar-pradesh tamil-nadu manipur meghalaya'],
  ['#96b698', 'chhattisgarh goa himachal-pradesh arunachal-pradesh uttarakhand tripura'],
];
const path = Object.entries(geometry)
  .map(([key, { d }]) => {
    const color = washes.find(([, states]) => states.split(' ').includes(key))?.[0] ?? '#d5bc8f';
    return (
      '<path d="' +
      d +
      '" fill="' +
      color +
      '" stroke="' +
      color +
      '" stroke-width=".55" stroke-linejoin="round" fill-rule="evenodd"/>'
    );
  })
  .join('');
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="' +
  width +
  '" height="' +
  height +
  '" viewBox="0 0 650 665">' +
  path +
  '</svg>';
const mask = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
const pixels = Buffer.alloc(mask.length);
const h = new Float32Array(width * height);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Resample Web Mercator at the centres of the atlas pixels.
for (let y = 0; y < height; y++) {
  const ty = projectY((y + 0.5) / scale) - top * 256 - 0.5;
  const iy = Math.floor(ty),
    fy = ty - iy;
  for (let x = 0; x < width; x++) {
    const tx = projectX((x + 0.5) / scale) - left * 256 - 0.5;
    const ix = Math.floor(tx),
      fx = tx - ix,
      k = iy * stride + ix;
    h[y * width + x] =
      Math.max(
        0,
        (dem[k] * (1 - fx) + dem[k + 1] * fx) * (1 - fy) +
          (dem[k + stride] * (1 - fx) + dem[k + stride + 1] * fx) * fy,
      ) || 0;
  }
}
// North-west key light, combining fine ridges with a wider terrain normal.
function light(i, step) {
  const dx = h[i + step] - h[i - step],
    dy = h[i + step * width] - h[i - step * width];
  const z = step * 105 + Math.min(h[i] * 0.048, 230) * step;
  return (0.56 * dx + 0.52 * dy + 0.63 * z) / Math.hypot(dx, dy, z) - 0.63;
}
const rock = [199, 163, 117],
  snow = [255, 249, 227];
const alpha = (i) => mask[4 * i + 3] / 255;
for (let i = 0; i < h.length; i++) {
  const a = alpha(i);
  if (!a) continue;
  const shade = light(i, 1) * 0.5 + light(i, 3) * 0.33 + light(i, 10) * 0.17;
  const warm = 0.58 * clamp((h[i] - 900) / 1850),
    ice = clamp((h[i] - 2800) / 2250);
  const bevel = alpha(i - width * 3 - 2) - alpha(i + width * 3 + 2);
  for (let c = 0; c < 3; c++) {
    const base = mask[i * 4 + c] * (1 - warm) + rock[c] * warm;
    pixels[i * 4 + c] = clamp(
      (base * (1 - ice) + snow[c] * ice) * (1 + 0.69 * shade) - bevel * 28,
      0,
      255,
    );
  }
  pixels[i * 4 + 3] = mask[i * 4 + 3];
}
// Sweep the silhouette downwards. The local tangent of each edge determines
// the brightness of its exposed wall. Thin islands get a shallower foundation.
for (let x = 0; x < width; x++) {
  let edge = 0,
    thickness = 0,
    sun = 0;
  for (let y = 0; y < height; y++) {
    const i = y * width + x;
    if (alpha(i) > 0.45) {
      if (alpha(i + width) > 0.45) continue;
      edge = y;
      thickness =
        (x > 490 * scale && y > 450 * scale) || (x < 170 * scale && y > 490 * scale) ? 9 : 39;
      let leftArea = 0,
        rightArea = 0;
      for (let j = -6; j <= 6; j++) {
        leftArea += alpha(i + j * width - 5);
        rightArea += alpha(i + j * width + 5);
      }
      sun = (rightArea - leftArea) / 13;
    } else if (thickness && y - edge <= thickness) {
      const depth = (y - edge) / thickness;
      const luma = 1 + 0.38 * sun - 0.35 * depth + (depth > 0.84 && depth < 0.92 ? 0.29 : 0);
      pixels[i * 4] = 155 * luma;
      pixels[i * 4 + 1] = 119 * luma;
      pixels[i * 4 + 2] = 75 * luma;
      pixels[i * 4 + 3] = 255;
    }
  }
}
// Bake the ocean shadows once. Shadows on the moving state remain live.
const raw = { width, height, channels: 4 };
const plate = sharp(pixels, { raw });
const shadows = Buffer.alloc(pixels.length);
for (const [x, y, blur, opacity] of [
  [6, 14, 11, 0.54],
  [2, 4, 2, 0.62],
]) {
  const softened = await plate
    .clone()
    .extractChannel('alpha')
    .blur(blur * scale)
    .raw()
    .toBuffer();
  const offset = (width * y + x) * scale;
  for (let i = offset; i < width * height; i++) {
    const a = softened[i - offset] * opacity;
    shadows[4 * i] = 7;
    shadows[4 * i + 1] = 29;
    shadows[4 * i + 2] = 20;
    shadows[4 * i + 3] += a * (1 - shadows[4 * i + 3] / 255);
  }
}
const output = await sharp(shadows, { raw })
  .composite([{ input: pixels, raw }])
  .webp({ quality: 92, alphaQuality: 95, effort: 6 })
  .toFile('public/atlas/relief.webp');
console.log(output);
