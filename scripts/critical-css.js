import fs from 'fs';
import path from 'path';
import Critters from 'critters';

const distPath = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distPath, 'index.html');

async function processCriticalCSS() {
    try {
        if (!fs.existsSync(indexPath)) {
            console.error('index.html not found in dist. Make sure to run vite build first.');
            process.exit(1);
        }

        const html = fs.readFileSync(indexPath, 'utf8');

        const critters = new Critters({
            path: distPath,
            publicPath: '/',
            logLevel: 'info',
            preload: 'media', // Use media="print" onload="this.media='all'" to prevent render blocking
            inlineFonts: true, // Inline critical fonts too
        });

        console.log('Extracting and inlining critical CSS...');
        let inlinedHtml = await critters.process(html);

        // --- Post-processing for performance & clean-up ---

        // 1. Fix: Deduplicate <style> tags (Critters sometimes duplicates them)
        const styles = new Set();
        inlinedHtml = inlinedHtml.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (match, content) => {
            const trimmed = content.trim();
            if (styles.has(trimmed)) {
                return ''; // Remove duplicate
            }
            styles.add(trimmed);
            return match;
        });

        // 2. Fix: Remove nested <noscript> tags or double <noscript> wrappers
        // This often happens when Critters moves stylesheets
        inlinedHtml = inlinedHtml.replace(/<noscript><noscript>([\s\S]*?)<\/noscript><\/noscript>/g, '<noscript>$1</noscript>');

        // 3. Fix: Critters bug with preload: 'media' keeping media as 'print'
        inlinedHtml = inlinedHtml.replace(/onload="this\.media='print'"/g, 'onload="this.media=\'all\'"');

        fs.writeFileSync(indexPath, inlinedHtml);
        console.log('Successfully inlined critical CSS!');
    } catch (err) {
        console.error('Error during critical CSS extraction:', err);
        process.exit(1);
    }
}

processCriticalCSS();
