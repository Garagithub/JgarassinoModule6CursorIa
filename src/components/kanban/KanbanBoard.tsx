import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import type { KanbanTask, KanbanStatus, KanbanColumn as KanbanColumnType } from '../../types/kanban';

interface KanbanBoardProps {
  initialTasks: KanbanTask[];
  onTaskClick?: (task: KanbanTask) => void;
  onTaskMove?: (taskId: string, newStatus: KanbanStatus) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  initialTasks,
  onTaskClick,
  onTaskMove,
}) => {
  const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks);
  const [filter, setFilter] = useState<'all' | 'high-priority' | 'my-tasks'>('all');

  const columns: KanbanColumnType[] = [
    {
      id: 'todo',
      title: 'To Do',
      tasks: tasks.filter((t) => t.status === 'todo'),
      color: 'bg-gray-500',
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      tasks: tasks.filter((t) => t.status === 'in-progress'),
      color: 'bg-blue-500',
    },
    {
      id: 'done',
      title: 'Done',
      tasks: tasks.filter((t) => t.status === 'done'),
      color: 'bg-green-500',
    },
  ];

  const handleTaskDrop = (taskId: string, newStatus: KanbanStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    onTaskMove?.(taskId, newStatus);
  };

  const filteredColumns = columns.map((column) => ({
    ...column,
    tasks:
      filter === 'high-priority'
        ? column.tasks.filter((t) => t.priority === 'high' || t.priority === 'urgent')
        : filter === 'my-tasks'
        ? column.tasks.filter((t) => t.assignee.id === 'current-user') // Placeholder logic
        : column.tasks,
  }));

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'done').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress').length;
  const highPriorityTasks = tasks.filter(
    (t) => t.priority === 'high' || t.priority === 'urgent'
  ).length;

  return (
    <div className="space-y-6">
      {/* Board Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Kanban Board
          </h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span>
              <strong className="text-gray-900 dark:text-white">{totalTasks}</strong> Total
            </span>
            <span>•</span>
            <span>
              <strong className="text-blue-600 dark:text-blue-400">{inProgressTasks}</strong> In Progress
            </span>
            <span>•</span>
            <span>
              <strong className="text-green-600 dark:text-green-400">{completedTasks}</strong> Completed
            </span>
            {highPriorityTasks > 0 && (
              <>
                <span>•</span>
                <span>
                  <strong className="text-red-600 dark:text-red-400">{highPriorityTasks}</strong> High Priority
                </span>
              </>
            )}
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="flex items-center space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Filter tasks"
          >
            <option value="all">All Tasks</option>
            <option value="high-priority">High Priority</option>
            <option value="my-tasks">My Tasks</option>
          </select>

          <button
            onClick={() => alert('Add new task')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredColumns.map((column) => (
          <KanbanColumn
            key={column.id}
            id={column.id}
            title={column.title}
            tasks={column.tasks}
            color={column.color}
            onTaskClick={onTaskClick}
            onDrop={handleTaskDrop}
          />
        ))}
      </div>

      {/* Drag and Drop Instructions */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg
              className="w-5 h-5 text-blue-600 dark:text-blue-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
              Drag & Drop Enabled
            </h3>
            <p className="text-xs text-blue-800 dark:text-blue-400">
              Drag task cards between columns to update their status. The board will automatically
              save your changes. Click on a card to view details and edit.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Overall Progress
          </h3>
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`,
            }}
            role="progressbar"
            aria-valuenow={completedTasks}
            aria-valuemin={0}
            aria-valuemax={totalTasks}
          />
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
          <span>{completedTasks} completed</span>
          <span>{totalTasks - completedTasks} remaining</span>
        </div>
      </div>
    </div>
  );
};
