import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

async function verify() {
    console.log('Starting custom verification...');
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        console.log('Navigating to http://localhost:5173...');
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });

        const title = await page.title();
        console.log(`Page Title: ${title}`);

        // Check H1
        const h1 = await page.locator('h1').first();
        const h1Text = await h1.innerText();
        const h1Class = await h1.getAttribute('class');
        console.log(`H1 Text: ${h1Text}`);
        console.log(`H1 Class: ${h1Class}`);

        if (h1Class && h1Class.includes('neon-text-lg')) {
            console.log('SUCCESS: Neon text class found.');
        } else {
            console.error('FAILURE: Neon text class MISSING.');
        }

        // Check specific animation element
        const animation = await page.locator('.w-24.h-24.rounded-3xl.bg-\\[\\#0D1117\\]\\/25').first();
        const isVisible = await animation.isVisible();
        console.log(`Animation Element Visible: ${isVisible}`);

        // Screenshot
        const screenshotPath = path.resolve('verification-screenshot.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Screenshot saved to: ${screenshotPath}`);

    } catch (error) {
        console.error('Verification Failed:', error);
    } finally {
        await browser.close();
    }
}

verify();
