# Common Components

This directory contains reusable UI components used throughout the application.

## 🎨 Components

### Avatar
**File:** `Avatar.tsx`

A flexible avatar component for displaying user profile pictures.

**Features:**
- 5 size variants (sm, md, lg, xl, 2xl)
- Rounded design with border
- Lazy loading support
- Customizable with additional classes

**Usage:**
```tsx
<Avatar 
  src="https://example.com/avatar.jpg" 
  alt="User name" 
  size="lg" 
/>
```

---

### Button
**File:** `Button.tsx`

A versatile button component with multiple variants and sizes.

**Features:**
- 3 variants (primary, secondary, outline)
- 3 sizes (sm, md, lg)
- Focus states and transitions
- Accessible with keyboard support

**Usage:**
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

---

### StatItem
**File:** `StatItem.tsx`

Displays statistics with smart number formatting.

**Features:**
- Automatic number formatting (1.2K, 2.5M)
- Optional click handlers
- Accessible with ARIA labels
- Hover states for clickable items

**Usage:**
```tsx
<StatItem 
  label="Followers" 
  value={12500} 
  onClick={handleFollowersClick} 
/>
```

---

### UserProfileCard
**File:** `UserProfileCard.tsx`

A comprehensive user profile component for social media applications.

**Features:**
- Complete user information display
- Avatar, name, username, bio
- Statistics (followers, following, posts)
- Action buttons (follow, message, edit)
- Fully responsive design
- WCAG 2.1 AA accessible
- TypeScript typed

**Usage:**
```tsx
<UserProfileCard 
  user={userProfile} 
  actions={{
    onFollow: handleFollow,
    onMessage: handleMessage,
    onFollowersClick: handleFollowersClick,
  }} 
/>
```

**Props:**
- `user`: UserProfile object
- `actions`: Optional action handlers
- `variant`: 'default' | 'compact'

---

---

### ProductCard
**File:** `ProductCard.tsx`

A comprehensive e-commerce product card with animations and accessibility.

**Features:**
- Product image with zoom on hover
- Star rating display
- Price with discount support
- Add to cart functionality
- Wishlist toggle
- Badge support (New, Sale, etc.)
- Out of stock handling
- Loading states

**Usage:**
```tsx
<ProductCard 
  product={productData}
  actions={{
    onAddToCart: handleAddToCart,
    onWishlist: handleWishlist,
  }}
/>
```

---

### StarRating
**File:** `StarRating.tsx`

A flexible star rating component with half-star support.

**Features:**
- Visual star display (0-5)
- Half-star support
- 3 size variants
- Optional review count
- Accessible with ARIA labels

**Usage:**
```tsx
<StarRating 
  rating={4.5} 
  reviewCount={1247} 
  size="md" 
/>
```

---

## 📦 Exports

All components are exported through `index.ts`:

```tsx
import { 
  Avatar, 
  Button, 
  StatItem, 
  UserProfileCard,
  ProductCard,
  StarRating
} from '@/components/common';
```

## 🎯 Design Principles

1. **Reusability** - Components are designed to be used anywhere
2. **Accessibility** - WCAG 2.1 AA compliant with ARIA labels
3. **TypeScript** - Fully typed for type safety
4. **Responsive** - Mobile-first, works on all screen sizes
5. **Customizable** - Accept className for additional styling

## 🔧 Adding New Components

When adding new common components:

1. Create the component file in this directory
2. Add TypeScript interfaces for props
3. Include accessibility features (ARIA labels, keyboard support)
4. Make it responsive with Tailwind classes
5. Export it in `index.ts`
6. Document it in this README

## 📚 Documentation

For detailed documentation on the UserProfile component system, see:
- `/docs/UserProfileComponent.md` - Complete API reference
- `/COMPONENT_STRUCTURE.md` - File structure overview
