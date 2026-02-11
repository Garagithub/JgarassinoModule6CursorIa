import React from 'react';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface ProgressChartProps {
  data: ChartData[];
  title: string;
  total?: number;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data, title, total }) => {
  const totalValue = total || data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{title}</h3>
      
      {/* Bar Chart */}
      <div className="space-y-4">
        {data.map((item) => {
          const percentage = totalValue > 0 ? (item.value / totalValue) * 100 : 0;
          
          return (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {item.value} ({percentage.toFixed(0)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: `${percentage}%` }}
                  role="progressbar"
                  aria-valuenow={item.value}
                  aria-valuemin={0}
                  aria-valuemax={totalValue}
                  aria-label={`${item.label}: ${item.value}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Total */}
      {total && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Total</span>
            <span className="text-lg font-bold text-gray-900 dark:text-white">{totalValue}</span>
          </div>
        </div>
      )}
    </div>
  );
};
