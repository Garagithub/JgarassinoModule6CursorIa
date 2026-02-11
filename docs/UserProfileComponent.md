# User Profile Component Documentation

A comprehensive, accessible, and responsive user profile component for social media applications.

## 📦 Components

### 1. UserProfileCard

The main profile component that displays user information, stats, and action buttons.

**Location:** `src/components/common/UserProfileCard.tsx`

#### Props

```typescript
interface UserProfileCardProps {
  user: UserProfile;           // User data
  actions?: UserProfileAction; // Action handlers
  variant?: 'default' | 'compact'; // Display variant
}
```

### 2. Avatar

Reusable avatar component with multiple sizes.

**Location:** `src/components/common/Avatar.tsx`

#### Props

```typescript
interface AvatarProps {
  src: string;              // Image URL
  alt: string;              // Alt text for accessibility
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'; // Size variant
  className?: string;       // Additional CSS classes
}
```

### 3. StatItem

Displays individual statistics with optional click handlers.

**Location:** `src/components/common/StatItem.tsx`

#### Props

```typescript
interface StatItemProps {
  label: string;    // Stat label (e.g., "Followers")
  value: number;    // Stat value
  onClick?: () => void; // Optional click handler
}
```

## 📝 Type Definitions

### UserProfile

```typescript
interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  stats: UserStats;
  isFollowing?: boolean;
  isOwnProfile?: boolean;
  website?: string;
  location?: string;
  joinedDate?: string;
}
```

### UserStats

```typescript
interface UserStats {
  followers: number;
  following: number;
  posts: number;
}
```

### UserProfileAction

```typescript
interface UserProfileAction {
  onFollow?: () => void;
  onMessage?: () => void;
  onEditProfile?: () => void;
  onFollowersClick?: () => void;
  onFollowingClick?: () => void;
  onPostsClick?: () => void;
}
```

## 🎨 Features

### ✅ Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Flexible layout that reflows on smaller screens
- Touch-friendly buttons and interactive elements

### ✅ Accessibility (WCAG 2.1 AA Compliant)
- Semantic HTML structure
- ARIA labels for screen readers
- Keyboard navigation support
- Focus indicators on all interactive elements
- Proper heading hierarchy
- Alt text for images

### ✅ TypeScript Support
- Fully typed props and interfaces
- Type-safe action handlers
- IntelliSense support

### ✅ Smart Features
- Number formatting (1.2K, 2.5M)
- Conditional rendering based on user type
- Dynamic follow/unfollow states
- External link handling with security (noopener noreferrer)
- Lazy loading for images

## 🚀 Usage Examples

### Basic Usage

```tsx
import { UserProfileCard } from './components/common';
import { UserProfile } from './types/user';

const user: UserProfile = {
  id: '1',
  name: 'John Doe',
  username: 'johndoe',
  avatarUrl: 'https://example.com/avatar.jpg',
  bio: 'Software Developer | Tech Enthusiast',
  stats: {
    followers: 1234,
    following: 567,
    posts: 89,
  },
  isFollowing: false,
  isOwnProfile: false,
};

function MyComponent() {
  return <UserProfileCard user={user} />;
}
```

### With Actions

```tsx
function MyComponent() {
  const handleFollow = () => {
    console.log('Follow clicked');
  };

  const handleMessage = () => {
    console.log('Message clicked');
  };

  return (
    <UserProfileCard
      user={user}
      actions={{
        onFollow: handleFollow,
        onMessage: handleMessage,
        onFollowersClick: () => console.log('View followers'),
        onFollowingClick: () => console.log('View following'),
        onPostsClick: () => console.log('View posts'),
      }}
    />
  );
}
```

### Own Profile (Edit Mode)

```tsx
const ownUser: UserProfile = {
  ...user,
  isOwnProfile: true,
};

function MyProfile() {
  const handleEditProfile = () => {
    console.log('Edit profile clicked');
  };

  return (
    <UserProfileCard
      user={ownUser}
      actions={{
        onEditProfile: handleEditProfile,
      }}
    />
  );
}
```

### With All Optional Fields

```tsx
const completeUser: UserProfile = {
  id: '1',
  name: 'Jane Smith',
  username: 'janesmith',
  avatarUrl: 'https://example.com/avatar.jpg',
  bio: 'Designer & Developer | Creating beautiful experiences',
  stats: {
    followers: 12500,
    following: 432,
    posts: 156,
  },
  isFollowing: true,
  isOwnProfile: false,
  website: 'https://janesmith.com',
  location: 'San Francisco, CA',
  joinedDate: 'March 2022',
};

<UserProfileCard user={completeUser} actions={actions} />
```

## 🎯 Accessibility Features

### Screen Reader Support
- All images have descriptive alt text
- ARIA labels for interactive elements
- ARIA pressed state for follow button
- Semantic HTML elements (article, nav, etc.)

### Keyboard Navigation
- All buttons are focusable
- Visible focus indicators
- Tab order follows visual flow
- Enter/Space to activate buttons

### Visual Accessibility
- High contrast text and backgrounds
- Focus ring with offset for visibility
- Sufficient touch target sizes (44x44px minimum)
- Color is not the only indicator of state

## 🎨 Customization

### Styling
The component uses Tailwind CSS utility classes. You can customize by:

1. **Modifying the component directly**
   - Edit colors, spacing, and typography in the component file

2. **Extending Tailwind config**
   - Add custom colors or spacing in `tailwind.config.js`

3. **Adding custom classes**
   - Pass additional classes via className prop (Avatar component)

### Example Customization

```tsx
// Custom gradient for header
// Edit in UserProfileCard.tsx
<div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 h-32" />

// Custom avatar border
<Avatar
  src={user.avatarUrl}
  alt={user.name}
  size="2xl"
  className="border-4 border-purple-500 shadow-2xl"
/>
```

## 📱 Responsive Breakpoints

- **Mobile (< 640px)**: Single column, stacked layout
- **Tablet (640px - 1024px)**: Optimized spacing, side-by-side elements
- **Desktop (> 1024px)**: Full layout with maximum width constraints

## 🔧 Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Type Checking
```bash
tsc --noEmit
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please follow the project's code style and include tests for new features.
