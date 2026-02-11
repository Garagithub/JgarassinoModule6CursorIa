# Task Management Dashboard Documentation

A comprehensive, responsive dashboard for task management applications with dark mode support and full accessibility.

## 📦 Components

### 1. TaskDashboard (Main Layout)

The complete dashboard page bringing together all components.

**Location:** `src/pages/TaskDashboard.tsx`

### 2. Sidebar

Collapsible sidebar navigation with responsive behavior.

**Location:** `src/components/dashboard/Sidebar.tsx`

#### Props

```typescript
interface SidebarProps {
  isOpen: boolean;          // Open/closed state
  onClose: () => void;      // Close handler (mobile)
  items: SidebarItem[];     // Navigation items
}

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;           // Optional notification badge
  active?: boolean;         // Currently active page
}
```

### 3. DashboardHeader

Top header with user menu, notifications, and dark mode toggle.

**Location:** `src/components/dashboard/DashboardHeader.tsx`

#### Props

```typescript
interface DashboardHeaderProps {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  isDark: boolean;
  onToggleDark: () => void;
  onMenuToggle: () => void;  // Toggle sidebar (mobile)
}
```

### 4. TaskCard

Individual task card with status, priority, and progress.

**Location:** `src/components/dashboard/TaskCard.tsx`

#### Props

```typescript
interface TaskCardProps {
  task: Task;
  onStatusChange?: (taskId: string, status: Task['status']) => void;
  onDelete?: (taskId: string) => void;
}
```

### 5. StatWidget

Statistics widget for displaying metrics.

**Location:** `src/components/dashboard/StatWidget.tsx`

#### Props

```typescript
interface StatWidgetProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;          // Percentage change
    isPositive: boolean;    // Up or down trend
  };
  color?: 'blue' | 'green' | 'purple' | 'orange';
}
```

## 📝 Type Definitions

### Task

```typescript
type TaskPriority = 'low' | 'medium' | 'high';
type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'cancelled';

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignee?: {
    name: string;
    avatar: string;
  };
  tags?: string[];
  progress?: number;        // 0-100
}
```

### TaskStats

```typescript
interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
}
```

## 🎨 Features

### ✅ Layout Features
- **Responsive Sidebar**: Collapsible on mobile, persistent on desktop
- **Overlay Navigation**: Mobile overlay with smooth animations
- **Grid Layout**: Adaptive grid for stats and tasks
- **Sticky Header**: Fixed top header with user controls
- **Responsive Breakpoints**: Mobile, tablet, desktop optimized

### ✅ Dark Mode
- **System Preference**: Detects OS dark mode setting
- **Manual Toggle**: Switch between light/dark themes
- **Persistent**: Saves preference to localStorage
- **Smooth Transitions**: Color changes with CSS transitions
- **Full Coverage**: All components support dark mode

### ✅ Task Management
- **Task Cards**: Display with status, priority, progress
- **Color Coding**: Priority levels (low/medium/high)
- **Status Badges**: Visual status indicators
- **Progress Bars**: Task completion percentage
- **Assignee Display**: User avatars and names
- **Tags Support**: Categorization labels
- **Due Dates**: With overdue highlighting
- **Delete Functionality**: Remove tasks with confirmation

### ✅ Statistics Dashboard
- **4 Key Metrics**: Total, in progress, completed, overdue
- **Trend Indicators**: Up/down arrows with percentages
- **Color Coded**: Different colors for each stat type
- **Responsive Grid**: 1-2-4 column layout
- **Icon Support**: Visual indicators for each stat

### ✅ Accessibility (WCAG 2.1 AA)
- ✓ Semantic HTML throughout
- ✓ ARIA labels on all interactive elements
- ✓ Keyboard navigation support
- ✓ Focus indicators
- ✓ Screen reader friendly
- ✓ Color contrast ratios met
- ✓ Touch targets 44x44px
- ✓ Role attributes for components

## 🚀 Usage Examples

### Basic Usage

```tsx
import { TaskDashboard } from './pages/TaskDashboard';

function App() {
  return <TaskDashboard />;
}
```

### Custom Sidebar Items

```tsx
const sidebarItems: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    active: true,
    icon: <DashboardIcon />,
  },
  {
    id: 'tasks',
    label: 'My Tasks',
    href: '/tasks',
    badge: 5,
    icon: <TasksIcon />,
  },
];

<Sidebar
  isOpen={isSidebarOpen}
  onClose={() => setIsSidebarOpen(false)}
  items={sidebarItems}
/>
```

### Task Card Usage

```tsx
const task: Task = {
  id: '1',
  title: 'Design landing page',
  description: 'Create a modern landing page',
  status: 'in-progress',
  priority: 'high',
  dueDate: '2026-02-15',
  assignee: {
    name: 'John Doe',
    avatar: 'https://example.com/avatar.jpg',
  },
  tags: ['Design', 'UI/UX'],
  progress: 65,
};

<TaskCard
  task={task}
  onDelete={(id) => handleDelete(id)}
/>
```

### Statistics Widget

```tsx
<StatWidget
  title="Total Tasks"
  value={25}
  icon={<TaskIcon />}
  color="blue"
  trend={{ value: 12, isPositive: true }}
/>
```

### Dark Mode Hook

```tsx
import { useDarkMode } from './hooks/useDarkMode';

function MyComponent() {
  const { isDark, toggle } = useDarkMode();

  return (
    <button onClick={toggle}>
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

## 📱 Responsive Breakpoints

### Mobile (< 768px)
- Sidebar hidden by default
- Hamburger menu visible
- Single column stats grid
- Single column task grid
- Overlay sidebar when open
- Full-width components

### Tablet (768px - 1024px)
- Sidebar collapsible
- 2 column stats grid
- 2 column task grid
- Touch-optimized interactions

### Desktop (≥ 1024px)
- Sidebar always visible
- 4 column stats grid
- 3 column task grid
- Hover effects enabled
- Optimal spacing

## 🌓 Dark Mode Implementation

### Color Scheme

**Light Mode:**
- Background: Gray-50
- Cards: White
- Text: Gray-900
- Borders: Gray-200

**Dark Mode:**
- Background: Gray-900
- Cards: Gray-800
- Text: White
- Borders: Gray-700

### Using Dark Mode Classes

```tsx
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

### Hook Usage

```tsx
const { isDark, toggle } = useDarkMode();

// isDark: boolean - current theme state
// toggle: () => void - switch themes
```

### Persistence

Dark mode preference is automatically saved to localStorage and persists across sessions.

## ♿ Accessibility Features

### Keyboard Navigation
- **Tab**: Navigate through interactive elements
- **Enter/Space**: Activate buttons
- **Escape**: Close sidebar on mobile
- Focus indicators on all interactive elements

### Screen Readers
- All images have alt text
- Buttons have aria-labels
- Navigation has aria-current
- Progress bars have aria-valuenow
- Sections have proper headings

### ARIA Attributes
- `aria-label` for icon-only buttons
- `aria-current="page"` for active nav items
- `aria-expanded` for collapsible elements
- `role="navigation"` for sidebar
- `role="article"` for task cards
- `role="progressbar"` for progress bars

## 🎯 Component Features

### Sidebar Features
- Logo and brand name
- Navigation items with icons
- Badge notifications
- Active state highlighting
- New task button
- Responsive collapse
- Mobile overlay
- Smooth animations

### Header Features
- Page title with greeting
- Dark mode toggle
- Notifications bell
- User dropdown menu
- Mobile menu toggle
- Avatar display
- Profile menu items

### Task Card Features
- Title and description
- Status and priority badges
- Progress bar (0-100%)
- Tags/categories
- Due date with overdue indicator
- Assignee avatar and name
- Delete button
- Responsive layout
- Dark mode support

### Stat Widget Features
- Icon display
- Metric title
- Large value display
- Trend indicator (up/down)
- Percentage change
- Color variants
- Hover effects

## 🔧 Customization

### Colors

Modify in components:

```tsx
// Priority colors
const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

// Status colors
const statusColors = {
  todo: 'bg-gray-100 text-gray-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
};
```

### Layout

```tsx
// Stats grid columns
className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"

// Task grid columns
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
```

### Sidebar Width

```tsx
// Default: 16rem (64)
className="w-64"

// Change to custom width
className="w-72" // 18rem
```

## 🎯 Best Practices

1. **Task Organization**: Keep tasks categorized with tags
2. **Priority Management**: Use high priority sparingly
3. **Progress Tracking**: Update progress regularly
4. **Due Dates**: Set realistic deadlines
5. **Assignees**: Clearly assign responsibilities
6. **Dark Mode**: Respect user preferences
7. **Mobile UX**: Test on actual devices
8. **Performance**: Lazy load task lists for large datasets

## 🔧 Development

### File Structure
```
src/
├── components/dashboard/
│   ├── Sidebar.tsx
│   ├── DashboardHeader.tsx
│   ├── TaskCard.tsx
│   └── StatWidget.tsx
├── hooks/
│   └── useDarkMode.ts
├── types/
│   └── task.ts
└── pages/
    └── TaskDashboard.tsx
```

### Dependencies
- React 18+
- TypeScript
- Tailwind CSS with dark mode

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Please ensure:
- TypeScript types are complete
- Dark mode support maintained
- Accessibility standards met
- Responsive design tested
- Code follows project style
