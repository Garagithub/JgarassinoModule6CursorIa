// Task management types

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'cancelled';

export interface Task {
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
  progress?: number; // 0-100
}

export interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
}

export interface DashboardStats {
  tasks: TaskStats;
  completionRate: number;
  productivity: number;
  teamMembers: number;
}
