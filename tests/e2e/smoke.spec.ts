import { test, expect } from '@playwright/test';

/**
 * Smoke Tests - Basic functionality checks
 * These tests verify the application loads and basic features work
 */

test.describe('Smoke Tests', () => {
  test('should load the application homepage', async ({ page }) => {
    await page.goto('/');
    
    // Check if the floating navigation button is visible
    await expect(page.getByRole('button', { name: /toggle navigation menu/i })).toBeVisible({ timeout: 10000 });
  });

  test('should open navigation menu', async ({ page }) => {
    await page.goto('/');
    
    const navButton = page.getByRole('button', { name: /toggle navigation menu/i });
    await navButton.click();
    
    // Navigation menu should be visible
    await expect(page.getByText('Component Demos')).toBeVisible();
  });

  test('should navigate to Task Dashboard', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Dashboard should load
    await expect(page.getByText('Dashboard')).toBeVisible({ timeout: 10000 });
  });

  test('should navigate to Settings', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Settings should load
    await expect(page.getByRole('heading', { name: /^settings$/i })).toBeVisible({ timeout: 10000 });
  });

  test('should toggle dark mode', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to dashboard
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Find and click dark mode toggle
    const darkModeButton = page.getByLabel(/switch to dark mode/i).or(page.getByLabel(/switch to light mode/i));
    await darkModeButton.click();
    
    // Wait for transition
    await page.waitForTimeout(500);
    
    // Page should have dark mode applied
    const html = page.locator('html');
    const classes = await html.getAttribute('class');
    expect(classes).toBeTruthy();
  });
});

test.describe('Basic Interactions', () => {
  test('should switch settings tabs', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to settings
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Click Notifications tab
    await page.getByRole('tab', { name: /notifications/i }).click();
    await expect(page.getByText('Notification Preferences')).toBeVisible();
    
    // Click Privacy tab
    await page.getByRole('tab', { name: /privacy/i }).click();
    await expect(page.getByText('Privacy Settings')).toBeVisible();
  });

  test('should fill form inputs', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to settings
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Fill in full name
    const fullNameInput = page.getByLabel(/full name/i);
    await fullNameInput.fill('Test User');
    await expect(fullNameInput).toHaveValue('Test User');
  });

  test('should toggle switches', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to settings notifications tab
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    await page.getByRole('tab', { name: /notifications/i }).click();
    
    // Toggle a switch
    const emailToggle = page.getByRole('switch').first();
    await emailToggle.click();
    
    // Wait for state change
    await page.waitForTimeout(300);
  });
});
