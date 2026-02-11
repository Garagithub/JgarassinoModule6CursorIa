import React from 'react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

interface QuickActionsProps {
  actions: QuickAction[];
}

const colorClasses = {
  blue: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
  green: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
  purple: 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500',
  orange: 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500',
};

export const QuickActions: React.FC<QuickActionsProps> = ({ actions }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.onClick}
          className={`
            ${colorClasses[action.color]}
            text-white rounded-xl p-6 transition-all
            focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900
            transform hover:scale-105 active:scale-95
            shadow-md hover:shadow-lg
          `}
          aria-label={action.label}
        >
          <div className="flex flex-col items-center space-y-3">
            <div className="text-3xl">{action.icon}</div>
            <span className="text-sm font-semibold text-center">{action.label}</span>
          </div>
        </button>
      ))}
    </div>
  );
};
