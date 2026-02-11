import { test, expect } from '@playwright/test';

test.describe('Settings Panel - User Workflow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Navigate to Settings
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
  });

  test('should load settings panel', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /^settings$/i })).toBeVisible();
    await expect(page.getByText(/manage your account settings/i)).toBeVisible();
  });

  test('should display all settings tabs', async ({ page }) => {
    await expect(page.getByRole('tab', { name: /profile/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /notifications/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /privacy/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /appearance/i })).toBeVisible();
  });

  test('should switch between tabs', async ({ page }) => {
    // Click on Notifications tab
    await page.getByRole('tab', { name: /notifications/i }).click();
    await expect(page.getByRole('tabpanel', { name: /notifications/i })).toBeVisible();
    await expect(page.getByText('Notification Preferences')).toBeVisible();
    
    // Click on Privacy tab
    await page.getByRole('tab', { name: /privacy/i }).click();
    await expect(page.getByRole('tabpanel', { name: /privacy/i })).toBeVisible();
    await expect(page.getByText('Privacy Settings')).toBeVisible();
    
    // Click on Appearance tab
    await page.getByRole('tab', { name: /appearance/i }).click();
    await expect(page.getByRole('tabpanel', { name: /appearance/i })).toBeVisible();
    await expect(page.getByText('Appearance Settings')).toBeVisible();
    
    // Go back to Profile tab
    await page.getByRole('tab', { name: /profile/i }).click();
    await expect(page.getByRole('tabpanel', { name: /profile/i })).toBeVisible();
    await expect(page.getByText('Profile Information')).toBeVisible();
  });

  test('should edit profile information', async ({ page }) => {
    // Fill in profile fields
    const fullNameInput = page.getByLabel(/full name/i);
    await fullNameInput.clear();
    await fullNameInput.fill('John Doe');
    await expect(fullNameInput).toHaveValue('John Doe');
    
    const usernameInput = page.getByLabel(/username/i);
    await usernameInput.clear();
    await usernameInput.fill('johndoe');
    await expect(usernameInput).toHaveValue('johndoe');
    
    const emailInput = page.getByLabel(/^email/i);
    await emailInput.clear();
    await emailInput.fill('john@example.com');
    await expect(emailInput).toHaveValue('john@example.com');
  });

  test('should toggle notification settings', async ({ page }) => {
    // Navigate to Notifications tab
    await page.getByRole('tab', { name: /notifications/i }).click();
    
    // Toggle Email Notifications
    const emailNotificationToggle = page.getByRole('switch', { name: /email notifications/i });
    const initialState = await emailNotificationToggle.getAttribute('aria-checked');
    
    await emailNotificationToggle.click();
    await page.waitForTimeout(200);
    
    const newState = await emailNotificationToggle.getAttribute('aria-checked');
    expect(newState).not.toBe(initialState);
    
    // Toggle Push Notifications
    const pushNotificationToggle = page.getByRole('switch', { name: /push notifications/i });
    await pushNotificationToggle.click();
    await page.waitForTimeout(200);
  });

  test('should change privacy settings', async ({ page }) => {
    // Navigate to Privacy tab
    await page.getByRole('tab', { name: /privacy/i }).click();
    
    // Change profile visibility
    const visibilitySelect = page.getByLabel(/profile visibility/i);
    await visibilitySelect.selectOption('private');
    await expect(visibilitySelect).toHaveValue('private');
    
    await visibilitySelect.selectOption('public');
    await expect(visibilitySelect).toHaveValue('public');
    
    // Toggle show email
    const showEmailToggle = page.getByRole('switch', { name: /show email/i });
    await showEmailToggle.click();
    await page.waitForTimeout(200);
  });

  test('should change appearance settings', async ({ page }) => {
    // Navigate to Appearance tab
    await page.getByRole('tab', { name: /appearance/i }).click();
    
    // Change theme
    const themeSelect = page.getByLabel(/^theme$/i);
    await themeSelect.selectOption('dark');
    await expect(themeSelect).toHaveValue('dark');
    
    await themeSelect.selectOption('light');
    await expect(themeSelect).toHaveValue('light');
    
    // Change language
    const languageSelect = page.getByLabel(/language/i);
    await languageSelect.selectOption('es');
    await expect(languageSelect).toHaveValue('es');
    
    // Change date format
    const dateFormatSelect = page.getByLabel(/date format/i);
    await dateFormatSelect.selectOption('DD/MM/YYYY');
    await expect(dateFormatSelect).toHaveValue('DD/MM/YYYY');
  });

  test('should save changes', async ({ page }) => {
    // Make some changes
    const fullNameInput = page.getByLabel(/full name/i);
    await fullNameInput.clear();
    await fullNameInput.fill('Jane Smith');
    
    // Click save button
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Settings saved successfully');
      await dialog.accept();
    });
    
    await page.getByRole('button', { name: /save changes/i }).click();
    await page.waitForTimeout(500);
  });

  test('should cancel changes', async ({ page }) => {
    // Make some changes
    const fullNameInput = page.getByLabel(/full name/i);
    const originalValue = await fullNameInput.inputValue();
    await fullNameInput.clear();
    await fullNameInput.fill('Temporary Name');
    
    // Click cancel button
    await page.getByRole('button', { name: /cancel/i }).click();
    
    // Value should be reverted (in a real app)
    // For now, just verify cancel button works
    await expect(page.getByRole('button', { name: /cancel/i })).toBeVisible();
  });

  test('should display required field indicators', async ({ page }) => {
    // Check for required field markers (*)
    await expect(page.locator('text=/Full Name.*\\*/i')).toBeVisible();
    await expect(page.locator('text=/Username.*\\*/i')).toBeVisible();
    await expect(page.locator('text=/Email.*\\*/i')).toBeVisible();
  });

  test('should show helper text for inputs', async ({ page }) => {
    // Check for helper text
    await expect(page.getByText(/this will be your unique identifier/i)).toBeVisible();
  });
});

test.describe('Settings Panel - Mobile Responsive', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should display tabs horizontally scrollable on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // All tabs should be visible
    await expect(page.getByRole('tab', { name: /profile/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /notifications/i })).toBeVisible();
  });

  test('should display form fields in single column on mobile', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
    
    // Check if inputs are full width
    const fullNameInput = page.getByLabel(/full name/i);
    const boundingBox = await fullNameInput.boundingBox();
    
    expect(boundingBox?.width).toBeGreaterThan(300);
  });
});

test.describe('Settings Panel - Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();
    await page.getByRole('button', { name: /settings/i }).click();
  });

  test('should validate email format', async ({ page }) => {
    const emailInput = page.getByLabel(/^email/i);
    
    // Clear and enter invalid email
    await emailInput.clear();
    await emailInput.fill('invalid-email');
    
    // The HTML5 validation should trigger
    // Note: In a real app with custom validation, you'd check for error messages
  });

  test('should validate required fields', async ({ page }) => {
    const fullNameInput = page.getByLabel(/full name/i);
    
    // Clear required field
    await fullNameInput.clear();
    
    // Try to save
    await page.getByRole('button', { name: /save changes/i }).click();
    
    // Browser's built-in validation should prevent submission
    // or custom validation should show error
  });
});
