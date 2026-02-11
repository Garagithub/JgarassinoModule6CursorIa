import React from 'react';
import type { Activity } from '../../types/team';

interface ActivityFeedProps {
  activities: Activity[];
  maxItems?: number;
}

const activityIcons = {
  task_created: '📝',
  task_completed: '✅',
  task_updated: '🔄',
  comment_added: '💬',
  member_joined: '👋',
};

const activityColors = {
  task_created: 'text-blue-600 dark:text-blue-400',
  task_completed: 'text-green-600 dark:text-green-400',
  task_updated: 'text-orange-600 dark:text-orange-400',
  comment_added: 'text-purple-600 dark:text-purple-400',
  member_joined: 'text-pink-600 dark:text-pink-400',
};

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, maxItems = 10 }) => {
  const displayedActivities = activities.slice(0, maxItems);

  const getTimeAgo = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-4">
      {displayedActivities.map((activity) => (
        <div
          key={activity.id}
          className="flex items-start space-x-3 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/30 p-2 rounded-lg transition-colors"
        >
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={activity.user.avatar}
              alt={activity.user.name}
              className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-600"
            />
            <span
              className="absolute -bottom-1 -right-1 text-lg"
              role="img"
              aria-label={activity.type.replace('_', ' ')}
            >
              {activityIcons[activity.type]}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 dark:text-white">
              <span className="font-semibold">{activity.user.name}</span>{' '}
              <span className={activityColors[activity.type]}>{activity.message}</span>
              {activity.taskTitle && (
                <span className="font-medium"> "{activity.taskTitle}"</span>
              )}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {getTimeAgo(activity.timestamp)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
