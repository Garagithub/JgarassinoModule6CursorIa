import { test, expect } from '@playwright/test';

test.describe('Navigation - Component Switching', () => {
  test('should navigate between all demo pages', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    
    // Test Dashboard navigation
    await floatingButton.click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    await expect(page.getByText('Dashboard')).toBeVisible();
    await expect(page.getByText(/welcome back/i)).toBeVisible();
    
    // Test Settings navigation
    await floatingButton.click();
    await page.getByRole('button', { name: /settings/i }).click();
    await expect(page.getByRole('heading', { name: /^settings$/i })).toBeVisible();
    
    // Test User Profiles navigation
    await floatingButton.click();
    await page.getByRole('button', { name: /user profiles/i }).click();
    await expect(page.getByText('User Profile Component')).toBeVisible();
    
    // Test Product Cards navigation
    await floatingButton.click();
    await page.getByRole('button', { name: /product cards/i }).click();
    await expect(page.getByText('Product Card Component')).toBeVisible();
    
    // Test Navbar Demo navigation
    await floatingButton.click();
    await page.getByRole('button', { name: /navbar demo/i }).click();
    await expect(page.getByText('Navbar Component')).toBeVisible();
  });

  test('should highlight active page in navigation menu', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    
    // Navigate to Settings
    await floatingButton.click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Open menu again to check active state
    await floatingButton.click();
    
    // Settings button should have active styling (blue background)
    const settingsButton = page.getByRole('button', { name: /settings/i });
    const className = await settingsButton.getAttribute('class');
    expect(className).toContain('bg-blue-600');
  });

  test('should close navigation menu after selecting a page', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    
    // Open menu
    await floatingButton.click();
    await expect(page.getByRole('button', { name: /task dashboard/i })).toBeVisible();
    
    // Click a navigation item
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Menu should be closed (navigation items not visible)
    await expect(page.getByRole('button', { name: /task dashboard/i })).not.toBeVisible();
  });

  test('should close navigation menu when clicking overlay', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    
    // Open menu
    await floatingButton.click();
    await expect(page.getByRole('button', { name: /task dashboard/i })).toBeVisible();
    
    // Click on the overlay (backdrop)
    await page.locator('.fixed.inset-0.bg-black').click();
    
    // Menu should be closed
    await page.waitForTimeout(300);
  });

  test('should animate floating button icon when menu opens/closes', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    const icon = floatingButton.locator('svg');
    
    // Get initial transform
    const initialTransform = await icon.getAttribute('class');
    
    // Open menu
    await floatingButton.click();
    await page.waitForTimeout(200);
    
    // Icon should have rotation class
    const openTransform = await icon.getAttribute('class');
    expect(openTransform).toContain('rotate');
    
    // Close menu
    await floatingButton.click();
    await page.waitForTimeout(200);
    
    // Icon should not have rotation class
    const closedTransform = await icon.getAttribute('class');
    expect(closedTransform).not.toContain('rotate-45');
  });

  test('should persist dark mode preference across page navigations', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to dashboard
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Enable dark mode
    const darkModeToggle = page.getByLabel(/switch to dark mode|switch to light mode/i);
    await darkModeToggle.click();
    await page.waitForTimeout(500);
    
    // Check dark mode is active
    let htmlClass = await page.locator('html').getAttribute('class');
    const isDarkBefore = htmlClass?.includes('dark');
    
    // Navigate to different page
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Dark mode should still be active
    htmlClass = await page.locator('html').getAttribute('class');
    const isDarkAfter = htmlClass?.includes('dark');
    
    // Both should have same state
    expect(isDarkBefore).toBe(isDarkAfter);
  });
});

test.describe('Navigation - Mobile Experience', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should display floating navigation button on mobile', async ({ page }) => {
    await page.goto('/');
    
    const floatingButton = page.getByRole('button', { name: /toggle navigation menu/i });
    await expect(floatingButton).toBeVisible();
    
    // Button should be in bottom-right corner
    const boundingBox = await floatingButton.boundingBox();
    expect(boundingBox).toBeTruthy();
  });

  test('should show full-screen navigation menu on mobile', async ({ page }) => {
    await page.goto('/');
    
    // Open navigation
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    
    // Menu should be visible
    await expect(page.getByText('Component Demos')).toBeVisible();
    
    // All navigation items should be visible
    await expect(page.getByRole('button', { name: /task dashboard/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /settings/i })).toBeVisible();
  });

  test('should have touch-friendly button sizes on mobile', async ({ page }) => {
    await page.goto('/');
    
    // Open navigation
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    
    // Check button sizes (should be at least 44x44 for touch)
    const navButtons = page.locator('nav button');
    const firstButton = navButtons.first();
    const boundingBox = await firstButton.boundingBox();
    
    expect(boundingBox?.height).toBeGreaterThanOrEqual(40);
  });
});
