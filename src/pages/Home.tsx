import React, { useState } from 'react';
import { Button } from '../components/common/Button';

export const Home: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Vite + React + TypeScript
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Styled with Tailwind CSS
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <div className="flex justify-center space-x-4">
            <img 
              src="/vite.svg" 
              alt="Vite logo" 
              className="h-24 w-24 hover:drop-shadow-lg transition-all"
            />
            <img 
              src="/src/assets/react.svg" 
              alt="React logo" 
              className="h-24 w-24 hover:drop-shadow-lg transition-all animate-spin-slow"
            />
          </div>

          <div className="space-y-4">
            <p className="text-2xl font-semibold text-gray-800">
              Count: {count}
            </p>
            <div className="flex justify-center space-x-3">
              <Button onClick={() => setCount(count + 1)}>
                Increment
              </Button>
              <Button variant="secondary" onClick={() => setCount(0)}>
                Reset
              </Button>
              <Button variant="outline" onClick={() => setCount(count - 1)}>
                Decrement
              </Button>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Edit <code className="bg-gray-100 px-2 py-1 rounded text-sm">src/pages/Home.tsx</code> and save to test HMR
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Structure</h2>
        <div className="space-y-2 text-sm font-mono text-gray-700">
          <div>📁 src/</div>
          <div className="ml-4">📁 components/</div>
          <div className="ml-8">📁 common/ - Reusable UI components</div>
          <div className="ml-8">📁 layout/ - Layout components</div>
          <div className="ml-4">📁 pages/ - Page components</div>
          <div className="ml-4">📁 hooks/ - Custom React hooks</div>
          <div className="ml-4">📁 utils/ - Utility functions</div>
          <div className="ml-4">📁 types/ - TypeScript type definitions</div>
        </div>
      </div>
    </div>
  );
};
