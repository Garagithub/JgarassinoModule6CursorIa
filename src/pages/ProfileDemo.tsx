import React, { useState } from 'react';
import { UserProfileCard } from '../components/common/UserProfileCard';
import type { UserProfile } from '../types/user';

export const ProfileDemo: React.FC = () => {
  // Sample user profiles demonstrating different scenarios
  const [users, setUsers] = useState<UserProfile[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      username: 'sarahjohnson',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: '🎨 Digital Artist & UI/UX Designer | Creating beautiful experiences | Coffee enthusiast ☕ | Based in San Francisco',
      stats: {
        followers: 12500,
        following: 432,
        posts: 89,
      },
      isFollowing: false,
      isOwnProfile: false,
      website: 'https://sarahjohnson.design',
      location: 'San Francisco, CA',
      joinedDate: 'March 2022',
    },
    {
      id: '2',
      name: 'Marcus Chen',
      username: 'marcuschen',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: '💻 Full-stack Developer | React & Node.js enthusiast | Open source contributor | Tech blogger | Building the future, one commit at a time',
      stats: {
        followers: 8934,
        following: 1243,
        posts: 234,
      },
      isFollowing: true,
      isOwnProfile: false,
      website: 'https://marcuschen.dev',
      location: 'Seattle, WA',
      joinedDate: 'January 2021',
    },
    {
      id: '3',
      name: 'Emma Rodriguez',
      username: 'emmarodriguez',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: '🚀 Product Manager | Ex-Google | Passionate about user experience and building products people love',
      stats: {
        followers: 45200,
        following: 892,
        posts: 156,
      },
      isFollowing: false,
      isOwnProfile: false,
      website: 'https://emma-pm.com',
      location: 'New York, NY',
      joinedDate: 'June 2020',
    },
    {
      id: '4',
      name: 'David Kim',
      username: 'davidkim',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: '📸 Travel Photographer | 🌍 Exploring the world one photo at a time',
      stats: {
        followers: 128000,
        following: 234,
        posts: 567,
      },
      isFollowing: true,
      isOwnProfile: false,
      location: 'Los Angeles, CA',
      joinedDate: 'September 2019',
    },
    {
      id: '5',
      name: 'Priya Patel',
      username: 'priyapatel',
      avatarUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      bio: '🎓 Data Scientist | AI/ML Researcher | PhD candidate | Sharing insights about artificial intelligence and machine learning',
      stats: {
        followers: 23400,
        following: 567,
        posts: 178,
      },
      isFollowing: false,
      isOwnProfile: false,
      website: 'https://priyapatel.ai',
      location: 'Boston, MA',
      joinedDate: 'April 2021',
    },
    {
      id: '6',
      name: 'Alex Martinez',
      username: 'alexmartinez',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      bio: '🎯 Your Profile | Developer & Designer | Building cool stuff with React and TypeScript',
      stats: {
        followers: 3421,
        following: 567,
        posts: 156,
      },
      isFollowing: false,
      isOwnProfile: true,
      website: 'https://alexmartinez.dev',
      location: 'Austin, TX',
      joinedDate: 'January 2021',
    },
  ]);

  const handleFollow = (userId: string) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              isFollowing: !user.isFollowing,
              stats: {
                ...user.stats,
                followers: user.isFollowing
                  ? user.stats.followers - 1
                  : user.stats.followers + 1,
              },
            }
          : user
      )
    );
  };

  const handleMessage = (username: string) => {
    alert(`Opening message dialog for @${username}...`);
  };

  const handleEditProfile = () => {
    alert('Opening profile editor...');
  };

  const handleStatsClick = (username: string, statsType: string) => {
    alert(`Viewing ${statsType} for @${username}...`);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            User Profile Component
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive, responsive, and accessible user profile component
            built with React, TypeScript, and Tailwind CSS
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              Tailwind CSS
            </span>
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              WCAG 2.1 AA
            </span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
              Responsive
            </span>
          </div>
        </div>

        {/* Your Profile Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Profile</h2>
            <p className="text-gray-600">This is how your own profile appears with the edit button</p>
          </div>
          <UserProfileCard
            user={users.find((u) => u.isOwnProfile)!}
            actions={{
              onEditProfile: handleEditProfile,
              onFollowersClick: () => handleStatsClick(users.find((u) => u.isOwnProfile)!.username, 'followers'),
              onFollowingClick: () => handleStatsClick(users.find((u) => u.isOwnProfile)!.username, 'following'),
              onPostsClick: () => handleStatsClick(users.find((u) => u.isOwnProfile)!.username, 'posts'),
            }}
          />
        </section>

        {/* Divider */}
        <div className="border-t-2 border-gray-200"></div>

        {/* Other Users Section */}
        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Discover Users</h2>
            <p className="text-gray-600">
              Explore different user profiles showcasing various features and states
            </p>
          </div>

          <div className="space-y-8">
            {users
              .filter((user) => !user.isOwnProfile)
              .map((user) => (
                <div key={user.id} className="transform transition-all hover:scale-[1.01]">
                  <UserProfileCard
                    user={user}
                    actions={{
                      onFollow: () => handleFollow(user.id),
                      onMessage: () => handleMessage(user.username),
                      onFollowersClick: () => handleStatsClick(user.username, 'followers'),
                      onFollowingClick: () => handleStatsClick(user.username, 'following'),
                      onPostsClick: () => handleStatsClick(user.username, 'posts'),
                    }}
                  />
                </div>
              ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Component Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="✨"
              title="Fully Typed"
              description="Complete TypeScript support with interfaces for type safety and IntelliSense"
            />
            <FeatureCard
              icon="📱"
              title="Responsive Design"
              description="Mobile-first design that adapts beautifully to all screen sizes and devices"
            />
            <FeatureCard
              icon="♿"
              title="Accessible"
              description="WCAG 2.1 AA compliant with ARIA labels and keyboard navigation support"
            />
            <FeatureCard
              icon="🎨"
              title="Customizable"
              description="Built with Tailwind CSS for easy styling and theming customization"
            />
            <FeatureCard
              icon="⚡"
              title="Interactive"
              description="Follow/unfollow, messaging, profile editing with state management"
            />
            <FeatureCard
              icon="🔢"
              title="Smart Formatting"
              description="Automatically formats large numbers (1.2K, 2.5M) for better readability"
            />
          </div>
        </section>

        {/* Code Example */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Import the component</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import { UserProfileCard } from './components/common';
import type { UserProfile } from './types/user';`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Define user data</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`const user: UserProfile = {
  id: '1',
  name: 'Jane Doe',
  username: 'janedoe',
  avatarUrl: 'https://example.com/avatar.jpg',
  bio: 'Designer & Developer',
  stats: { followers: 1200, following: 340, posts: 56 },
  isFollowing: false,
  location: 'San Francisco, CA',
  website: 'https://janedoe.com',
};`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3. Use the component</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`<UserProfileCard
  user={user}
  actions={{
    onFollow: handleFollow,
    onMessage: handleMessage,
    onFollowersClick: handleFollowersClick,
  }}
/>`}
              </pre>
            </div>
          </div>
        </section>

        {/* Stats Summary */}
        <section className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Demo Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard
              label="Total Users"
              value={users.length}
              icon="👥"
            />
            <StatCard
              label="Following"
              value={users.filter((u) => u.isFollowing).length}
              icon="✓"
            />
            <StatCard
              label="Total Followers"
              value={users.reduce((acc, u) => acc + u.stats.followers, 0)}
              icon="❤️"
            />
            <StatCard
              label="Total Posts"
              value={users.reduce((acc, u) => acc + u.stats.posts, 0)}
              icon="📝"
            />
          </div>
        </section>

        {/* Footer */}
        <div className="text-center py-8 text-gray-600">
          <p className="text-sm">
            Built with ❤️ using React, TypeScript, Vite, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
};

// Helper Components
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
    <div className="text-4xl mb-3">{icon}</div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon }) => (
  <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
    <div className="text-3xl mb-2">{icon}</div>
    <div className="text-3xl font-bold text-gray-900 mb-1">
      {value.toLocaleString()}
    </div>
    <div className="text-sm text-gray-600">{label}</div>
  </div>
);
