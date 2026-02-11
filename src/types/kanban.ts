// Kanban board types

export type KanbanStatus = 'todo' | 'in-progress' | 'done';

export type KanbanPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  status: KanbanStatus;
  priority: KanbanPriority;
  assignee: {
    id: string;
    name: string;
    avatar: string;
  };
  dueDate: string;
  tags?: string[];
  subtasks?: {
    total: number;
    completed: number;
  };
  attachments?: number;
  comments?: number;
}

export interface KanbanColumn {
  id: KanbanStatus;
  title: string;
  tasks: KanbanTask[];
  color: string;
}
