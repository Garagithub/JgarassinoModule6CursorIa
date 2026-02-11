import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import type { NavItem, UserProfile } from '../types/navigation';

export const NavbarDemo: React.FC = () => {
  const [variant, setVariant] = useState<'light' | 'dark'>('light');
  const [sticky, setSticky] = useState(true);
  const [searchEnabled, setSearchEnabled] = useState(true);

  // Navigation items
  const navItems: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      href: '#home',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      id: 'products',
      label: 'Products',
      href: '#products',
      badge: 'New',
    },
    {
      id: 'about',
      label: 'About',
      href: '#about',
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '#contact',
    },
    {
      id: 'blog',
      label: 'Blog',
      href: '#blog',
      badge: 3,
    },
  ];

  // User profile
  const user: UserProfile = {
    name: 'Alex Martinez',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    role: 'Admin',
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    alert(`Searching for: ${query}`);
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    alert('Opening profile page...');
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    alert('Logging out...');
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar
        brandName="MyApp"
        navItems={navItems}
        user={user}
        searchEnabled={searchEnabled}
        onSearch={handleSearch}
        onProfileClick={handleProfileClick}
        onLogout={handleLogout}
        variant={variant}
        sticky={sticky}
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Navbar Component
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A fully-featured, responsive navigation bar with smooth animations, search, and user dropdown
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              Tailwind CSS
            </span>
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              Sticky
            </span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
              Animated
            </span>
          </div>
        </div>

        {/* Controls */}
        <section className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Interactive Controls</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Theme</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setVariant('light')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    variant === 'light'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Light
                </button>
                <button
                  onClick={() => setVariant('dark')}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    variant === 'dark'
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Dark
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Sticky Behavior</label>
              <button
                onClick={() => setSticky(!sticky)}
                className={`w-full px-4 py-2 rounded-lg font-medium transition-all ${
                  sticky
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {sticky ? 'Sticky Enabled' : 'Sticky Disabled'}
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Search</label>
              <button
                onClick={() => setSearchEnabled(!searchEnabled)}
                className={`w-full px-4 py-2 rounded-lg font-medium transition-all ${
                  searchEnabled
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {searchEnabled ? 'Search Enabled' : 'Search Disabled'}
              </button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Component Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="📱"
              title="Responsive Design"
              description="Mobile hamburger menu that expands to full navigation on desktop"
            />
            <FeatureCard
              icon="🔍"
              title="Search Functionality"
              description="Expandable search bar with smooth animations and form submission"
            />
            <FeatureCard
              icon="👤"
              title="User Dropdown"
              description="Profile dropdown with user info, settings, and logout options"
            />
            <FeatureCard
              icon="📌"
              title="Sticky on Scroll"
              description="Stays at the top with shadow effect that appears when scrolled"
            />
            <FeatureCard
              icon="✨"
              title="Smooth Animations"
              description="Fade-in animations for dropdowns and mobile menu transitions"
            />
            <FeatureCard
              icon="♿"
              title="Accessible"
              description="WCAG 2.1 AA compliant with ARIA labels and keyboard navigation"
            />
            <FeatureCard
              icon="🎨"
              title="Theme Support"
              description="Light and dark variants with consistent styling"
            />
            <FeatureCard
              icon="🏷️"
              title="Badge Support"
              description="Show notification badges and labels on menu items"
            />
            <FeatureCard
              icon="⌨️"
              title="Keyboard Friendly"
              description="Full keyboard navigation with Escape key support"
            />
          </div>
        </section>

        {/* Scroll Demo Content */}
        <section id="home" className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Scroll Demo</h2>
          <p className="text-gray-700 mb-6">
            Scroll down to see the sticky navbar effect. Notice how the shadow becomes more pronounced when scrolled.
          </p>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-2">Section {i + 1}</h3>
                <p className="text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Code Example */}
        <section id="products" className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Import the component</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import { Navbar } from './components/common';
import type { NavItem, UserProfile } from './types/navigation';`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Define navigation items</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'products', label: 'Products', href: '/products', badge: 'New' },
  { id: 'about', label: 'About', href: '/about' },
];

const user: UserProfile = {
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://example.com/avatar.jpg',
  role: 'Admin',
};`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3. Use the component</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`<Navbar
  brandName="MyApp"
  navItems={navItems}
  user={user}
  searchEnabled={true}
  onSearch={handleSearch}
  onLogout={handleLogout}
  variant="light"
  sticky={true}
/>`}
              </pre>
            </div>
          </div>
        </section>

        {/* Props Documentation */}
        <section id="about" className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Component Props</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Prop</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Default</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <PropRow prop="brandName" type="string" defaultValue="'Brand'" description="The brand name to display" />
                <PropRow prop="navItems" type="NavItem[]" defaultValue="required" description="Array of navigation items" />
                <PropRow prop="user" type="UserProfile" defaultValue="undefined" description="User profile information" />
                <PropRow prop="searchEnabled" type="boolean" defaultValue="true" description="Enable/disable search bar" />
                <PropRow prop="onSearch" type="function" defaultValue="undefined" description="Search handler function" />
                <PropRow prop="onLogout" type="function" defaultValue="undefined" description="Logout handler function" />
                <PropRow prop="variant" type="'light' | 'dark'" defaultValue="'light'" description="Theme variant" />
                <PropRow prop="sticky" type="boolean" defaultValue="true" description="Make navbar sticky on scroll" />
              </tbody>
            </table>
          </div>
        </section>

        {/* More Scroll Content */}
        <section id="contact" className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Mobile Experience</h2>
          <p className="text-gray-700 mb-6">
            Resize your browser window or view on mobile to see the responsive hamburger menu in action.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">Mobile Menu</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Hamburger icon animation</li>
                <li>✓ Slide-down menu effect</li>
                <li>✓ Full-width search bar</li>
                <li>✓ User profile section</li>
                <li>✓ Touch-friendly tap targets</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">Desktop Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Horizontal navigation</li>
                <li>✓ Expandable search</li>
                <li>✓ User dropdown menu</li>
                <li>✓ Hover effects</li>
                <li>✓ Icon support</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="blog" className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Keep Scrolling to Test Sticky Behavior
          </h2>
          <p className="text-gray-600 mb-8">
            The navbar stays at the top as you scroll through the page
          </p>
          <div className="h-96 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
            <p className="text-2xl text-gray-400">Scroll area</p>
          </div>
        </section>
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

interface PropRowProps {
  prop: string;
  type: string;
  defaultValue: string;
  description: string;
}

const PropRow: React.FC<PropRowProps> = ({ prop, type, defaultValue, description }) => (
  <tr>
    <td className="px-4 py-3 text-sm font-mono text-blue-600">{prop}</td>
    <td className="px-4 py-3 text-sm font-mono text-gray-600">{type}</td>
    <td className="px-4 py-3 text-sm font-mono text-gray-500">{defaultValue}</td>
    <td className="px-4 py-3 text-sm text-gray-700">{description}</td>
  </tr>
);
