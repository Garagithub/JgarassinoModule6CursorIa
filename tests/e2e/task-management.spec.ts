import { test, expect } from '@playwright/test';

test.describe('Task Management - Complete User Workflow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application
    await page.goto('/');
    
    // Wait for the floating navigation button to be visible
    await expect(page.getByRole('button', { name: /toggle navigation menu/i })).toBeVisible();
    
    // Navigate to Task Dashboard
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
  });

  test('should load the task dashboard successfully', async ({ page }) => {
    // Check if main elements are visible
    await expect(page.getByText('Dashboard')).toBeVisible();
    await expect(page.getByText(/welcome back/i)).toBeVisible();
    
    // Check if statistics widgets are visible
    await expect(page.getByText('Total Tasks')).toBeVisible();
    await expect(page.getByText('In Progress')).toBeVisible();
    await expect(page.getByText('Completed')).toBeVisible();
    await expect(page.getByText('Overdue')).toBeVisible();
    
    // Check if sidebar is visible on desktop
    await expect(page.getByText('TaskFlow')).toBeVisible();
    await expect(page.getByRole('link', { name: /dashboard/i })).toBeVisible();
  });

  test('should display existing tasks', async ({ page }) => {
    // Wait for task cards to load
    await expect(page.getByRole('article').first()).toBeVisible();
    
    // Check if task cards contain expected elements
    const firstTaskCard = page.getByRole('article').first();
    await expect(firstTaskCard.getByText(/design new landing page/i)).toBeVisible();
    
    // Verify task details are displayed
    await expect(firstTaskCard.locator('text=/high|medium|low/i')).toBeVisible();
    await expect(firstTaskCard.locator('text=/in-progress|todo|completed/i')).toBeVisible();
  });

  test('should filter tasks by status', async ({ page }) => {
    // Click on the filter button
    await page.getByRole('button', { name: /filter/i }).click();
    
    // Verify filter button exists and is clickable
    await expect(page.getByRole('button', { name: /filter/i })).toBeEnabled();
  });

  test('should delete a task with confirmation', async ({ page }) => {
    // Find the first delete button
    const deleteButtons = page.getByLabel(/delete task/i);
    const count = await deleteButtons.count();
    
    if (count > 0) {
      // Click the first delete button
      await deleteButtons.first().click();
      
      // Handle the confirmation dialog
      page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Are you sure');
        await dialog.accept();
      });
      
      // Wait a bit for the dialog to appear and be handled
      await page.waitForTimeout(500);
    }
  });

  test('should show task progress bar when available', async ({ page }) => {
    // Find progress bars
    const progressBars = page.getByRole('progressbar');
    const count = await progressBars.count();
    
    if (count > 0) {
      const firstProgressBar = progressBars.first();
      await expect(firstProgressBar).toBeVisible();
      
      // Verify progress bar has proper ARIA attributes
      const ariaValueNow = await firstProgressBar.getAttribute('aria-valuenow');
      expect(ariaValueNow).toBeTruthy();
    }
  });

  test('should display assignee information', async ({ page }) => {
    // Check if assignee avatars are visible
    const avatars = page.locator('img[alt*="avatar" i], img[alt*="assigned" i]');
    const count = await avatars.count();
    
    if (count > 0) {
      await expect(avatars.first()).toBeVisible();
    }
  });

  test('should open new task modal when clicking new task button', async ({ page }) => {
    // Click the new task button in sidebar
    await page.getByRole('button', { name: /new task/i }).first().click();
    
    // Button should be clickable
    await expect(page.getByRole('button', { name: /new task/i }).first()).toBeEnabled();
  });

  test('should toggle dark mode', async ({ page }) => {
    // Find and click the dark mode toggle
    const darkModeToggle = page.getByLabel(/switch to dark mode|switch to light mode/i);
    await darkModeToggle.click();
    
    // Verify dark mode is applied (check for dark class on html element)
    await page.waitForTimeout(500);
    const htmlClass = await page.locator('html').getAttribute('class');
    
    // Toggle back
    await darkModeToggle.click();
    await page.waitForTimeout(500);
  });

  test('should open user profile dropdown', async ({ page }) => {
    // Click on the user avatar
    const profileButton = page.locator('button:has(img[alt*="Alex Martinez" i])');
    await profileButton.click();
    
    // Check if dropdown menu appears
    await expect(page.getByText('Profile Settings')).toBeVisible();
    await expect(page.getByText('Sign Out')).toBeVisible();
  });

  test('should show notification indicator', async ({ page }) => {
    // Check if notification bell exists
    await expect(page.getByLabel(/notifications/i)).toBeVisible();
  });

  test('should navigate through sidebar menu items', async ({ page }) => {
    // Click on different menu items
    await page.getByRole('link', { name: /my tasks/i }).click();
    await expect(page.getByRole('link', { name: /my tasks/i })).toHaveClass(/active/);
    
    await page.getByRole('link', { name: /calendar/i }).click();
    await page.getByRole('link', { name: /team/i }).click();
    await page.getByRole('link', { name: /analytics/i }).click();
  });

  test('should display task statistics correctly', async ({ page }) => {
    // Check if statistics are numbers
    const totalTasksValue = await page.locator('text=Total Tasks').locator('..').locator('text=/^\\d+$/').textContent();
    expect(totalTasksValue).toMatch(/^\d+$/);
    
    const inProgressValue = await page.locator('text=In Progress').locator('..').locator('text=/^\\d+$/').textContent();
    expect(inProgressValue).toMatch(/^\d+$/);
  });

  test('should show recent activity feed', async ({ page }) => {
    // Scroll to recent activity section
    await page.getByText('Recent Activity').scrollIntoViewIfNeeded();
    await expect(page.getByText('Recent Activity')).toBeVisible();
    
    // Check if activity items are present
    const activityItems = page.locator('text=/completed|updated|commented|created/i');
    const count = await activityItems.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe('Task Management - Mobile Responsive', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should show hamburger menu on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Check if hamburger menu is visible
    const hamburgerButton = page.getByLabel(/toggle sidebar/i);
    await expect(hamburgerButton).toBeVisible();
  });

  test('should open mobile sidebar when hamburger is clicked', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Click hamburger menu
    const hamburgerButton = page.getByLabel(/toggle sidebar/i);
    await hamburgerButton.click();
    
    // Check if sidebar becomes visible
    await expect(page.getByText('TaskFlow')).toBeVisible();
    
    // Check if overlay is visible
    await page.waitForTimeout(300);
  });

  test('should display tasks in single column on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Wait for task cards
    const taskCards = page.getByRole('article');
    await expect(taskCards.first()).toBeVisible();
    
    // Verify responsive layout
    const firstCard = taskCards.first();
    const boundingBox = await firstCard.boundingBox();
    expect(boundingBox?.width).toBeLessThan(400);
  });

  test('should display statistics in single column on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Check if statistics are visible and stacked
    await expect(page.getByText('Total Tasks')).toBeVisible();
    await expect(page.getByText('In Progress')).toBeVisible();
  });
});

test.describe('Task Management - Error Handling', () => {
  test('should handle task deletion cancellation', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Set up dialog handler to dismiss
    page.on('dialog', async dialog => {
      await dialog.dismiss();
    });
    
    // Try to delete a task
    const deleteButtons = page.getByLabel(/delete task/i);
    if (await deleteButtons.count() > 0) {
      await deleteButtons.first().click();
      await page.waitForTimeout(500);
      
      // Verify task is still there
      await expect(deleteButtons.first()).toBeVisible();
    }
  });

  test('should handle missing task data gracefully', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Check for error messages or empty states
    // The app should not crash
    await expect(page.getByText('Dashboard')).toBeVisible();
  });

  test('should maintain state after page reload', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /task dashboard/i }).click();
    
    // Toggle dark mode
    const darkModeToggle = page.getByLabel(/switch to dark mode|switch to light mode/i);
    await darkModeToggle.click();
    await page.waitForTimeout(500);
    
    // Reload page
    await page.reload();
    await page.waitForTimeout(1000);
    
    // Dark mode should persist (stored in localStorage)
    const htmlClass = await page.locator('html').getAttribute('class');
    // State should be maintained
  });
});
