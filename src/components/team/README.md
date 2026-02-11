# Team Collaboration Components

A collection of React components designed for building team collaboration dashboards and project management interfaces.

## Components Overview

### 1. TeamMemberCard
**Purpose**: Display team member profile with status and statistics

**Key Features**:
- Real-time status indicator (online/offline/away)
- Role badge (owner/admin/member)
- Task count and completion rate
- Avatar with status dot
- Click to view full profile

**Use Cases**:
- Team directory
- Project team listings
- Member selection interfaces
- Status monitoring

### 2. ProjectCard
**Purpose**: Display project information with progress tracking

**Key Features**:
- Color-coded status badges
- Animated progress bar
- Task completion metrics
- Team member avatars
- Due date tracking with overdue warnings
- View details action

**Use Cases**:
- Project dashboards
- Portfolio views
- Project selection
- Progress monitoring

### 3. ActivityFeed
**Purpose**: Real-time activity stream for team actions

**Key Features**:
- Auto-formatted timestamps
- Activity type icons
- User avatars
- Color-coded activities
- Task title linking
- Chronological ordering

**Activity Types**:
- `task_created` - New task creation
- `task_completed` - Task completion
- `task_updated` - Task modifications
- `comment_added` - Comments and discussions
- `member_joined` - Team member additions

**Use Cases**:
- Dashboard activity feeds
- Project timelines
- Notification centers
- Team activity monitoring

### 4. ProgressChart
**Purpose**: Visualize task distribution with horizontal bar charts

**Key Features**:
- Animated progress bars
- Color-coded categories
- Percentage calculations
- Total summary display
- Accessible with ARIA attributes

**Use Cases**:
- Task status distribution
- Progress tracking
- Workload visualization
- Performance metrics

### 5. QuickActions
**Purpose**: Provide quick access to common team actions

**Key Features**:
- Color-themed buttons
- Custom icons support
- Grid layout (responsive)
- Hover animations
- Keyboard accessible

**Common Actions**:
- Create new task
- Start sprint
- Add team member
- Create project
- Generate report
- Schedule meeting

**Use Cases**:
- Dashboard action panels
- Command palettes
- Workflow shortcuts
- Admin panels

## Installation

These components are part of the CursorFront project and require:

```bash
npm install react react-dom
npm install -D typescript @types/react @types/react-dom
npm install -D tailwindcss postcss autoprefixer
```

## Usage Examples

### Basic Team Dashboard

```tsx
import React from 'react';
import { TeamMemberCard } from './components/team/TeamMemberCard';
import { ProjectCard } from './components/team/ProjectCard';
import { ActivityFeed } from './components/team/ActivityFeed';
import { ProgressChart } from './components/team/ProgressChart';
import { QuickActions } from './components/team/QuickActions';

const MyDashboard: React.FC = () => {
  // Sample data
  const teamMembers = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://example.com/avatar.jpg',
      role: 'admin',
      status: 'online',
      tasksCount: 5,
      completionRate: 80,
    },
  ];

  const projects = [
    {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete overhaul',
      status: 'active',
      progress: 67,
      dueDate: '2026-03-15',
      teamMembers: ['1'],
      taskCount: 24,
      completedTasks: 16,
    },
  ];

  const activities = [
    {
      id: '1',
      type: 'task_completed',
      user: { name: 'John Doe', avatar: 'avatar.jpg' },
      message: 'completed',
      taskTitle: 'Setup database',
      timestamp: new Date().toISOString(),
    },
  ];

  const chartData = [
    { label: 'To Do', value: 10, color: 'bg-gray-400' },
    { label: 'In Progress', value: 5, color: 'bg-blue-500' },
    { label: 'Done', value: 15, color: 'bg-green-500' },
  ];

  const actions = [
    {
      id: '1',
      label: 'Create Task',
      icon: '➕',
      onClick: () => console.log('Create task'),
      color: 'blue',
    },
  ];

  return (
    <div className="p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          <QuickActions actions={actions} />
          
          <div className="grid grid-cols-2 gap-4">
            {projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                teamMembers={teamMembers}
              />
            ))}
          </div>

          <ProgressChart
            title="Task Distribution"
            data={chartData}
          />

          <div className="grid grid-cols-2 gap-4">
            {teamMembers.map(member => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <ActivityFeed activities={activities} />
          </div>
        </div>
      </div>
    </div>
  );
};
```

### Team Members Grid

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {teamMembers.map(member => (
    <TeamMemberCard
      key={member.id}
      member={member}
      onClick={(member) => {
        // Navigate to member profile
        router.push(`/team/${member.id}`);
      }}
    />
  ))}
</div>
```

### Project Portfolio

```tsx
<div className="space-y-6">
  <h1 className="text-3xl font-bold">Active Projects</h1>
  
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {projects.filter(p => p.status === 'active').map(project => (
      <ProjectCard
        key={project.id}
        project={project}
        teamMembers={allMembers}
        onViewDetails={(project) => {
          setSelectedProject(project);
          setShowModal(true);
        }}
      />
    ))}
  </div>
</div>
```

### Activity Timeline

```tsx
<div className="max-w-2xl mx-auto">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold">Team Activity</h2>
    <button className="text-blue-600 hover:underline">
      View All
    </button>
  </div>
  
  <ActivityFeed
    activities={allActivities}
    maxItems={20}
  />
</div>
```

### Progress Dashboard

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <ProgressChart
    title="Sprint Progress"
    data={[
      { label: 'Backlog', value: 12, color: 'bg-gray-400' },
      { label: 'To Do', value: 8, color: 'bg-blue-400' },
      { label: 'In Progress', value: 5, color: 'bg-yellow-500' },
      { label: 'Done', value: 15, color: 'bg-green-500' },
    ]}
  />
  
  <ProgressChart
    title="Bug Status"
    data={[
      { label: 'Open', value: 7, color: 'bg-red-500' },
      { label: 'In Progress', value: 3, color: 'bg-orange-500' },
      { label: 'Resolved', value: 12, color: 'bg-green-500' },
    ]}
  />
</div>
```

### Command Palette

```tsx
<div className="fixed bottom-8 right-8">
  <QuickActions
    actions={[
      {
        id: '1',
        label: 'New Task',
        icon: <PlusIcon />,
        onClick: () => openCreateTaskModal(),
        color: 'blue',
      },
      {
        id: '2',
        label: 'Sprint',
        icon: <RocketIcon />,
        onClick: () => openSprintModal(),
        color: 'green',
      },
      {
        id: '3',
        label: 'Invite',
        icon: <UserPlusIcon />,
        onClick: () => openInviteModal(),
        color: 'purple',
      },
      {
        id: '4',
        label: 'Report',
        icon: <ChartIcon />,
        onClick: () => generateReport(),
        color: 'orange',
      },
    ]}
  />
</div>
```

## Styling and Theming

All components use Tailwind CSS utility classes and support dark mode:

```tsx
// Light mode: bg-white text-gray-900
// Dark mode: dark:bg-gray-800 dark:text-white
```

### Custom Colors

To customize colors, update your Tailwind configuration:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#3B82F6',
          secondary: '#10B981',
          accent: '#8B5CF6',
        },
      },
    },
  },
};
```

Then use in components:

```tsx
<div className="bg-brand-primary text-white">
  Custom branded button
</div>
```

## Accessibility

All components follow WCAG 2.1 AA guidelines:

- **Keyboard Navigation**: Full keyboard support
- **ARIA Labels**: Descriptive labels for screen readers
- **Focus Indicators**: Visible focus rings
- **Color Contrast**: Minimum 4.5:1 contrast ratio
- **Semantic HTML**: Proper element usage

### Example ARIA Usage

```tsx
// TeamMemberCard
<button aria-label={`View ${member.name}'s profile`}>
  {/* Card content */}
</button>

// ProgressChart
<div
  role="progressbar"
  aria-valuenow={value}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label={`${label}: ${value}`}
/>
```

## Performance Tips

### 1. Memoization

```tsx
const MemoizedTeamMemberCard = React.memo(TeamMemberCard);
```

### 2. Virtual Scrolling

For long lists, use `react-window`:

```tsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={activities.length}
  itemSize={80}
>
  {({ index, style }) => (
    <div style={style}>
      <ActivityItem activity={activities[index]} />
    </div>
  )}
</FixedSizeList>
```

### 3. Lazy Loading Images

```tsx
<img
  src={member.avatar}
  alt={member.name}
  loading="lazy"
/>
```

### 4. Code Splitting

```tsx
const TeamDashboard = React.lazy(() => import('./pages/TeamDashboard'));

<Suspense fallback={<Loading />}>
  <TeamDashboard />
</Suspense>
```

## TypeScript Support

All components are fully typed:

```tsx
import type { TeamMember, Project, Activity } from '../types/team';

interface MyComponentProps {
  members: TeamMember[];
  projects: Project[];
  activities: Activity[];
}
```

## Testing

### Unit Tests

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { TeamMemberCard } from './TeamMemberCard';

describe('TeamMemberCard', () => {
  const mockMember = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'avatar.jpg',
    role: 'member',
    status: 'online',
    tasksCount: 5,
    completionRate: 80,
  };

  it('renders member information', () => {
    render(<TeamMemberCard member={mockMember} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<TeamMemberCard member={mockMember} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledWith(mockMember);
  });
});
```

### Integration Tests

```tsx
describe('TeamDashboard', () => {
  it('displays all team members', () => {
    render(<TeamDashboard />);
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('filters projects by status', () => {
    render(<TeamDashboard />);
    const activeProjects = screen.getAllByText('ACTIVE');
    expect(activeProjects).toHaveLength(2);
  });
});
```

## Real-time Updates

Integrate with WebSockets for live updates:

```tsx
import { useEffect } from 'react';
import { io } from 'socket.io-client';

const TeamDashboard: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const socket = io('ws://localhost:3000');

    socket.on('activity:new', (activity: Activity) => {
      setActivities(prev => [activity, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return <ActivityFeed activities={activities} />;
};
```

## Best Practices

1. **Always provide unique keys** when mapping components
2. **Use TypeScript types** for type safety
3. **Implement error boundaries** for production
4. **Optimize images** (use WebP, lazy loading)
5. **Test on real devices** for responsive design
6. **Follow accessibility guidelines** (keyboard nav, ARIA)
7. **Use semantic HTML** (`<article>`, `<section>`, `<nav>`)
8. **Implement loading states** for async operations
9. **Handle edge cases** (empty states, errors)
10. **Document component APIs** clearly

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS 14+, Android Chrome 90+

## Contributing

When adding new components:

1. Follow existing naming conventions
2. Add TypeScript types in `/types/team.ts`
3. Include comprehensive documentation
4. Add unit tests
5. Test accessibility
6. Verify dark mode support
7. Check responsive behavior

## License

MIT License - See LICENSE file for details
