# User Profile Component - File Structure

## 📁 Created Files

```
src/
├── components/
│   └── common/
│       ├── Avatar.tsx              # Reusable avatar component with size variants
│       ├── Button.tsx              # (Existing) Button component
│       ├── StatItem.tsx            # Statistics display component
│       ├── UserProfileCard.tsx     # Main user profile component
│       └── index.ts                # Barrel export file
│
├── types/
│   ├── user.ts                     # User-related TypeScript interfaces
│   └── index.ts                    # Main types export
│
├── pages/
│   └── ProfileDemo.tsx             # Demo page showcasing the component
│
└── docs/
    └── UserProfileComponent.md      # Comprehensive documentation

```

## 🎯 Key Components

### UserProfileCard (Main Component)
- **Path:** `src/components/common/UserProfileCard.tsx`
- **Purpose:** Display complete user profile with all information
- **Features:**
  - User avatar, name, username, bio
  - Statistics (followers, following, posts)
  - Action buttons (follow/unfollow, message, edit)
  - Responsive layout
  - WCAG 2.1 AA accessibility

### Avatar
- **Path:** `src/components/common/Avatar.tsx`
- **Purpose:** Display user profile pictures
- **Sizes:** sm, md, lg, xl, 2xl

### StatItem
- **Path:** `src/components/common/StatItem.tsx`
- **Purpose:** Display individual statistics
- **Features:**
  - Smart number formatting (1.2K, 2.5M)
  - Optional click handlers
  - Accessible markup

## 📊 Type Definitions

### User Types (`src/types/user.ts`)
- `UserProfile` - Complete user profile data
- `UserStats` - User statistics
- `UserProfileAction` - Action handler callbacks

## 🚀 Quick Start

### 1. Import the component
```tsx
import { UserProfileCard } from '@/components/common';
import type { UserProfile } from '@/types/user';
```

### 2. Create user data
```tsx
const user: UserProfile = {
  id: '1',
  name: 'John Doe',
  username: 'johndoe',
  avatarUrl: 'https://example.com/avatar.jpg',
  bio: 'Software Developer',
  stats: { followers: 1200, following: 340, posts: 56 },
};
```

### 3. Use the component
```tsx
<UserProfileCard user={user} />
```

## 🎨 Styling

All components use Tailwind CSS utility classes:
- Responsive design with mobile-first approach
- Hover and focus states
- Smooth transitions
- Accessible color contrasts

## ♿ Accessibility Features

- Semantic HTML (article, nav, button)
- ARIA labels and roles
- Keyboard navigation
- Screen reader support
- Focus indicators
- High contrast modes

## 📱 Responsive Behavior

- **Mobile (<640px):** Stacked layout, full-width buttons
- **Tablet (640px-1024px):** Side-by-side elements
- **Desktop (>1024px):** Optimized spacing with max-width

## 🔄 State Management

The demo shows how to handle:
- Follow/unfollow toggle
- Dynamic stat updates
- Action callbacks
- Conditional rendering (own profile vs others)

## 🧪 Testing the Component

Run the development server:
```bash
npm run dev
```

Navigate to the app to see the ProfileDemo page with example implementations.

## 📚 Further Reading

See `docs/UserProfileComponent.md` for detailed documentation including:
- Complete API reference
- Advanced usage examples
- Customization guide
- Accessibility details
