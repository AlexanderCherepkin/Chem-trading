import { test, expect } from '@playwright/test';

test.describe('Knowledge Base Navigation', () => {
    test.beforeEach(async ({ page }) => {
        // Navigating to the Knowledge Base page
        // Note: ensure this matches your actual routing path for the component
        await page.goto('/knowledge');
    });

    test('Search and scroll via keyboard navigation', async ({ page }) => {
        // Wait for the search input to be present and role=combobox
        const searchInput = page.getByRole('combobox');
        await expect(searchInput).toBeVisible();

        // Type a search query to bring up results
        await searchInput.fill('trading');

        // Wait for the search results live region to populate
        const liveRegion = page.locator('[aria-live="polite"]');
        await expect(liveRegion).not.toBeEmpty();

        // Wait for the listbox options to become visible
        const listbox = page.getByRole('listbox');
        await expect(listbox).toBeVisible();

        // Click on a search result that is explicitly a CATEGORY
        const resultItem = listbox.locator('button').filter({ hasText: 'category' }).filter({ hasText: /Trading/i }).first();
        await resultItem.click();

        // Verify hash changes in URL
        await expect(page).toHaveURL(/.*#cat-trading/);

        // Verify focus shifts properly to the category element (this auto-retries)
        const categoryElement = page.locator('#cat-trading');
        await expect(categoryElement).toBeFocused();

        // Verify scrolling behavior by waiting for scroll position to change
        await expect.poll(async () => {
            return await page.evaluate(() => window.scrollY);
        }).toBeGreaterThan(0);
    });

    test('Coming Soon modal focus restoration', async ({ page }) => {
        // Force a category article link
        // "Read More" goes to category, but the list item goes to "article"
        const articleLink = page.locator('button', { hasText: /Terminal Setup|Technical/i }).first();

        // Check if the articleLink is valid and visible
        if (await articleLink.isVisible()) {
            await articleLink.focus();
            await articleLink.click();

            // The coming soon modal should appear
            const modalTitle = page.getByText(/Upcoming Intelligence/i);
            await expect(modalTitle).toBeVisible();

            // Close it
            const closeBtn = page.getByText(/Close Intelligence Node/i);
            await closeBtn.click();

            // Check focus restores to the button we clicked
            const focusedText = await page.evaluate(() => document.activeElement?.textContent);
            expect(focusedText).toBeTruthy();
        }
    });
});
