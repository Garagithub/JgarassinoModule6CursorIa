# Navbar Component Documentation

A fully-featured, responsive navigation bar with sticky behavior, search functionality, and user dropdown menu.

## 📦 Component

### Navbar

A comprehensive navigation component with mobile support, search, and user profile dropdown.

**Location:** `src/components/common/Navbar.tsx`

#### Props

```typescript
interface NavbarProps {
  logo?: React.ReactNode;            // Custom logo component
  brandName?: string;                // Brand name (default: 'Brand')
  navItems: NavItem[];               // Navigation menu items
  user?: UserProfile;                // User profile information
  searchEnabled?: boolean;           // Enable search bar (default: true)
  onSearch?: (query: string) => void; // Search handler
  onProfileClick?: () => void;       // Profile click handler
  onLogout?: () => void;             // Logout handler
  variant?: 'light' | 'dark';        // Theme variant (default: 'light')
  sticky?: boolean;                  // Sticky behavior (default: true)
}
```

## 📝 Type Definitions

### NavItem

```typescript
interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ReactNode;      // Optional icon
  badge?: string | number;      // Optional badge (e.g., "New", 3)
  disabled?: boolean;           // Disable the item
}
```

### UserProfile

```typescript
interface UserProfile {
  name: string;
  email: string;
  avatar: string;               // Avatar image URL
  role?: string;                // User role badge
}
```

### DropdownItem

```typescript
interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  divider?: boolean;            // Show divider
  danger?: boolean;             // Danger style (e.g., logout)
}
```

## 🎨 Features

### ✅ Visual Features
- Responsive design with mobile hamburger menu
- Sticky navbar with scroll effect
- Shadow enhancement on scroll
- Smooth animations for dropdowns
- Light and dark theme variants
- Logo and brand name display
- Badge support for menu items
- Icons support for navigation items

### ✅ Interactive Features
- **Desktop Navigation**: Horizontal menu with hover effects
- **Mobile Menu**: Hamburger icon with slide-down menu
- **Search Bar**: Expandable search with form submission
- **User Dropdown**: Profile menu with settings and logout
- **Outside Click Detection**: Closes dropdowns automatically
- **Keyboard Support**: Escape key closes menus
- **Active Page Indication**: Highlights current page

### ✅ Accessibility (WCAG 2.1 AA)
- Semantic HTML (`<nav>`, `<button>`)
- ARIA labels for all interactive elements
- ARIA expanded/collapsed states
- ARIA current page indication
- Keyboard navigation support
- Focus indicators on all elements
- Screen reader friendly
- Role attributes for menus

### ✅ Mobile Features
- Hamburger menu animation
- Full-width mobile search
- Touch-friendly buttons (44x44px)
- Mobile user profile section
- Responsive grid layouts
- Close menu on navigation

## 🚀 Usage Examples

### Basic Usage

```tsx
import { Navbar } from './components/common';
import type { NavItem } from './types/navigation';

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

function App() {
  return <Navbar brandName="MyApp" navItems={navItems} />;
}
```

### With User Profile

```tsx
import type { NavItem, UserProfile } from './types/navigation';

const user: UserProfile = {
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://example.com/avatar.jpg',
  role: 'Admin',
};

const handleLogout = () => {
  console.log('Logging out...');
  // Logout logic
};

<Navbar
  brandName="MyApp"
  navItems={navItems}
  user={user}
  onLogout={handleLogout}
/>
```

### With Search

```tsx
const handleSearch = (query: string) => {
  console.log('Search query:', query);
  // Search logic
};

<Navbar
  brandName="MyApp"
  navItems={navItems}
  searchEnabled={true}
  onSearch={handleSearch}
/>
```

### With Icons and Badges

```tsx
const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    icon: <HomeIcon />,
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    badge: 'New',
  },
  {
    id: 'messages',
    label: 'Messages',
    href: '/messages',
    badge: 3, // Notification count
  },
];

<Navbar brandName="MyApp" navItems={navItems} />
```

### Dark Theme

```tsx
<Navbar
  brandName="MyApp"
  navItems={navItems}
  variant="dark"
  user={user}
/>
```

### Custom Logo

```tsx
const CustomLogo = () => (
  <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
);

<Navbar
  logo={<CustomLogo />}
  brandName="MyApp"
  navItems={navItems}
/>
```

### Non-Sticky Navbar

```tsx
<Navbar
  brandName="MyApp"
  navItems={navItems}
  sticky={false}
/>
```

## 🎯 Component Behavior

### Sticky on Scroll
1. Navbar stays at top of viewport
2. Shadow increases when scrolled past 10px
3. Smooth transition between states
4. Can be disabled with `sticky={false}`

### Search Functionality
1. Click search icon to expand input
2. Type search query
3. Press Enter or submit form
4. Calls `onSearch` callback with query
5. Click outside to close (desktop)

### User Dropdown
1. Click avatar to toggle dropdown
2. Shows user name, email, and role
3. Displays menu items (Profile, Settings)
4. Logout option with danger styling
5. Closes on outside click or escape
6. Closes when item is clicked

### Mobile Menu
1. Click hamburger icon to toggle
2. Animated icon transition (☰ → ✕)
3. Slide-down animation
4. Full-width search at top
5. All navigation items
6. User profile section at bottom
7. Closes on navigation or escape

### Keyboard Navigation
- **Tab**: Navigate through interactive elements
- **Enter/Space**: Activate buttons
- **Escape**: Close all dropdowns and menus
- **Arrow keys**: Navigate within dropdowns (native)

## 🎨 Customization

### Theme Colors

Modify in the component:

```tsx
// Light theme
const bgColor = 'bg-white';
const textColor = 'text-gray-900';
const borderColor = 'border-gray-200';

// Dark theme
const bgColor = 'bg-gray-900';
const textColor = 'text-white';
const borderColor = 'border-gray-700';
```

### Hover Effects

```tsx
className="hover:bg-gray-100" // Light theme hover
className="hover:bg-gray-800" // Dark theme hover
```

### Animations

All animations are in `src/index.css`:

```css
@keyframes fade-in-down {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Logo Customization

```tsx
// Simple letter logo (default)
<div className="w-8 h-8 bg-blue-600 rounded-lg">
  <span className="text-white">A</span>
</div>

// Custom image logo
<img src="/logo.svg" alt="Logo" />

// Custom component
<CustomLogoComponent />
```

## 📱 Responsive Breakpoints

- **Mobile (< 768px)**:
  - Hamburger menu visible
  - Desktop nav hidden
  - Search in mobile menu
  - User profile in mobile menu

- **Desktop (≥ 768px)**:
  - Full horizontal navigation
  - Expandable search icon
  - User dropdown menu
  - Mobile menu hidden

## ♿ Accessibility Features

### ARIA Attributes
- `aria-label="Main navigation"` on nav
- `aria-expanded` on menu buttons
- `aria-haspopup` for dropdowns
- `aria-current="page"` for active items
- `aria-disabled` for disabled items
- `aria-label` for icon-only buttons
- `role="menu"` for dropdowns
- `role="menuitem"` for dropdown items

### Keyboard Support
- All interactive elements focusable
- Clear focus indicators
- Escape key functionality
- Enter/Space activation
- Tab order follows visual flow

### Screen Readers
- Semantic HTML structure
- Alt text for images
- Descriptive button labels
- Menu state announcements
- Navigation landmarks

## 🔧 Advanced Usage

### Custom Dropdown Items

Modify `profileDropdownItems` in the component:

```tsx
const profileDropdownItems: DropdownItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <DashboardIcon />,
    onClick: handleDashboard,
  },
  {
    id: 'billing',
    label: 'Billing',
    icon: <BillingIcon />,
    onClick: handleBilling,
  },
  { id: 'divider', label: '', divider: true },
  {
    id: 'logout',
    label: 'Sign out',
    icon: <LogoutIcon />,
    onClick: onLogout,
    danger: true,
  },
];
```

### Handle Navigation

```tsx
const handleNavigation = (href: string) => {
  // Custom navigation logic
  router.push(href);
  setIsMenuOpen(false);
};

// Modify navItem click handler in component
```

### Search with Debounce

```tsx
import { debounce } from './utils';

const debouncedSearch = debounce((query: string) => {
  // API call or search logic
  fetchResults(query);
}, 300);

<Navbar onSearch={debouncedSearch} />
```

## 🎯 Best Practices

1. **Keep nav items to 5-7** for optimal UX
2. **Use icons sparingly** - only for important items
3. **Badge for notifications** - keep counts updated
4. **Handle auth states** - show/hide user based on login
5. **Optimize images** - use appropriate avatar sizes
6. **Test on mobile** - ensure touch targets are adequate
7. **Implement search properly** - debounce and handle empty
8. **Handle logout correctly** - clear state and redirect

## 🔧 Development

### File Structure
```
src/
├── components/common/
│   ├── Navbar.tsx          # Main component
│   └── index.ts            # Exports
├── types/
│   ├── navigation.ts       # Navigation types
│   └── index.ts            # Type exports
└── pages/
    └── NavbarDemo.tsx      # Demo page
```

### Dependencies
- React 18+
- TypeScript
- Tailwind CSS

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Please ensure:
- TypeScript types are complete
- Accessibility standards met  
- Responsive design tested
- Smooth animations maintained
- Code follows project style
