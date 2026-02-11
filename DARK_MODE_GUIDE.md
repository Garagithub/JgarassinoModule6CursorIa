# Dark Mode Implementation Guide

## Overview

The application now uses a centralized dark mode system powered by React Context API, ensuring consistent theme state across all pages and components.

## Architecture

### Context-Based State Management

```
App.tsx
├── DarkModeProvider (Context Provider)
│   ├── Manages global dark mode state
│   ├── Syncs with localStorage
│   └── Applies 'dark' class to <html>
└── MainApp (and all child components)
    └── Access dark mode via useDarkMode() hook
```

## Files Structure

### Core Files

1. **`src/contexts/DarkModeContext.tsx`** - Context Provider
   - Manages global dark mode state
   - Persists state to localStorage
   - Applies/removes 'dark' class to document root

2. **`src/hooks/useDarkMode.ts`** - Custom Hook
   - Re-exports from DarkModeContext
   - Provides `{ isDark, toggle, setDark }` interface

3. **`src/App.tsx`** - Root Component
   - Wraps MainApp with DarkModeProvider

## How It Works

### 1. Provider Setup

```tsx
// src/App.tsx
import { DarkModeProvider } from './contexts/DarkModeContext';

function App() {
  return (
    <DarkModeProvider>
      <MainApp />
    </DarkModeProvider>
  );
}
```

### 2. Using Dark Mode in Components

```tsx
import { useDarkMode } from '../hooks/useDarkMode';

const MyComponent = () => {
  const { isDark, toggle } = useDarkMode();
  
  return (
    <button onClick={toggle}>
      {isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
};
```

### 3. Global Toggle Button

Located in `MainApp.tsx` (top-right corner):
- Visible on all pages
- Fixed position
- Accessible from anywhere

```tsx
// MainApp.tsx
<button
  onClick={toggle}
  className="fixed top-6 right-6 z-50 ..."
>
  {isDark ? '☀️' : '🌙'}
</button>
```

## Features

### ✅ Centralized State
- Single source of truth
- No duplicate toggle buttons
- Consistent across all pages

### ✅ Persistent Storage
- Saves preference to localStorage
- Automatically restores on page load
- Key: `darkMode` (value: 'true' or 'false')

### ✅ System Preference Detection
- Detects OS dark mode preference on first visit
- Uses `prefers-color-scheme: dark` media query

### ✅ Smooth Transitions
- CSS transitions on color changes
- No flash of unstyled content
- Immediate visual feedback

## Tailwind CSS Dark Mode

### Configuration

Tailwind uses the `dark:` prefix for dark mode styles:

```tsx
// Light mode (default)
<div className="bg-white text-gray-900">

// Dark mode (when 'dark' class is on <html>)
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
```

### Color Palette

**Light Mode:**
- Background: `bg-gray-50`, `bg-white`
- Text: `text-gray-900`, `text-gray-700`
- Borders: `border-gray-200`

**Dark Mode:**
- Background: `dark:bg-gray-900`, `dark:bg-gray-800`
- Text: `dark:text-white`, `dark:text-gray-300`
- Borders: `dark:border-gray-700`

## Component Updates

### Components Using Dark Mode

All components automatically respond to dark mode via Tailwind classes. No need to pass `isDark` prop.

**Before (❌):**
```tsx
<Header isDark={isDark} onToggleDark={toggle} />
```

**After (✅):**
```tsx
<Header />
// Dark mode handled by Tailwind classes
```

### Removed Individual Toggle Buttons

The following components no longer need their own dark mode toggles:
- `TeamDashboard` - Removed toggle from header
- `TaskDashboard` - Removed toggle from DashboardHeader
- `SettingsPanel` - Uses global toggle
- All other pages - Uses global toggle

## Migration Guide

### If You're Adding a New Component

1. **Don't create new toggle buttons**
   - Use the global toggle in MainApp

2. **Use Tailwind dark mode classes**
   ```tsx
   <div className="bg-white dark:bg-gray-800">
     <p className="text-gray-900 dark:text-white">
       Hello World
     </p>
   </div>
   ```

3. **Only access context if needed programmatically**
   ```tsx
   const { isDark } = useDarkMode();
   
   // Use only if you need to know state for logic
   // (not for styling - use Tailwind for that)
   ```

### If You Have Old Code

**Replace:**
```tsx
const { isDark, toggle } = useDarkMode();

<button onClick={toggle}>Toggle</button>
```

**With:**
```tsx
// Remove local toggle, use global one
// Just use Tailwind classes for styling
```

## Browser Support

- **Modern browsers**: Full support
- **localStorage**: Required for persistence
- **CSS variables**: Used for smooth transitions

## Troubleshooting

### Dark mode not persisting?
- Check browser localStorage permissions
- Clear localStorage: `localStorage.removeItem('darkMode')`

### Flash of wrong theme on load?
- The provider reads from localStorage on initial mount
- Should be minimal/no flash

### Toggle not working?
- Ensure component is inside `<DarkModeProvider>`
- Check console for "must be used within a DarkModeProvider" error

### Styles not updating?
- Verify Tailwind `dark:` classes are used correctly
- Check that `class="dark"` is on `<html>` element (inspect in DevTools)

## Testing Dark Mode

### Manual Testing

1. Click the sun/moon button (top-right)
2. Verify all pages update immediately
3. Refresh page - should maintain preference
4. Check localStorage in DevTools

### DevTools Testing

```javascript
// Get current state
localStorage.getItem('darkMode')

// Force dark mode
localStorage.setItem('darkMode', 'true')
location.reload()

// Force light mode
localStorage.setItem('darkMode', 'false')
location.reload()

// Clear preference
localStorage.removeItem('darkMode')
location.reload() // Will use system preference
```

### System Preference Testing

1. Clear localStorage
2. Change OS theme (System Preferences > Appearance)
3. Reload page
4. Should match OS theme

## Best Practices

1. **Always use Tailwind dark classes**
   - Don't use inline styles for colors
   - Don't conditionally render different components

2. **Avoid prop drilling**
   - Don't pass `isDark` down through components
   - Use context if deep access needed

3. **Test both themes**
   - Design with dark mode in mind from the start
   - Check contrast ratios in both modes

4. **Use semantic colors**
   ```tsx
   // Good
   className="bg-white dark:bg-gray-800"
   
   // Bad (absolute colors)
   className="bg-[#ffffff] dark:bg-[#1a1a1a]"
   ```

5. **Consistent transitions**
   ```css
   transition-colors duration-200
   ```

## Future Enhancements

- [ ] Auto-switch based on time of day
- [ ] Theme customization (more than just dark/light)
- [ ] Per-component theme overrides
- [ ] Accessibility improvements (reduced motion support)
- [ ] Theme preview/demo mode

## Resources

- [Tailwind Dark Mode Docs](https://tailwindcss.com/docs/dark-mode)
- [React Context API](https://react.dev/reference/react/useContext)
- [prefers-color-scheme MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)

---

**Questions or Issues?**

If dark mode isn't working as expected:
1. Check the global toggle button (top-right corner)
2. Verify you're using Tailwind `dark:` classes
3. Inspect `<html>` element for `dark` class
4. Check browser console for errors
