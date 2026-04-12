import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const INPUT_DIR = path.join(ROOT, 'src/content/portfolio');
const OUTPUT_DIR = path.join(ROOT, 'src/content/portfolio/.thumbs');

const THUMB_WIDTH = Number(process.env.PORTFOLIO_THUMB_WIDTH ?? 480);
const THUMB_QUALITY = Number(process.env.PORTFOLIO_THUMB_QUALITY ?? 68);

const imageExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tiff', '.bmp', '.avif']);

async function ensureOutputDir() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
}

async function clearOutputDir() {
  const files = await fs.readdir(OUTPUT_DIR, { withFileTypes: true }).catch(() => []);
  await Promise.all(
    files
      .filter((entry) => entry.isFile() && entry.name.endsWith('.webp'))
      .map((entry) => fs.unlink(path.join(OUTPUT_DIR, entry.name)))
  );
}

async function generate() {
  await ensureOutputDir();
  await clearOutputDir();

  const entries = await fs.readdir(INPUT_DIR, { withFileTypes: true });
  const images = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => imageExt.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  let generated = 0;

  for (const name of images) {
    const inputPath = path.join(INPUT_DIR, name);
    const base = name.replace(/\.[^.]+$/, '');
    const outputPath = path.join(OUTPUT_DIR, `${base}.webp`);

    await sharp(inputPath)
      .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
      .webp({ quality: THUMB_QUALITY })
      .toFile(outputPath);

    generated += 1;
  }

  console.log(`Generated ${generated} portfolio thumbnails in ${path.relative(ROOT, OUTPUT_DIR)}`);
}

generate().catch((error) => {
  console.error('Thumbnail generation failed:', error);
  process.exit(1);
});
