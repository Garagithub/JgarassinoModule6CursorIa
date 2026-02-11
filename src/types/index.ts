// Common types used across the application

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

// Re-export all types
export * from './user';
export * from './product';
export * from './navigation';
export * from './task';
export * from './team';
export * from './kanban';
