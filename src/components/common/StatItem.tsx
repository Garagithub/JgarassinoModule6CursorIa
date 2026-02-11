import React from 'react';

interface StatItemProps {
  label: string;
  value: number;
  onClick?: () => void;
}

const formatStatValue = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
};

export const StatItem: React.FC<StatItemProps> = ({ label, value, onClick }) => {
  const isClickable = !!onClick;

  const content = (
    <>
      <span className="text-2xl font-bold text-gray-900" aria-label={`${value} ${label}`}>
        {formatStatValue(value)}
      </span>
      <span className="text-sm text-gray-600 capitalize">{label}</span>
    </>
  );

  if (isClickable) {
    return (
      <button
        onClick={onClick}
        className="flex flex-col items-center hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={`View ${label}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center px-4 py-2">
      {content}
    </div>
  );
};
