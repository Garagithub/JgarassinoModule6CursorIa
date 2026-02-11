# Product Card Component Documentation

A comprehensive, accessible, and animated product card component for e-commerce applications.

## 📦 Components

### 1. ProductCard

The main product card component that displays product information and interactions.

**Location:** `src/components/common/ProductCard.tsx`

#### Props

```typescript
interface ProductCardProps {
  product: Product;               // Product data
  actions?: ProductCardAction;    // Action handlers
  layout?: 'vertical' | 'horizontal'; // Display layout
}
```

### 2. StarRating

A flexible star rating component with half-star support.

**Location:** `src/components/common/StarRating.tsx`

#### Props

```typescript
interface StarRatingProps {
  rating: number;          // 0-5 rating value
  maxRating?: number;      // Maximum rating (default: 5)
  size?: 'sm' | 'md' | 'lg'; // Size variant
  showNumber?: boolean;    // Show numeric rating
  reviewCount?: number;    // Number of reviews
  className?: string;      // Additional CSS classes
}
```

## 📝 Type Definitions

### Product

```typescript
interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;    // For showing discounts
  currency?: string;         // Default: '$'
  image: string;
  rating: number;           // 0-5
  reviewCount: number;
  category?: string;
  inStock?: boolean;        // Default: true
  badge?: string;           // "New", "Sale", "Bestseller"
  discount?: number;        // Percentage discount
}
```

### ProductCardAction

```typescript
interface ProductCardAction {
  onAddToCart?: (product: Product) => void;
  onImageClick?: (product: Product) => void;
  onTitleClick?: (product: Product) => void;
  onWishlist?: (product: Product) => void;
}
```

## 🎨 Features

### ✅ Visual Features
- Product image with lazy loading
- Smooth zoom effect on hover
- Loading spinner while image loads
- Wishlist heart icon (animated)
- Product badges (New, Sale, Bestseller)
- Discount percentage badge
- Out of stock overlay
- Star rating display
- Price with optional original price (strikethrough)

### ✅ Interactive Features
- Add to cart button with loading state
- Wishlist toggle functionality
- Clickable image and title
- Smooth animations and transitions
- Disabled state for out-of-stock items
- Success feedback on cart addition

### ✅ Accessibility (WCAG 2.1 AA)
- Semantic HTML structure
- ARIA labels for all interactive elements
- ARIA pressed state for wishlist
- ARIA live regions for cart updates
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Screen reader friendly

### ✅ Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly buttons (44x44px minimum)
- Flexible grid layouts
- Vertical and horizontal layout options

## 🚀 Usage Examples

### Basic Usage

```tsx
import { ProductCard } from './components/common';
import type { Product } from './types/product';

const product: Product = {
  id: '1',
  title: 'Premium Wireless Headphones',
  description: 'High-quality noise-cancelling headphones',
  price: 199.99,
  image: 'https://example.com/headphones.jpg',
  rating: 4.8,
  reviewCount: 1247,
  category: 'Electronics',
};

function MyComponent() {
  return <ProductCard product={product} />;
}
```

### With All Actions

```tsx
function MyComponent() {
  const handleAddToCart = (product: Product) => {
    console.log('Adding to cart:', product);
    // Add to cart logic
  };

  const handleImageClick = (product: Product) => {
    console.log('Opening product details:', product);
    // Navigate to product page
  };

  const handleWishlist = (product: Product) => {
    console.log('Wishlist toggled:', product);
    // Toggle wishlist
  };

  return (
    <ProductCard
      product={product}
      actions={{
        onAddToCart: handleAddToCart,
        onImageClick: handleImageClick,
        onTitleClick: handleImageClick,
        onWishlist: handleWishlist,
      }}
    />
  );
}
```

### Product with Discount

```tsx
const saleProduct: Product = {
  id: '2',
  title: 'Smart Watch Pro',
  description: 'Advanced fitness tracking',
  price: 199.99,
  originalPrice: 299.99,
  discount: 33,
  badge: 'Sale',
  image: 'https://example.com/watch.jpg',
  rating: 4.6,
  reviewCount: 892,
};

<ProductCard product={saleProduct} actions={actions} />
```

### Out of Stock Product

```tsx
const outOfStockProduct: Product = {
  ...product,
  inStock: false,
};

<ProductCard product={outOfStockProduct} actions={actions} />
```

### Horizontal Layout

```tsx
<ProductCard 
  product={product} 
  layout="horizontal" 
  actions={actions} 
/>
```

### StarRating Component (Standalone)

```tsx
import { StarRating } from './components/common';

// Basic rating
<StarRating rating={4.5} />

// With review count
<StarRating rating={4.8} reviewCount={1247} />

// Large size without number
<StarRating rating={5} size="lg" showNumber={false} />

// Small size
<StarRating rating={3.5} size="sm" reviewCount={42} />
```

## 🎯 Component Behavior

### Add to Cart Animation
1. User clicks "Add to Cart" button
2. Button shows loading spinner (800ms)
3. Button text changes to "Added" with checkmark
4. Success notification appears (3 seconds)
5. Cart count updates

### Wishlist Toggle
1. Click heart icon
2. Heart fills with red color
3. Animation on toggle
4. State persists during session

### Image Loading
1. Shows loading spinner
2. Smooth fade-in when loaded
3. Zoom effect on hover
4. Clickable to view details

### Out of Stock State
1. Gray overlay on image
2. "Out of Stock" label
3. Disabled add to cart button
4. Reduced opacity
5. No hover effects

## 🎨 Customization

### Badges

Customize badge appearance by modifying the badge section:

```tsx
{badge && (
  <div className="absolute top-3 left-3">
    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
      {badge}
    </span>
  </div>
)}
```

### Colors

Modify colors in the component:
- Primary: `bg-blue-600` → Your brand color
- Success: `bg-green-500` → Cart success color
- Sale: `bg-red-500` → Discount badge color

### Hover Effects

Customize hover animations:
```tsx
className="group-hover:scale-110" // Image zoom
className="group-hover:text-blue-600" // Title color
```

## 📱 Responsive Breakpoints

- **Mobile (< 640px)**: Single column grid, full-width cards
- **Tablet (640px - 1024px)**: 2 column grid
- **Desktop (> 1024px)**: 3+ column grid

## ♿ Accessibility Features

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate buttons
- Focus indicators on all elements

### Screen Readers
- Product title announced
- Rating announced as "X out of 5 stars"
- Add to cart status updates
- Stock status communicated
- All images have alt text

### ARIA Attributes
- `aria-label` for buttons
- `aria-pressed` for wishlist
- `aria-live` for cart updates
- `role="article"` for card
- `role="img"` for rating

## 🔧 Development

### File Structure
```
src/
├── components/common/
│   ├── ProductCard.tsx     # Main component
│   ├── StarRating.tsx      # Rating component
│   └── index.ts            # Exports
├── types/
│   ├── product.ts          # Product types
│   └── index.ts            # Type exports
└── pages/
    └── ProductDemo.tsx     # Demo page
```

### Dependencies
- React 18+
- TypeScript
- Tailwind CSS

## 🎯 Best Practices

1. **Always provide alt text** for product images
2. **Handle loading states** for async operations
3. **Show feedback** for user actions (cart, wishlist)
4. **Test keyboard navigation** thoroughly
5. **Optimize images** for web (WebP, lazy loading)
6. **Handle errors gracefully** (missing images, etc.)

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Please ensure:
- TypeScript types are complete
- Accessibility standards met
- Responsive design tested
- Code follows project style
