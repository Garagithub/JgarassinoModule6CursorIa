import React, { useState } from 'react';
import { KanbanCard } from './KanbanCard';
import type { KanbanTask, KanbanStatus } from '../../types/kanban';

interface KanbanColumnProps {
  id: KanbanStatus;
  title: string;
  tasks: KanbanTask[];
  color: string;
  onTaskClick?: (task: KanbanTask) => void;
  onDrop?: (taskId: string, newStatus: KanbanStatus) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  id,
  title,
  tasks,
  color,
  onTaskClick,
  onDrop,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggedTask, setDraggedTask] = useState<KanbanTask | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (draggedTask && draggedTask.status !== id) {
      onDrop?.(draggedTask.id, id);
    }
  };

  const handleTaskDragStart = (task: KanbanTask) => {
    setDraggedTask(task);
  };

  const handleTaskDragEnd = () => {
    setDraggedTask(null);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Column Header */}
      <div
        className={`flex items-center justify-between p-4 rounded-t-xl ${color} bg-opacity-10 dark:bg-opacity-20 border-b-2`}
        style={{ borderColor: `var(--${color})` }}
      >
        <div className="flex items-center space-x-2">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
          <span className="px-2 py-0.5 text-xs font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
            {tasks.length}
          </span>
        </div>

        <button
          onClick={() => alert(`Add new task to ${title}`)}
          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label={`Add task to ${title}`}
        >
          <svg
            className="w-5 h-5 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>

      {/* Column Content - Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          flex-1 p-4 space-y-3 overflow-y-auto min-h-[500px]
          bg-gray-50 dark:bg-gray-900/50 rounded-b-xl
          transition-all
          ${isDragOver ? 'bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-400' : ''}
        `}
        role="region"
        aria-label={`${title} column`}
      >
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <div className="w-16 h-16 mb-4 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              No tasks yet
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Drag tasks here or click + to add
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <KanbanCard
              key={task.id}
              task={task}
              onDragStart={handleTaskDragStart}
              onDragEnd={handleTaskDragEnd}
              onClick={onTaskClick}
            />
          ))
        )}

        {/* Drop Indicator */}
        {isDragOver && (
          <div className="border-2 border-dashed border-blue-400 dark:border-blue-600 rounded-lg p-8 bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Drop task here
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
