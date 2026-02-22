import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Project root
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

// Patterns for images to optimize
const patterns = [
    path.join(publicDir, '**/*.{png,jpg,jpeg}').replace(/\\/g, '/')
];

async function optimizeImages() {
    console.log('🚀 Starting image optimization...');

    try {
        const files = await glob(patterns, {
            ignore: ['node_modules/**']
        });

        if (files.length === 0) {
            console.log('No images found to optimize.');
            return;
        }

        let savedBytes = 0;
        let convertedCount = 0;

        for (const file of files) {
            // Normalize to handle windows paths
            const normalizedFile = path.normalize(file);

            const ext = path.extname(normalizedFile);
            const outputFilename = normalizedFile.replace(new RegExp(`\\${ext}$`), '.webp');

            // Skip if output file already exists and is newer than source
            if (fs.existsSync(outputFilename)) {
                const sourceStat = fs.statSync(normalizedFile);
                const outStat = fs.statSync(outputFilename);
                if (outStat.mtimeMs > sourceStat.mtimeMs) {
                    console.log(`⏭️  Skipping (up to date): ${path.basename(normalizedFile)}`);
                    continue;
                }
            }

            console.log(`🔄 Optimizing: ${path.basename(normalizedFile)} -> ${path.basename(outputFilename)}`);

            const sourceStatBefore = fs.statSync(normalizedFile);

            try {
                await sharp(normalizedFile)
                    .webp({ quality: 80 }) // You can tune this
                    .toFile(outputFilename);

                const outStatAfter = fs.statSync(outputFilename);
                savedBytes += (sourceStatBefore.size - outStatAfter.size);
                convertedCount++;
            } catch (err) {
                console.error(`❌ Failed to convert ${normalizedFile}:`, err);
            }
        }

        const savedMb = (savedBytes / (1024 * 1024)).toFixed(2);
        console.log(`✅ Image optimization complete. Converted ${convertedCount} images.`);
        console.log(`💾 Saved approximately ${savedMb} MB.`);

    } catch (error) {
        console.error('❌ Error optimizing images:', error);
        process.exit(1);
    }
}

optimizeImages();
