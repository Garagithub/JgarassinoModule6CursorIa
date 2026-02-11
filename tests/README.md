# E2E Testing with Playwright

Comprehensive End-to-End testing suite for the Task Management Application.

## 📦 Test Suites

### 1. Task Management Tests (`task-management.spec.ts`)
Complete workflow testing for the task dashboard:
- Dashboard loading and rendering
- Task display and management
- Task filtering and sorting
- Task deletion with confirmation
- Progress tracking
- Dark mode toggle
- User profile dropdown
- Statistics display
- Recent activity feed
- Mobile responsiveness
- Error handling

### 2. Settings Tests (`settings.spec.ts`)
Settings panel functionality:
- Tab navigation (Profile, Notifications, Privacy, Appearance)
- Form input validation
- Profile information editing
- Notification preferences
- Privacy settings
- Appearance customization
- Save/Cancel actions
- Mobile responsive layout
- Form validation

### 3. Accessibility Tests (`accessibility.spec.ts`)
WCAG 2.1 AA compliance testing:
- Automated accessibility scanning with axe-core
- Heading hierarchy validation
- Form label associations
- Color contrast verification
- Alt text for images
- Keyboard navigation support
- ARIA roles and attributes
- Focus indicators
- Screen reader compatibility

### 4. Navigation Tests (`navigation.spec.ts`)
Application navigation and routing:
- Page switching between components
- Active page highlighting
- Navigation menu interactions
- Floating button behavior
- Dark mode persistence
- Mobile navigation
- Touch-friendly targets

## 🚀 Running Tests

### Install Dependencies
```bash
npm install
```

### Install Playwright Browsers
```bash
npx playwright install
```

### Run All Tests
```bash
npm test
```

### Run Tests in UI Mode (Recommended for Development)
```bash
npm run test:ui
```

### Run Tests with Browser Visible
```bash
npm run test:headed
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Specific Test File
```bash
npx playwright test tests/e2e/task-management.spec.ts
```

### Run Tests in Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Mobile Tests
```bash
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"
```

### View Test Report
```bash
npm run test:report
```

## 📊 Test Configuration

Tests are configured in `playwright.config.ts`:

- **Test Directory**: `./tests/e2e`
- **Base URL**: `http://localhost:5175`
- **Browsers**: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- **Parallel Execution**: Enabled
- **Retries**: 2 on CI, 0 locally
- **Screenshots**: On failure
- **Video**: On first retry
- **Traces**: On first retry

## 🎯 Test Coverage

### Functional Testing
- ✅ User workflows (dashboard, settings, navigation)
- ✅ Form interactions (inputs, toggles, dropdowns)
- ✅ CRUD operations (create, read, update, delete tasks)
- ✅ State management (dark mode, settings persistence)
- ✅ Error handling (confirmations, validations)

### Accessibility Testing
- ✅ WCAG 2.1 AA compliance (automated)
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Focus management
- ✅ Color contrast
- ✅ Semantic HTML
- ✅ ARIA attributes

### Responsive Testing
- ✅ Desktop viewports (1920x1080, 1366x768)
- ✅ Tablet viewports (768x1024)
- ✅ Mobile viewports (375x667, 414x896)
- ✅ Touch interactions
- ✅ Responsive layouts

### Cross-Browser Testing
- ✅ Chromium (Chrome, Edge)
- ✅ Firefox
- ✅ WebKit (Safari)
- ✅ Mobile browsers

## 📝 Writing New Tests

### Test Structure

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to page
    await page.goto('/');
    // Setup common state
  });

  test('should do something', async ({ page }) => {
    // Arrange
    // Act
    // Assert
    await expect(page.getByRole('button')).toBeVisible();
  });
});
```

### Best Practices

1. **Use Accessibility Selectors**: Prefer `getByRole`, `getByLabel`, `getByText`
2. **Wait for Elements**: Use `await expect(...).toBeVisible()`
3. **Avoid Hard Waits**: Use `waitForLoadState` instead of `waitForTimeout`
4. **Test User Behavior**: Test what users see and do, not implementation details
5. **Independent Tests**: Each test should be independent and not rely on others
6. **Descriptive Names**: Use clear, descriptive test names
7. **Error Messages**: Include helpful error messages in assertions

### Accessibility Testing

```typescript
import AxeBuilder from '@axe-core/playwright';

test('should have no accessibility violations', async ({ page }) => {
  await page.goto('/page');
  
  const results = await new AxeBuilder({ page }).analyze();
  
  expect(results.violations).toEqual([]);
});
```

### Mobile Testing

```typescript
test.describe('Mobile Tests', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should work on mobile', async ({ page }) => {
    // Test mobile-specific behavior
  });
});
```

## 🐛 Debugging Tests

### Visual Debugging
```bash
npm run test:debug
```

### Trace Viewer
```bash
npx playwright show-trace trace.zip
```

### Screenshots
Check `test-results/` directory for failure screenshots

### Videos
Check `test-results/` directory for failure videos

## 📈 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm ci
      - name: Install Playwright Browsers
        run: npx playwright install --with-deps
      - name: Run Playwright tests
        run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 🤝 Contributing

When adding new features:
1. Write tests first (TDD approach)
2. Ensure all tests pass
3. Add accessibility tests
4. Test on multiple browsers
5. Test on mobile viewports
6. Update this README if needed

## 📄 License

MIT
