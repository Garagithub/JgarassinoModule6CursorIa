import React, { useState } from 'react';
import type { KanbanTask, KanbanPriority } from '../../types/kanban';

interface KanbanCardProps {
  task: KanbanTask;
  onDragStart?: (task: KanbanTask) => void;
  onDragEnd?: () => void;
  onClick?: (task: KanbanTask) => void;
}

const priorityColors: Record<KanbanPriority, string> = {
  low: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  urgent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const priorityIcons: Record<KanbanPriority, string> = {
  low: '⬇️',
  medium: '➡️',
  high: '⬆️',
  urgent: '🔥',
};

export const KanbanCard: React.FC<KanbanCardProps> = ({
  task,
  onDragStart,
  onDragEnd,
  onClick,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);
    onDragStart?.(task);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd?.();
  };

  const isOverdue = new Date(task.dueDate) < new Date();
  const daysUntilDue = Math.ceil(
    (new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <article
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onClick?.(task)}
      className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700
        p-4 cursor-move hover:shadow-md transition-all
        ${isDragging ? 'opacity-50 scale-95' : 'opacity-100'}
        focus:outline-none focus:ring-2 focus:ring-blue-500
      `}
      role="button"
      tabIndex={0}
      aria-label={`Task: ${task.title}`}
    >
      {/* Header - Priority and Tags */}
      <div className="flex items-start justify-between mb-3">
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center space-x-1 ${
            priorityColors[task.priority]
          }`}
        >
          <span>{priorityIcons[task.priority]}</span>
          <span>{task.priority.toUpperCase()}</span>
        </span>

        {task.tags && task.tags.length > 0 && (
          <div className="flex items-center space-x-1">
            {task.tags.slice(0, 2).map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded"
              >
                {tag}
              </span>
            ))}
            {task.tags.length > 2 && (
              <span className="text-xs text-gray-500 dark:text-gray-400">
                +{task.tags.length - 2}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Task Title */}
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
        {task.title}
      </h3>

      {/* Task Description */}
      {task.description && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Subtasks Progress */}
      {task.subtasks && task.subtasks.total > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-600 dark:text-gray-400">Subtasks</span>
            <span className="text-gray-900 dark:text-white font-medium">
              {task.subtasks.completed}/{task.subtasks.total}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div
              className="bg-blue-600 h-1.5 rounded-full transition-all"
              style={{
                width: `${(task.subtasks.completed / task.subtasks.total) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Footer - Assignee and Due Date */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
        {/* Assignee */}
        <div className="flex items-center space-x-2">
          <img
            src={task.assignee.avatar}
            alt={task.assignee.name}
            className="w-6 h-6 rounded-full border-2 border-gray-200 dark:border-gray-600"
            title={task.assignee.name}
          />
          <span className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[100px]">
            {task.assignee.name}
          </span>
        </div>

        {/* Due Date */}
        <div
          className={`text-xs font-medium flex items-center space-x-1 ${
            isOverdue
              ? 'text-red-600 dark:text-red-400'
              : daysUntilDue <= 3
              ? 'text-orange-600 dark:text-orange-400'
              : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          <span>📅</span>
          <span>
            {isOverdue
              ? 'Overdue'
              : daysUntilDue === 0
              ? 'Today'
              : daysUntilDue === 1
              ? 'Tomorrow'
              : new Date(task.dueDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
          </span>
        </div>
      </div>

      {/* Additional Info - Attachments and Comments */}
      {(task.attachments || task.comments) && (
        <div className="flex items-center space-x-3 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          {task.attachments && task.attachments > 0 && (
            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
              <span>📎</span>
              <span>{task.attachments}</span>
            </div>
          )}
          {task.comments && task.comments > 0 && (
            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
              <span>💬</span>
              <span>{task.comments}</span>
            </div>
          )}
        </div>
      )}

      {/* Drag Indicator */}
      <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg
          className="w-4 h-4 text-gray-400"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </div>
    </article>
  );
};
