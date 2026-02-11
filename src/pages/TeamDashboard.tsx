import React, { useState } from 'react';
import { TeamMemberCard } from '../components/team/TeamMemberCard';
import { ProjectCard } from '../components/team/ProjectCard';
import { ActivityFeed } from '../components/team/ActivityFeed';
import { ProgressChart } from '../components/team/ProgressChart';
import { QuickActions } from '../components/team/QuickActions';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { StatWidget } from '../components/dashboard/StatWidget';
import type { TeamMember, Project, Activity, TeamStats } from '../types/team';
import type { KanbanTask } from '../types/kanban';

export const TeamDashboard: React.FC = () => {

  // Sample data - in a real app, this would come from an API
  const [teamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      role: 'owner',
      status: 'online',
      tasksCount: 12,
      completionRate: 85,
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.c@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      role: 'admin',
      status: 'online',
      tasksCount: 8,
      completionRate: 92,
    },
    {
      id: '3',
      name: 'Emma Davis',
      email: 'emma.d@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      role: 'member',
      status: 'away',
      tasksCount: 15,
      completionRate: 78,
    },
    {
      id: '4',
      name: 'James Wilson',
      email: 'james.w@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      role: 'member',
      status: 'online',
      tasksCount: 10,
      completionRate: 95,
    },
    {
      id: '5',
      name: 'Lisa Anderson',
      email: 'lisa.a@company.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      role: 'member',
      status: 'offline',
      tasksCount: 6,
      completionRate: 88,
    },
  ]);

  const [projects] = useState<Project[]>([
    {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete overhaul of the company website with modern UI/UX',
      status: 'active',
      progress: 67,
      dueDate: '2026-03-15',
      teamMembers: ['1', '2', '3'],
      taskCount: 24,
      completedTasks: 16,
    },
    {
      id: '2',
      name: 'Mobile App Launch',
      description: 'Develop and launch iOS and Android applications',
      status: 'active',
      progress: 45,
      dueDate: '2026-04-20',
      teamMembers: ['2', '3', '4', '5'],
      taskCount: 32,
      completedTasks: 14,
    },
    {
      id: '3',
      name: 'Q1 Marketing Campaign',
      description: 'Social media and content marketing for Q1 goals',
      status: 'completed',
      progress: 100,
      dueDate: '2026-02-28',
      teamMembers: ['1', '4'],
      taskCount: 18,
      completedTasks: 18,
    },
    {
      id: '4',
      name: 'API Integration',
      description: 'Integrate third-party APIs for enhanced functionality',
      status: 'on-hold',
      progress: 30,
      dueDate: '2026-05-10',
      teamMembers: ['2', '5'],
      taskCount: 12,
      completedTasks: 4,
    },
  ]);

  const [activities] = useState<Activity[]>([
    {
      id: '1',
      type: 'task_completed',
      user: {
        name: 'James Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      },
      message: 'completed',
      taskTitle: 'User authentication flow',
      timestamp: new Date(Date.now() - 300000).toISOString(), // 5 min ago
    },
    {
      id: '2',
      type: 'comment_added',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      },
      message: 'commented on',
      taskTitle: 'Design system updates',
      timestamp: new Date(Date.now() - 1200000).toISOString(), // 20 min ago
    },
    {
      id: '3',
      type: 'task_created',
      user: {
        name: 'Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      message: 'created new task',
      taskTitle: 'Database optimization',
      timestamp: new Date(Date.now() - 2400000).toISOString(), // 40 min ago
    },
    {
      id: '4',
      type: 'task_updated',
      user: {
        name: 'Emma Davis',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      },
      message: 'updated',
      taskTitle: 'API documentation',
      timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    },
    {
      id: '5',
      type: 'member_joined',
      user: {
        name: 'Lisa Anderson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      },
      message: 'joined the project',
      timestamp: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
    },
    {
      id: '6',
      type: 'task_completed',
      user: {
        name: 'Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      message: 'completed',
      taskTitle: 'Code review process',
      timestamp: new Date(Date.now() - 10800000).toISOString(), // 3 hours ago
    },
  ]);

  const teamStats: TeamStats = {
    totalMembers: teamMembers.length,
    activeProjects: projects.filter(p => p.status === 'active').length,
    completedTasksThisWeek: 28,
    overallProgress: Math.round(
      projects.reduce((sum, p) => sum + p.progress, 0) / projects.length
    ),
  };

  const taskStatusData = [
    { label: 'To Do', value: 24, color: 'bg-gray-400' },
    { label: 'In Progress', value: 18, color: 'bg-blue-500' },
    { label: 'Review', value: 12, color: 'bg-yellow-500' },
    { label: 'Completed', value: 32, color: 'bg-green-500' },
  ];

  const quickActions = [
    {
      id: '1',
      label: 'Create Task',
      icon: '➕',
      onClick: () => alert('Create new task'),
      color: 'blue' as const,
    },
    {
      id: '2',
      label: 'Start Sprint',
      icon: '🚀',
      onClick: () => alert('Start new sprint'),
      color: 'green' as const,
    },
    {
      id: '3',
      label: 'Add Member',
      icon: '👥',
      onClick: () => alert('Invite team member'),
      color: 'purple' as const,
    },
    {
      id: '4',
      label: 'New Project',
      icon: '📁',
      onClick: () => alert('Create new project'),
      color: 'orange' as const,
    },
  ];

  // Kanban Tasks Data
  const [kanbanTasks] = useState<KanbanTask[]>([
    {
      id: 'task-1',
      title: 'Design new landing page',
      description: 'Create mockups and prototypes for the new marketing landing page',
      status: 'todo',
      priority: 'high',
      assignee: {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      },
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Design', 'Marketing'],
      subtasks: { total: 5, completed: 2 },
      attachments: 3,
      comments: 7,
    },
    {
      id: 'task-2',
      title: 'Fix authentication bug',
      description: 'Users are unable to log in with social auth providers',
      status: 'todo',
      priority: 'urgent',
      assignee: {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Bug', 'Auth'],
      comments: 12,
    },
    {
      id: 'task-3',
      title: 'Update documentation',
      description: 'Add API documentation for new endpoints',
      status: 'todo',
      priority: 'low',
      assignee: {
        id: '3',
        name: 'Emma Davis',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      },
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Documentation'],
      subtasks: { total: 8, completed: 3 },
    },
    {
      id: 'task-4',
      title: 'Implement dark mode',
      description: 'Add dark mode support across all components',
      status: 'in-progress',
      priority: 'medium',
      assignee: {
        id: '4',
        name: 'James Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      },
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Feature', 'UI'],
      subtasks: { total: 10, completed: 7 },
      attachments: 2,
      comments: 5,
    },
    {
      id: 'task-5',
      title: 'Optimize database queries',
      description: 'Improve performance of slow queries identified in monitoring',
      status: 'in-progress',
      priority: 'high',
      assignee: {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      },
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Performance', 'Backend'],
      subtasks: { total: 4, completed: 2 },
      comments: 8,
    },
    {
      id: 'task-6',
      title: 'Setup CI/CD pipeline',
      description: 'Configure automated testing and deployment',
      status: 'in-progress',
      priority: 'medium',
      assignee: {
        id: '5',
        name: 'Lisa Anderson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      },
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['DevOps'],
      attachments: 5,
      comments: 3,
    },
    {
      id: 'task-7',
      title: 'User onboarding flow',
      description: 'Design and implement guided onboarding for new users',
      status: 'done',
      priority: 'high',
      assignee: {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      },
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Feature', 'UX'],
      subtasks: { total: 6, completed: 6 },
      attachments: 8,
      comments: 15,
    },
    {
      id: 'task-8',
      title: 'Email notification system',
      description: 'Build email templates and notification triggers',
      status: 'done',
      priority: 'medium',
      assignee: {
        id: '3',
        name: 'Emma Davis',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      },
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['Feature', 'Backend'],
      subtasks: { total: 7, completed: 7 },
      comments: 4,
    },
    {
      id: 'task-9',
      title: 'Mobile responsive design',
      description: 'Ensure all pages work perfectly on mobile devices',
      status: 'done',
      priority: 'high',
      assignee: {
        id: '4',
        name: 'James Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      },
      dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['UI', 'Mobile'],
      subtasks: { total: 12, completed: 12 },
      attachments: 4,
      comments: 9,
    },
  ]);

  const handleMemberClick = (member: TeamMember) => {
    alert(`View ${member.name}'s profile`);
  };

  const handleProjectDetails = (project: Project) => {
    alert(`View details for: ${project.name}`);
  };

  const handleTaskClick = (task: KanbanTask) => {
    alert(`View task details: ${task.title}`);
  };

  const handleTaskMove = (taskId: string, newStatus: string) => {
    console.log(`Task ${taskId} moved to ${newStatus}`);
    // In a real app, this would update the backend
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">TC</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Team Collaboration
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Project Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatWidget
              title="Team Members"
              value={teamStats.totalMembers.toString()}
              trend="up"
              trendValue="2"
              variant="blue"
            />
            <StatWidget
              title="Active Projects"
              value={teamStats.activeProjects.toString()}
              trend="neutral"
              trendValue="0"
              variant="green"
            />
            <StatWidget
              title="Tasks This Week"
              value={teamStats.completedTasksThisWeek.toString()}
              trend="up"
              trendValue="12"
              variant="purple"
            />
            <StatWidget
              title="Overall Progress"
              value={`${teamStats.overallProgress}%`}
              trend="up"
              trendValue="8"
              variant="orange"
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Quick Actions
          </h2>
          <QuickActions actions={quickActions} />
        </section>

        {/* Kanban Board */}
        <section className="mb-8">
          <KanbanBoard
            initialTasks={kanbanTasks}
            onTaskClick={handleTaskClick}
            onTaskMove={handleTaskMove}
          />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Projects and Team */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Projects */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Active Projects
                </h2>
                <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {projects.filter(p => p.status === 'active').map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    teamMembers={teamMembers}
                    onViewDetails={handleProjectDetails}
                  />
                ))}
              </div>
            </section>

            {/* Task Progress Chart */}
            <section>
              <ProgressChart
                title="Task Distribution"
                data={taskStatusData}
                total={taskStatusData.reduce((sum, item) => sum + item.value, 0)}
              />
            </section>

            {/* Team Members Grid */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Team Members
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {teamMembers.map((member) => (
                  <TeamMemberCard
                    key={member.id}
                    member={member}
                    onClick={handleMemberClick}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Activity Feed */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Recent Activity
                  </h2>
                  <button className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                    See all
                  </button>
                </div>
                <ActivityFeed activities={activities} maxItems={8} />
              </div>

              {/* Completed Projects */}
              <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Completed Projects
                </h3>
                <div className="space-y-3">
                  {projects.filter(p => p.status === 'completed').map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {project.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {project.completedTasks} tasks
                        </p>
                      </div>
                      <span className="text-green-600 dark:text-green-400 text-xl ml-3">
                        ✅
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
