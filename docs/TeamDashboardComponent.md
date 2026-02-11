# Team Collaboration Dashboard

A comprehensive team collaboration dashboard that integrates project management, team member tracking, activity feeds, progress charts, and quick actions into a cohesive interface.

## Overview

The Team Dashboard provides a complete view of team activities, projects, and progress. It features:
- Real-time activity feed
- Project cards with progress tracking
- Team member profiles with status indicators
- Task distribution charts
- Quick action buttons
- Responsive design for all screen sizes
- Dark mode support

## Components

### 1. TeamMemberCard

Displays individual team member information with status indicators.

```tsx
import { TeamMemberCard } from '../components/team/TeamMemberCard';

<TeamMemberCard
  member={{
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    avatar: 'https://example.com/avatar.jpg',
    role: 'owner',
    status: 'online',
    tasksCount: 12,
    completionRate: 85,
  }}
  onClick={(member) => console.log('View profile', member)}
/>
```

**Props:**
- `member`: TeamMember object
  - `id`: Unique identifier
  - `name`: Member's full name
  - `email`: Email address
  - `avatar`: Avatar image URL
  - `role`: 'owner' | 'admin' | 'member'
  - `status`: 'online' | 'offline' | 'away'
  - `tasksCount`: Number of assigned tasks
  - `completionRate`: Completion percentage (0-100)
- `onClick?`: Callback when card is clicked

**Features:**
- Status indicator with color coding (green=online, yellow=away, gray=offline)
- Role badge
- Task count and completion rate display
- Hover effects
- Responsive layout

### 2. ProjectCard

Displays project information with progress tracking and team members.

```tsx
import { ProjectCard } from '../components/team/ProjectCard';

<ProjectCard
  project={{
    id: '1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website',
    status: 'active',
    progress: 67,
    dueDate: '2026-03-15',
    teamMembers: ['1', '2', '3'],
    taskCount: 24,
    completedTasks: 16,
  }}
  teamMembers={allTeamMembers}
  onViewDetails={(project) => console.log('View project', project)}
/>
```

**Props:**
- `project`: Project object
  - `id`: Unique identifier
  - `name`: Project name
  - `description`: Brief description
  - `status`: 'active' | 'on-hold' | 'completed'
  - `progress`: Progress percentage (0-100)
  - `dueDate`: ISO date string
  - `teamMembers`: Array of member IDs
  - `taskCount`: Total number of tasks
  - `completedTasks`: Number of completed tasks
- `teamMembers`: Array of all team members
- `onViewDetails?`: Callback when "View Details" is clicked

**Features:**
- Color-coded status badges
- Animated progress bar
- Team member avatars (shows first 5, +N for additional)
- Overdue warning indicator
- Task completion ratio
- Responsive card layout

### 3. ActivityFeed

Displays recent team activities in chronological order.

```tsx
import { ActivityFeed } from '../components/team/ActivityFeed';

<ActivityFeed
  activities={[
    {
      id: '1',
      type: 'task_completed',
      user: {
        name: 'James Wilson',
        avatar: 'https://example.com/avatar.jpg',
      },
      message: 'completed',
      taskTitle: 'User authentication flow',
      timestamp: new Date().toISOString(),
    },
  ]}
  maxItems={10}
/>
```

**Props:**
- `activities`: Array of Activity objects
  - `id`: Unique identifier
  - `type`: 'task_created' | 'task_completed' | 'task_updated' | 'comment_added' | 'member_joined'
  - `user`: Object with `name` and `avatar`
  - `message`: Activity description
  - `taskTitle?`: Optional task title
  - `timestamp`: ISO date string
- `maxItems?`: Maximum number of activities to display (default: 10)

**Features:**
- Auto-formatted timestamps (e.g., "5m ago", "2h ago", "3d ago")
- Activity type icons (emoji-based)
- Color-coded activity types
- User avatars
- Hover effects
- Responsive layout

### 4. ProgressChart

Displays task distribution with horizontal bar chart.

```tsx
import { ProgressChart } from '../components/team/ProgressChart';

<ProgressChart
  title="Task Distribution"
  data={[
    { label: 'To Do', value: 24, color: 'bg-gray-400' },
    { label: 'In Progress', value: 18, color: 'bg-blue-500' },
    { label: 'Review', value: 12, color: 'bg-yellow-500' },
    { label: 'Completed', value: 32, color: 'bg-green-500' },
  ]}
  total={86}
/>
```

**Props:**
- `title`: Chart title
- `data`: Array of chart data
  - `label`: Category name
  - `value`: Numeric value
  - `color`: Tailwind color class
- `total?`: Optional total value (auto-calculated if not provided)

**Features:**
- Animated progress bars
- Percentage calculations
- Color-coded categories
- Total summary
- ARIA attributes for accessibility
- Responsive layout

### 5. QuickActions

Displays quick action buttons for common tasks.

```tsx
import { QuickActions } from '../components/team/QuickActions';

<QuickActions
  actions={[
    {
      id: '1',
      label: 'Create Task',
      icon: '➕',
      onClick: () => console.log('Create task'),
      color: 'blue',
    },
    {
      id: '2',
      label: 'Start Sprint',
      icon: '🚀',
      onClick: () => console.log('Start sprint'),
      color: 'green',
    },
  ]}
/>
```

**Props:**
- `actions`: Array of action objects
  - `id`: Unique identifier
  - `label`: Button label
  - `icon`: React node (typically emoji or SVG)
  - `onClick`: Click handler function
  - `color`: 'blue' | 'green' | 'purple' | 'orange'

**Features:**
- Color-themed buttons
- Hover and active animations
- Grid layout (2 columns mobile, 4 columns desktop)
- Focus states
- Accessible labels

## Main Dashboard Layout

The Team Dashboard uses a responsive 3-column layout:

1. **Left Column (2/3 width on large screens)**
   - Active Projects grid
   - Task Distribution chart
   - Team Members grid

2. **Right Column (1/3 width on large screens)**
   - Recent Activity feed (sticky)
   - Completed Projects list

3. **Header**
   - Team logo/branding
   - Dark mode toggle
   - Notification bell

4. **Overview Section**
   - 4 stat widgets showing key metrics
   - Trend indicators

5. **Quick Actions Section**
   - 4 action buttons in grid layout

## State Management

The dashboard uses React's built-in state management with `useState`:

```tsx
const [teamMembers] = useState<TeamMember[]>([...]);
const [projects] = useState<Project[]>([...]);
const [activities] = useState<Activity[]>([...]);
```

For production apps, consider:
- Context API for global state
- Redux/Zustand for complex state
- React Query for server state
- Real-time updates with WebSockets

## Responsive Behavior

### Mobile (<768px)
- Single column layout
- Stacked components
- 2-column quick actions grid
- Collapsed navigation

### Tablet (768-1024px)
- 2-column grid for projects
- 2-column team members
- Preserved right sidebar

### Desktop (>1024px)
- 3-column main grid
- 2-column projects
- 4-column quick actions
- Sticky activity feed

## Dark Mode

All components support dark mode through Tailwind's `dark:` prefix:

```css
bg-white dark:bg-gray-800
text-gray-900 dark:text-white
border-gray-200 dark:border-gray-700
```

Toggle dark mode using the `useDarkMode` hook:

```tsx
const { isDark, toggle } = useDarkMode();
```

## Accessibility Features

- **ARIA Labels**: All interactive elements have descriptive labels
- **Keyboard Navigation**: Full keyboard support
- **Focus Indicators**: Visible focus rings on all focusable elements
- **Semantic HTML**: Proper use of `<article>`, `<section>`, `<nav>`
- **Screen Reader Support**: Status announcements and role attributes
- **Color Contrast**: WCAG 2.1 AA compliant

## Integration Example

```tsx
import React from 'react';
import { TeamDashboard } from './pages/TeamDashboard';

function App() {
  return <TeamDashboard />;
}
```

## API Integration

To connect with a real API:

```tsx
import { useEffect, useState } from 'react';

const TeamDashboard: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/team-members')
      .then(res => res.json())
      .then(data => {
        setTeamMembers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  // Render dashboard with real data
};
```

## Performance Optimization

1. **Lazy Loading**: Load images and avatars lazily
2. **Virtualization**: Use `react-window` for long activity feeds
3. **Memoization**: Memoize expensive calculations
4. **Code Splitting**: Split components with `React.lazy()`

```tsx
const TeamDashboard = React.lazy(() => import('./pages/TeamDashboard'));
```

## Customization

### Theme Colors

Customize colors in `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
      },
    },
  },
};
```

### Component Styling

All components accept standard className props and can be extended:

```tsx
<TeamMemberCard
  member={member}
  className="custom-styles"
/>
```

## Testing

Example test for TeamMemberCard:

```tsx
import { render, screen } from '@testing-library/react';
import { TeamMemberCard } from './TeamMemberCard';

test('displays team member information', () => {
  const member = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'avatar.jpg',
    role: 'member',
    status: 'online',
    tasksCount: 5,
    completionRate: 80,
  };

  render(<TeamMemberCard member={member} />);
  
  expect(screen.getByText('John Doe')).toBeInTheDocument();
  expect(screen.getByText('john@example.com')).toBeInTheDocument();
  expect(screen.getByText('5 tasks')).toBeInTheDocument();
});
```

## Future Enhancements

- Real-time collaboration with WebSockets
- Drag-and-drop task management
- Calendar view integration
- Time tracking features
- File sharing and attachments
- Team chat integration
- Mobile app
- Advanced filtering and search
- Export reports (PDF/CSV)
- Custom dashboard layouts

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 14+, Chrome Android 90+

## License

MIT License - See LICENSE file for details
