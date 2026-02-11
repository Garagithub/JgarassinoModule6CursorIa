// Team collaboration types

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'owner' | 'admin' | 'member';
  status: 'online' | 'offline' | 'away';
  tasksCount: number;
  completionRate: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'on-hold' | 'completed';
  progress: number;
  dueDate: string;
  teamMembers: string[]; // Array of team member IDs
  taskCount: number;
  completedTasks: number;
}

export interface Activity {
  id: string;
  type: 'task_created' | 'task_completed' | 'task_updated' | 'comment_added' | 'member_joined';
  user: {
    name: string;
    avatar: string;
  };
  message: string;
  timestamp: string;
  taskId?: string;
  taskTitle?: string;
}

export interface TeamStats {
  totalMembers: number;
  activeProjects: number;
  completedTasksThisWeek: number;
  overallProgress: number;
}
