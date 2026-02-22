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
                // Generate standard webp
                await sharp(normalizedFile)
                    .webp({ quality: 80 })
                    .toFile(outputFilename);

                // Generate mobile-optimized variants for hero images
                if (outputFilename.includes(path.sep + 'hero' + path.sep) || outputFilename.includes('/hero/')) {
                    // 800w
                    const tabletOutputFilename = outputFilename.replace(/\.webp$/, '-800w.webp');
                    await sharp(normalizedFile)
                        .resize({ width: 800, withoutEnlargement: true })
                        .webp({ quality: 80 })
                        .toFile(tabletOutputFilename);

                    // 600w
                    const mobileOutputFilename = outputFilename.replace(/\.webp$/, '-600w.webp');
                    await sharp(normalizedFile)
                        .resize({ width: 600, withoutEnlargement: true })
                        .webp({ quality: 80 })
                        .toFile(mobileOutputFilename);
                }

                const outStatAfter = fs.statSync(outputFilename);
                savedBytes += (sourceStatBefore.size - outStatAfter.size);
                convertedCount++;
            } catch (err) {
                console.warn(`⚠️ Skipped ${path.basename(normalizedFile)}: Unsupported or corrupted image format.`);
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
