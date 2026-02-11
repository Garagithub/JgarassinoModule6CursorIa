import React from 'react';
import type { Project, TeamMember } from '../../types/team';

interface ProjectCardProps {
  project: Project;
  teamMembers: TeamMember[];
  onViewDetails?: (project: Project) => void;
}

const statusColors = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  'on-hold': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, teamMembers, onViewDetails }) => {
  const projectTeam = teamMembers.filter(m => project.teamMembers.includes(m.id));
  const isOverdue = new Date(project.dueDate) < new Date() && project.status !== 'completed';

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            {project.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {project.description}
          </p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColors[project.status]}`}>
          {project.status.replace('-', ' ').toUpperCase()}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-700 dark:text-gray-300 font-medium">Progress</span>
          <span className="text-gray-900 dark:text-white font-bold">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full transition-all ${
              project.progress === 100 ? 'bg-green-500' : 'bg-blue-600'
            }`}
            style={{ width: `${project.progress}%` }}
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-900 dark:text-white">{project.completedTasks}</span> / {project.taskCount} tasks
        </div>
        <div className={`text-sm ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
          {isOverdue && '⚠️ '}Due: {new Date(project.dueDate).toLocaleDateString()}
        </div>
      </div>

      {/* Team Avatars */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {projectTeam.slice(0, 5).map((member) => (
            <img
              key={member.id}
              src={member.avatar}
              alt={member.name}
              className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
              title={member.name}
            />
          ))}
          {projectTeam.length > 5 && (
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                +{projectTeam.length - 5}
              </span>
            </div>
          )}
        </div>

        {onViewDetails && (
          <button
            onClick={() => onViewDetails(project)}
            className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
          >
            View Details →
          </button>
        )}
      </div>
    </article>
  );
};
