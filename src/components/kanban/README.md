# Kanban Board Components

A complete drag-and-drop Kanban board implementation with TypeScript and Tailwind CSS, featuring task cards with assignees, due dates, priority labels, and full dark mode support.

## Components Overview

### 1. KanbanBoard (Main Container)
The main component that orchestrates the entire Kanban board experience.

**Features:**
- Three columns: To Do, In Progress, Done
- Task filtering (All Tasks, High Priority, My Tasks)
- Overall progress tracking
- Task statistics display
- Drag-and-drop task management
- Add new task button

**Usage:**
```tsx
import { KanbanBoard } from './components/kanban/KanbanBoard';

<KanbanBoard
  initialTasks={tasks}
  onTaskClick={(task) => console.log('Task clicked:', task)}
  onTaskMove={(taskId, newStatus) => console.log('Task moved:', taskId, newStatus)}
/>
```

**Props:**
- `initialTasks`: Array of KanbanTask objects
- `onTaskClick?`: Callback when task card is clicked
- `onTaskMove?`: Callback when task is moved to new status

### 2. KanbanColumn
Individual column component representing a status (Todo, In Progress, Done).

**Features:**
- Column header with task count
- Add task button
- Drag-and-drop zone
- Empty state with instructions
- Visual drop indicator
- Auto-scrolling for long task lists

**Usage:**
```tsx
import { KanbanColumn } from './components/kanban/KanbanColumn';

<KanbanColumn
  id="todo"
  title="To Do"
  tasks={todoTasks}
  color="bg-gray-500"
  onTaskClick={(task) => console.log('Task clicked:', task)}
  onDrop={(taskId, newStatus) => console.log('Dropped:', taskId, newStatus)}
/>
```

**Props:**
- `id`: Column status identifier ('todo' | 'in-progress' | 'done')
- `title`: Column display title
- `tasks`: Array of tasks for this column
- `color`: Tailwind color class for column theme
- `onTaskClick?`: Callback for task clicks
- `onDrop?`: Callback for drag-and-drop events

### 3. KanbanCard
Individual task card component with rich information display.

**Features:**
- Priority badge with color coding (low/medium/high/urgent)
- Priority icons (⬇️ ➡️ ⬆️ 🔥)
- Task title and description
- Tags (up to 2 visible, +N for more)
- Subtasks progress bar
- Assignee avatar and name
- Due date with overdue warnings
- Attachments and comments count
- Drag handle indicator
- Dragging visual feedback

**Usage:**
```tsx
import { KanbanCard } from './components/kanban/KanbanCard';

<KanbanCard
  task={{
    id: 'task-1',
    title: 'Design new landing page',
    description: 'Create mockups and prototypes',
    status: 'todo',
    priority: 'high',
    assignee: {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://example.com/avatar.jpg',
    },
    dueDate: '2026-03-15T00:00:00.000Z',
    tags: ['Design', 'Marketing'],
    subtasks: { total: 5, completed: 2 },
    attachments: 3,
    comments: 7,
  }}
  onDragStart={(task) => console.log('Drag started:', task)}
  onDragEnd={() => console.log('Drag ended')}
  onClick={(task) => console.log('Task clicked:', task)}
/>
```

**Props:**
- `task`: KanbanTask object with all task details
- `onDragStart?`: Callback when drag begins
- `onDragEnd?`: Callback when drag ends
- `onClick?`: Callback when card is clicked

## TypeScript Types

### KanbanTask
```typescript
interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: {
    id: string;
    name: string;
    avatar: string;
  };
  dueDate: string; // ISO date string
  tags?: string[];
  subtasks?: {
    total: number;
    completed: number;
  };
  attachments?: number;
  comments?: number;
}
```

### Priority System

| Priority | Color | Icon | Use Case |
|----------|-------|------|----------|
| **Low** | Gray | ⬇️ | Nice-to-have tasks, future improvements |
| **Medium** | Blue | ➡️ | Standard tasks, normal priority |
| **High** | Orange | ⬆️ | Important tasks, should be done soon |
| **Urgent** | Red | 🔥 | Critical tasks, immediate attention required |

## Features in Detail

### Drag and Drop

The Kanban board implements HTML5 drag-and-drop API:

1. **Dragging a Task:**
   - Click and hold on any task card
   - Visual feedback: card becomes slightly transparent
   - Drag indicator appears

2. **Dropping a Task:**
   - Hover over target column
   - Column highlights with blue border
   - Release to drop
   - Task automatically updates status

3. **Events:**
   ```typescript
   // When task starts dragging
   onDragStart={(task) => {
     console.log('Started dragging:', task.id);
   }}

   // When task is dropped
   onDrop={(taskId, newStatus) => {
     // Update backend
     updateTaskStatus(taskId, newStatus);
   }}
   ```

### Filtering

Built-in filter options:
- **All Tasks**: Show all tasks across all columns
- **High Priority**: Only show high and urgent priority tasks
- **My Tasks**: Show tasks assigned to current user (requires user context)

```tsx
// Filter is managed internally
<KanbanBoard
  initialTasks={allTasks}
  // Filter dropdown automatically included
/>
```

### Due Date Handling

The board intelligently displays due dates:

| Condition | Display | Color |
|-----------|---------|-------|
| **Past due** | "Overdue" | Red |
| **Today** | "Today" | Orange |
| **Tomorrow** | "Tomorrow" | Orange |
| **2-3 days** | "Mar 15" | Orange |
| **4+ days** | "Mar 15" | Gray |

```typescript
// Automatically calculated in KanbanCard
const isOverdue = new Date(task.dueDate) < new Date();
const daysUntilDue = Math.ceil(
  (new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
);
```

### Subtasks Progress

Visual progress bar for tasks with subtasks:

```typescript
task: {
  // ...other properties
  subtasks: {
    total: 10,      // Total number of subtasks
    completed: 7    // Number completed
  }
}

// Displays: "7/10" with 70% progress bar
```

### Tags System

Tags are displayed with truncation:
- First 2 tags shown in full
- Additional tags shown as "+N"
- Color: Purple by default

```typescript
task: {
  tags: ['Design', 'Marketing', 'Priority', 'Q1']
  // Displays: "Design" "Marketing" "+2"
}
```

## Styling and Theming

### Dark Mode

All components fully support dark mode:

```tsx
// Light mode
bg-white text-gray-900 border-gray-200

// Dark mode
dark:bg-gray-800 dark:text-white dark:border-gray-700
```

Dark mode is automatically detected via the `useDarkMode` hook.

### Custom Colors

Priority colors can be customized:

```typescript
const priorityColors: Record<KanbanPriority, string> = {
  low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  urgent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};
```

Column colors:

```typescript
const columns = [
  { id: 'todo', color: 'bg-gray-500' },
  { id: 'in-progress', color: 'bg-blue-500' },
  { id: 'done', color: 'bg-green-500' },
];
```

## Responsive Design

### Mobile (<768px)
- Single column layout (vertical scrolling)
- Full-width cards
- Simplified drag-and-drop
- Touch-friendly targets (min 44px)

### Tablet (768-1024px)
- 2-column grid
- Side-scrolling for 3rd column

### Desktop (>1024px)
- Full 3-column grid
- Side-by-side view
- Optimal drag distances

## Accessibility

### Keyboard Navigation
- Cards are focusable with `tabIndex={0}`
- ARIA labels on all interactive elements
- Drag operations announced to screen readers

### ARIA Attributes
```tsx
<article
  role="button"
  tabIndex={0}
  aria-label={`Task: ${task.title}`}
>
  {/* Card content */}
</article>

<div
  role="region"
  aria-label={`${title} column`}
>
  {/* Column content */}
</div>

<div
  role="progressbar"
  aria-valuenow={completed}
  aria-valuemin={0}
  aria-valuemax={total}
>
  {/* Progress bar */}
</div>
```

### Screen Reader Support
- Task status announced
- Priority level announced
- Due date warnings announced
- Progress updates announced

## Integration Examples

### With React Query

```tsx
import { useQuery, useMutation } from '@tanstack/react-query';

const TaskBoard = () => {
  const { data: tasks } = useQuery(['tasks'], fetchTasks);
  
  const updateTask = useMutation(
    (data: { id: string; status: string }) =>
      api.updateTask(data.id, data.status)
  );

  return (
    <KanbanBoard
      initialTasks={tasks || []}
      onTaskMove={(taskId, newStatus) => {
        updateTask.mutate({ id: taskId, status: newStatus });
      }}
    />
  );
};
```

### With Context API

```tsx
import { useTaskContext } from './context/TaskContext';

const TaskBoard = () => {
  const { tasks, moveTask } = useTaskContext();

  return (
    <KanbanBoard
      initialTasks={tasks}
      onTaskMove={moveTask}
    />
  );
};
```

### With Redux

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { selectTasks, moveTask } from './store/tasksSlice';

const TaskBoard = () => {
  const tasks = useSelector(selectTasks);
  const dispatch = useDispatch();

  return (
    <KanbanBoard
      initialTasks={tasks}
      onTaskMove={(taskId, newStatus) => {
        dispatch(moveTask({ taskId, newStatus }));
      }}
    />
  );
};
```

## Advanced Features

### Real-time Updates

Integrate with WebSockets:

```tsx
import { useEffect } from 'react';
import { io } from 'socket.io-client';

const TaskBoard = () => {
  const [tasks, setTasks] = useState<KanbanTask[]>([]);

  useEffect(() => {
    const socket = io('ws://localhost:3000');

    socket.on('task:updated', (updatedTask: KanbanTask) => {
      setTasks(prev =>
        prev.map(t => t.id === updatedTask.id ? updatedTask : t)
      );
    });

    return () => socket.disconnect();
  }, []);

  return <KanbanBoard initialTasks={tasks} />;
};
```

### Optimistic Updates

```tsx
const handleTaskMove = async (taskId: string, newStatus: string) => {
  // Update UI immediately
  setTasks(prev =>
    prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
  );

  try {
    // Update backend
    await api.updateTask(taskId, { status: newStatus });
  } catch (error) {
    // Revert on error
    setTasks(prev =>
      prev.map(t => t.id === taskId ? { ...t, status: t.originalStatus } : t)
    );
  }
};
```

### Persistence

Save board state to localStorage:

```tsx
useEffect(() => {
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}, [tasks]);

// Load on mount
useEffect(() => {
  const saved = localStorage.getItem('kanban-tasks');
  if (saved) setTasks(JSON.parse(saved));
}, []);
```

## Testing

### Unit Tests

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { KanbanCard } from './KanbanCard';

describe('KanbanCard', () => {
  const mockTask = {
    id: 'task-1',
    title: 'Test Task',
    status: 'todo',
    priority: 'high',
    assignee: { id: '1', name: 'John', avatar: 'avatar.jpg' },
    dueDate: new Date().toISOString(),
  };

  it('renders task information', () => {
    render(<KanbanCard task={mockTask} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<KanbanCard task={mockTask} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledWith(mockTask);
  });

  it('shows overdue warning', () => {
    const overdueTask = {
      ...mockTask,
      dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    };
    
    render(<KanbanCard task={overdueTask} />);
    expect(screen.getByText('Overdue')).toBeInTheDocument();
  });
});
```

### E2E Tests (Playwright)

```typescript
test('drag and drop task between columns', async ({ page }) => {
  await page.goto('/kanban');

  // Drag task from Todo to In Progress
  const task = page.locator('[data-task-id="task-1"]');
  const inProgressColumn = page.locator('[data-column="in-progress"]');

  await task.dragTo(inProgressColumn);

  // Verify task moved
  await expect(inProgressColumn.locator('[data-task-id="task-1"]')).toBeVisible();
});
```

## Performance Optimization

### Memoization

```tsx
import { memo } from 'react';

export const KanbanCard = memo<KanbanCardProps>(
  ({ task, ...props }) => {
    // Component implementation
  },
  (prev, next) => prev.task.id === next.task.id
);
```

### Virtual Scrolling

For boards with 100+ tasks:

```tsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={tasks.length}
  itemSize={120}
>
  {({ index, style }) => (
    <div style={style}>
      <KanbanCard task={tasks[index]} />
    </div>
  )}
</FixedSizeList>
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS 14+, Android Chrome 90+

## Known Limitations

1. **Drag-and-drop on mobile**: HTML5 drag-and-drop has limited mobile support. Consider using a library like `react-beautiful-dnd` or `dnd-kit` for better mobile support.

2. **Nested scrolling**: Deep nesting of scrollable containers can cause issues. Keep column heights reasonable.

3. **Large datasets**: Rendering 1000+ tasks can cause performance issues. Implement virtual scrolling or pagination.

## Future Enhancements

- Swimlanes (group by assignee, priority, etc.)
- Custom columns
- Task templates
- Bulk operations
- Archive/restore tasks
- Task dependencies
- Time tracking
- Sprint planning
- Burndown charts

## License

MIT License - See LICENSE file for details
