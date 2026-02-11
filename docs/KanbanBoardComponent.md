# Kanban Board Component Documentation

Complete implementation guide for the drag-and-drop Kanban board system.

## Quick Start

```tsx
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import type { KanbanTask } from '../types/kanban';

const MyPage = () => {
  const tasks: KanbanTask[] = [
    {
      id: 'task-1',
      title: 'Design landing page',
      description: 'Create mockups for new landing page',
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
    },
  ];

  return (
    <KanbanBoard
      initialTasks={tasks}
      onTaskClick={(task) => console.log('Task clicked:', task)}
      onTaskMove={(taskId, newStatus) => {
        console.log(`Task ${taskId} moved to ${newStatus}`);
      }}
    />
  );
};
```

## Component Architecture

### Component Hierarchy

```
KanbanBoard (Container)
├── Board Header (Stats & Filters)
├── KanbanColumn (×3: Todo, In Progress, Done)
│   ├── Column Header (Title & Add Button)
│   ├── Drop Zone
│   └── KanbanCard (×N: Task Cards)
│       ├── Priority Badge
│       ├── Tags
│       ├── Title & Description
│       ├── Subtasks Progress
│       ├── Assignee Info
│       ├── Due Date
│       └── Metadata (Attachments, Comments)
├── Instructions Panel
└── Progress Bar
```

## API Reference

### KanbanBoard Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `initialTasks` | `KanbanTask[]` | Yes | Array of tasks to display |
| `onTaskClick` | `(task: KanbanTask) => void` | No | Callback when task is clicked |
| `onTaskMove` | `(taskId: string, newStatus: KanbanStatus) => void` | No | Callback when task status changes |

### KanbanTask Interface

```typescript
interface KanbanTask {
  id: string;                    // Unique identifier
  title: string;                 // Task title (required)
  description?: string;          // Optional description
  status: KanbanStatus;          // 'todo' | 'in-progress' | 'done'
  priority: KanbanPriority;      // 'low' | 'medium' | 'high' | 'urgent'
  assignee: {                    // Person assigned to task
    id: string;
    name: string;
    avatar: string;              // Avatar image URL
  };
  dueDate: string;               // ISO date string
  tags?: string[];               // Optional tags array
  subtasks?: {                   // Optional subtasks tracking
    total: number;
    completed: number;
  };
  attachments?: number;          // Number of attachments
  comments?: number;             // Number of comments
}
```

## Features

### 1. Drag and Drop

**How it works:**
- Click and hold any task card to start dragging
- Drag over a column to highlight it
- Release to drop the task
- Task automatically updates its status

**Visual Feedback:**
- Dragged card becomes semi-transparent
- Target column shows blue highlight
- Drop indicator appears when hovering

**Implementation:**
```typescript
const handleTaskDrop = (taskId: string, newStatus: KanbanStatus) => {
  // Update local state
  setTasks(prev =>
    prev.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    )
  );
  
  // Notify parent component
  onTaskMove?.(taskId, newStatus);
};
```

### 2. Priority System

| Priority | Badge Color | Icon | Typical Use |
|----------|------------|------|-------------|
| **Urgent** | Red | 🔥 | Bugs, critical issues, blockers |
| **High** | Orange | ⬆️ | Important features, deadlines |
| **Medium** | Blue | ➡️ | Standard tasks |
| **Low** | Gray | ⬇️ | Nice-to-have, improvements |

### 3. Due Date Intelligence

The board automatically formats and color-codes due dates:

```typescript
// Overdue tasks (red)
dueDate < today → "Overdue" (red text)

// Today (orange)
dueDate === today → "Today" (orange text)

// Tomorrow (orange)  
dueDate === tomorrow → "Tomorrow" (orange text)

// Soon (2-3 days, orange)
dueDate in 2-3 days → "Mar 15" (orange text)

// Future (4+ days, gray)
dueDate > 3 days → "Mar 15" (gray text)
```

### 4. Filtering

Built-in filter dropdown with three options:

1. **All Tasks** - Show all tasks
2. **High Priority** - Show only high and urgent priority tasks
3. **My Tasks** - Show tasks assigned to current user

```tsx
// Filtering is handled internally
<select value={filter} onChange={handleFilterChange}>
  <option value="all">All Tasks</option>
  <option value="high-priority">High Priority</option>
  <option value="my-tasks">My Tasks</option>
</select>
```

### 5. Progress Tracking

**Column-level:**
- Task count badge in each column header
- Visual distribution across columns

**Board-level:**
- Total tasks count
- In Progress count (blue)
- Completed count (green)
- High Priority count (red)
- Overall progress bar with percentage

### 6. Subtasks

Tasks can have subtasks with progress tracking:

```typescript
subtasks: {
  total: 10,       // Total subtasks
  completed: 7     // Completed subtasks
}
// Displays: "7/10" with 70% progress bar
```

Visual representation:
- Small progress bar under task description
- "Subtasks" label with ratio
- Blue progress bar

### 7. Tags

Tasks can have multiple tags:
- First 2 tags displayed in full
- Additional tags shown as "+N"
- Purple colored badges
- Responsive text sizing

```typescript
tags: ['Design', 'Marketing', 'Priority', 'Q1']
// Displays: "Design" "Marketing" "+2"
```

### 8. Metadata

Additional task information:
- **Attachments** (📎): Number of attached files
- **Comments** (💬): Number of comments/discussions

Displayed at bottom of card in gray text.

## Styling

### Color Scheme

**Light Mode:**
```css
Background: #F9FAFB (gray-50)
Card: #FFFFFF (white)
Text: #111827 (gray-900)
Border: #E5E7EB (gray-200)
```

**Dark Mode:**
```css
Background: #111827 (gray-900)
Card: #1F2937 (gray-800)
Text: #FFFFFF (white)
Border: #374151 (gray-700)
```

### Column Colors

```typescript
const columnColors = {
  'todo': 'bg-gray-500',      // Gray theme
  'in-progress': 'bg-blue-500',  // Blue theme
  'done': 'bg-green-500'      // Green theme
};
```

### Priority Colors

Priority badges use semantic colors:
```typescript
const priorityColors = {
  low: 'bg-gray-100 dark:bg-gray-700',
  medium: 'bg-blue-100 dark:bg-blue-900/30',
  high: 'bg-orange-100 dark:bg-orange-900/30',
  urgent: 'bg-red-100 dark:bg-red-900/30'
};
```

## Responsive Behavior

### Mobile (<768px)
- Single column layout (vertical stack)
- Full-width cards
- Touch-optimized drag targets
- Simplified filters (dropdown only)

### Tablet (768-1024px)
- 2-column grid layout
- Horizontal scroll for 3rd column if needed
- Full feature set

### Desktop (>1024px)
- 3-column side-by-side layout
- Optimal card width (~350px)
- All features enabled

## Integration Patterns

### With API

```typescript
const TaskBoard = () => {
  const [tasks, setTasks] = useState<KanbanTask[]>([]);

  useEffect(() => {
    // Fetch initial tasks
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const handleTaskMove = async (taskId: string, newStatus: string) => {
    // Optimistic update
    setTasks(prev =>
      prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
    );

    // Update backend
    try {
      await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      // Revert on error
      console.error('Failed to update task:', error);
    }
  };

  return (
    <KanbanBoard
      initialTasks={tasks}
      onTaskMove={handleTaskMove}
    />
  );
};
```

### With State Management (Redux)

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { selectTasks, updateTaskStatus } from './store/tasksSlice';

const TaskBoard = () => {
  const tasks = useSelector(selectTasks);
  const dispatch = useDispatch();

  return (
    <KanbanBoard
      initialTasks={tasks}
      onTaskMove={(taskId, newStatus) => {
        dispatch(updateTaskStatus({ taskId, newStatus }));
      }}
      onTaskClick={(task) => {
        dispatch(openTaskModal(task));
      }}
    />
  );
};
```

### With Modal for Task Details

```typescript
const TaskBoard = () => {
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);

  return (
    <>
      <KanbanBoard
        initialTasks={tasks}
        onTaskClick={(task) => setSelectedTask(task)}
      />

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={(updatedTask) => {
            // Update task in list
            setTasks(prev =>
              prev.map(t => t.id === updatedTask.id ? updatedTask : t)
            );
          }}
        />
      )}
    </>
  );
};
```

## Accessibility

### Keyboard Support
- **Tab**: Navigate between cards
- **Enter/Space**: Open task details
- **Arrow Keys**: Navigate within columns
- **Escape**: Cancel drag operation

### Screen Reader Support
- Column regions announced
- Task status announced
- Priority level announced
- Due date warnings announced
- Progress updates announced

### ARIA Attributes
```tsx
// Task cards
<article
  role="button"
  tabIndex={0}
  aria-label={`Task: ${task.title}. Priority: ${task.priority}. Due: ${dueDate}`}
>

// Columns
<div
  role="region"
  aria-label={`${columnTitle} column with ${taskCount} tasks`}
>

// Progress bars
<div
  role="progressbar"
  aria-valuenow={completed}
  aria-valuemin={0}
  aria-valuemax={total}
  aria-label={`${completed} of ${total} subtasks completed`}
>
```

## Performance Tips

1. **Memoize components** for large task lists
2. **Virtual scrolling** for 100+ tasks per column
3. **Lazy load images** for avatars and attachments
4. **Debounce** API calls during drag operations
5. **Optimistic updates** for better UX

## Common Use Cases

### 1. Software Development Team
```typescript
const devTasks = [
  { status: 'todo', priority: 'high', tags: ['Bug', 'Critical'] },
  { status: 'in-progress', priority: 'medium', tags: ['Feature', 'Sprint-5'] },
  { status: 'done', priority: 'low', tags: ['Documentation'] },
];
```

### 2. Marketing Campaign
```typescript
const marketingTasks = [
  { status: 'todo', priority: 'urgent', tags: ['Social Media', 'Q1'] },
  { status: 'in-progress', priority: 'high', tags: ['Content', 'Blog'] },
  { status: 'done', priority: 'medium', tags: ['Email', 'Campaign'] },
];
```

### 3. Product Launch
```typescript
const productTasks = [
  { status: 'todo', priority: 'high', tags: ['Design', 'UI/UX'] },
  { status: 'in-progress', priority: 'urgent', tags: ['Development', 'API'] },
  { status: 'done', priority: 'medium', tags: ['Testing', 'QA'] },
];
```

## Troubleshooting

### Task not moving
- Check `onTaskMove` callback is properly connected
- Verify task IDs are unique
- Ensure status values match type definition

### Drag not working
- Confirm `draggable` attribute is set
- Check for conflicting CSS (user-select, pointer-events)
- Test in different browsers

### Performance issues
- Implement virtual scrolling for large lists
- Memoize components
- Reduce re-renders with proper key props

## Browser Support

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS 14+)
- **Mobile browsers**: Limited drag-and-drop support on touch devices

For better mobile support, consider using libraries like:
- `react-beautiful-dnd`
- `dnd-kit`
- `react-sortable-hoc`

## License

MIT License
