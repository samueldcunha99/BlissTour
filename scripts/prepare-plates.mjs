// Optional prepress step. Supply licensed files matching the photo register as <slug>.jpg.
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const source = process.argv[2];
if (!source) throw new Error('Pass the directory of licensed source photographs');
const dest = 'public/images/plates';
await mkdir(dest, { recursive: true });
const register = JSON.parse(await readFile('public/images/plates.json', 'utf8'));
for (const [name, photo] of Object.entries(register)) {
  const filename = join(source, name + '.jpg');
  const { width, height } = await sharp(filename).metadata();
  if (width < 1920 || Math.abs(width / height - photo.width / photo.height) > 0.01)
    throw new Error('Verify source dimensions for ' + name);
  photo.widths = Array.from(new Set([960, 1920, Math.min(width, 2880)]));
  for (const w of photo.widths) {
    await sharp(filename)
      .autoOrient()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w === 960 ? 80 : 87, effort: 4 })
      .toFile(join(dest, name + '-' + w + '.webp'));
  }
  console.log(name, photo.widths);
}
await writeFile('public/images/plates.json', JSON.stringify(register, null, 2) + '\n');
