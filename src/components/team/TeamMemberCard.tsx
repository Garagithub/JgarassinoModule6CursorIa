import React from 'react';
import type { TeamMember } from '../../types/team';

interface TeamMemberCardProps {
  member: TeamMember;
  onClick?: (member: TeamMember) => void;
}

const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  away: 'bg-yellow-500',
};

const statusLabels = {
  online: 'Online',
  offline: 'Offline',
  away: 'Away',
};

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, onClick }) => {
  return (
    <button
      onClick={() => onClick?.(member)}
      className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all w-full text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label={`View ${member.name}'s profile`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-12 h-12 rounded-full border-2 border-gray-200 dark:border-gray-600"
        />
        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${statusColors[member.status]}`}
          aria-label={statusLabels[member.status]}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
            {member.name}
          </p>
          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
            {member.role}
          </span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 truncate">
          {member.email}
        </p>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-600 dark:text-gray-400">
            {member.tasksCount} tasks
          </span>
          <span className="text-green-600 dark:text-green-400 font-medium">
            {member.completionRate}% complete
          </span>
        </div>
      </div>
    </button>
  );
};
