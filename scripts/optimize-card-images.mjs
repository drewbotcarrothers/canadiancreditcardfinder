import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const CARDS_DIR = path.resolve('public/images/cards');
const MAX_DIMENSION = 520; // Crisp 2x retina for 250x200 card slots

const pngFiles = fs
    .readdirSync(CARDS_DIR)
    .filter((file) => file.toLowerCase().endsWith('.png'))
    .sort();

let totalPngBytes = 0;
let totalWebpBytes = 0;
let converted = 0;

for (const file of pngFiles) {
    const srcPath = path.join(CARDS_DIR, file);
    const outFile = file.replace(/\.png$/i, '.webp');
    const outPath = path.join(CARDS_DIR, outFile);

    const pngSize = fs.statSync(srcPath).size;
    totalPngBytes += pngSize;

    await sharp(srcPath)
        .resize({
            width: MAX_DIMENSION,
            height: MAX_DIMENSION,
            fit: 'inside',
            withoutEnlargement: true,
        })
        .webp({
            quality: 84,
            alphaQuality: 92,
            effort: 5,
        })
        .toFile(outPath);

    const webpSize = fs.statSync(outPath).size;
    totalWebpBytes += webpSize;
    converted += 1;
}

const savedPct = ((1 - totalWebpBytes / totalPngBytes) * 100).toFixed(1);
console.log(
    `Converted ${converted} card images to WebP: ${(totalPngBytes / 1024 / 1024).toFixed(2)} MB -> ${(totalWebpBytes / 1024 / 1024).toFixed(2)} MB (${savedPct}% reduction)`,
);
