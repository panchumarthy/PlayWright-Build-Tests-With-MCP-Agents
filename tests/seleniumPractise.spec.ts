// spec: specs/seleniumPractise.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Selenium Practise App', () => {
  test('Full scenario coverage for Selenium Practise', async ({ page }) => {
    // 1. Open the browser and navigate to https://rahulshettyacademy.com/seleniumPractise/#/.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');
    await expect(page).toHaveURL(/#\/$/);

    // 1. Verify the search input is visible with placeholder "Search for Vegetables and Fruits".
    const searchInput = page.getByPlaceholder('Search for Vegetables and Fruits');
    await expect(searchInput).toBeVisible();

    // 1. Verify the header contains links for "Top Deals", "Flight Booking", and "Cart".
    await expect(page.getByRole('link', { name: 'Top Deals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Flight Booking' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();

    // 1. Verify the product grid contains items such as "Brocolli - 1 Kg", "Cauliflower - 1 Kg", and "Cucumber - 1 Kg".
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cauliflower - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Cucumber - 1 Kg' })).toBeVisible();

    // 2. Type "bro" into the search field.
    await searchInput.fill('bro');

    // 2. Verify the visible product list is filtered to show only "Brocolli - 1 Kg".
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await expect(page.locator('.products .product:visible')).toHaveCount(1);

    // 2. Clear the search field and verify the full product list returns.
    await searchInput.fill('');
    const visibleProductCount = await page.locator('.products .product:visible').count();
    expect(visibleProductCount).toBeGreaterThan(1);

    // 3. Enter a search term that does not match any products, such as "xyz".
    await searchInput.fill('xyz');

    // 3. Verify no products are displayed in the product grid.
    await expect(page.locator('.products .product:visible')).toHaveCount(0);

    // 3. Reset search before continuing.
    await searchInput.fill('');

    // 5. Verify quantity controls enforce minimum value.
    const firstProduct = page.locator('.products .product').first();
    const decrementButton = firstProduct.locator('a.decrement');
    const quantityInput = firstProduct.locator('input.quantity');
    const incrementButton = firstProduct.locator('a.increment');

    await expect(quantityInput).toHaveValue('1');
    await decrementButton.click();
    await expect(quantityInput).toHaveValue('1');

    await incrementButton.click();
    await expect(quantityInput).toHaveValue('2');

    await decrementButton.click();
    await expect(quantityInput).toHaveValue('1');

    // 4. From the home page, click the first product's "ADD TO CART" button.
    await firstProduct.locator('button:has-text("ADD TO CART")').click();

    // 4. Verify the cart count updates and the cart summary shows the correct item count and price.
    await expect(page.locator('.cart-count')).toHaveText('1');
    await expect(page.locator('.cart-info')).toContainText('Items:1');
    await expect(page.locator('.cart-info')).toContainText('Price:120');

    // 4. Click the cart icon to open the cart preview.
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('.cart-preview')).toBeVisible();

    // 4. Verify the cart preview displays the added product name, quantity, and checkout action.
    await expect(page.locator('.cart-preview')).toContainText('Brocolli - 1 Kg');
    await expect(page.locator('.cart-preview')).toContainText('1 No.');
    await expect(page.locator('.cart-preview')).toContainText('PROCEED TO CHECKOUT');

    // 7. Click the "Top Deals" link in the header and verify the offers page opens.
    const [offersPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.getByRole('link', { name: 'Top Deals' }).click(),
    ]);
    await expect(offersPage).toHaveURL(/#\/offers/);
    await expect(offersPage.getByText('Sorted by name')).toBeVisible();
    await offersPage.close();
  });
});
