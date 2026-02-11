import React, { useState, useEffect, useRef } from 'react';
import type { NavbarProps, DropdownItem } from '../../types/navigation';

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  brandName = 'Brand',
  navItems,
  user,
  searchEnabled = true,
  onSearch,
  onProfileClick,
  onLogout,
  variant = 'light',
  sticky = true,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Handle scroll effect
  useEffect(() => {
    if (!sticky) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sticky]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsProfileOpen(false);
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const isDark = variant === 'dark';
  const bgColor = isDark ? 'bg-gray-900' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-gray-900';
  const borderColor = isDark ? 'border-gray-700' : 'border-gray-200';

  const profileDropdownItems: DropdownItem[] = [
    {
      id: 'profile',
      label: 'Your Profile',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      onClick: onProfileClick,
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      onClick: () => console.log('Settings clicked'),
    },
    {
      id: 'divider',
      label: '',
      divider: true,
    },
    {
      id: 'logout',
      label: 'Sign out',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      ),
      onClick: onLogout,
      danger: true,
    },
  ];

  return (
    <nav
      className={`
        ${sticky ? 'sticky top-0' : ''} 
        ${bgColor} 
        ${isScrolled ? 'shadow-lg' : 'shadow-md'} 
        transition-all duration-300 z-50
        ${borderColor} border-b
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-8">
            <a
              href="/"
              className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              aria-label="Home"
            >
              {logo || (
                <div className={`w-8 h-8 ${isDark ? 'bg-blue-500' : 'bg-blue-600'} rounded-lg flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">
                    {brandName.charAt(0)}
                  </span>
                </div>
              )}
              <span className={`text-xl font-bold ${textColor}`}>
                {brandName}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`
                    relative px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${isDark 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                    }
                    ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                  `}
                  aria-current={item.href === window.location.pathname ? 'page' : undefined}
                  aria-disabled={item.disabled}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            {searchEnabled && (
              <div ref={searchRef} className="hidden md:block relative">
                {isSearchOpen ? (
                  <form onSubmit={handleSearch} className="relative">
                    <input
                      type="search"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`
                        w-64 pl-10 pr-4 py-2 rounded-lg transition-all
                        ${isDark 
                          ? 'bg-gray-800 text-white placeholder-gray-400 border-gray-700' 
                          : 'bg-gray-100 text-gray-900 placeholder-gray-500 border-gray-300'
                        }
                        border focus:outline-none focus:ring-2 focus:ring-blue-500
                      `}
                      autoFocus
                      aria-label="Search"
                    />
                    <svg
                      className={`absolute left-3 top-2.5 w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className={`
                      p-2 rounded-lg transition-all
                      ${isDark 
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }
                      focus:outline-none focus:ring-2 focus:ring-blue-500
                    `}
                    aria-label="Open search"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {/* User Profile Dropdown */}
            {user && (
              <div ref={profileRef} className="hidden md:block relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={`
                    flex items-center space-x-3 p-2 rounded-lg transition-all
                    ${isDark 
                      ? 'hover:bg-gray-800' 
                      : 'hover:bg-gray-100'
                    }
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                  `}
                  aria-expanded={isProfileOpen}
                  aria-haspopup="true"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-blue-500"
                  />
                  <svg
                    className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''} ${textColor}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isProfileOpen && (
                  <div
                    className={`
                      absolute right-0 mt-2 w-56 rounded-lg shadow-xl overflow-hidden
                      ${isDark ? 'bg-gray-800' : 'bg-white'}
                      border ${borderColor}
                      animate-fade-in-down
                    `}
                    role="menu"
                  >
                    <div className={`px-4 py-3 border-b ${borderColor}`}>
                      <p className={`text-sm font-semibold ${textColor}`}>{user.name}</p>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {user.email}
                      </p>
                      {user.role && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                          {user.role}
                        </span>
                      )}
                    </div>
                    <div className="py-1">
                      {profileDropdownItems.map((item) =>
                        item.divider ? (
                          <hr key={item.id} className={`my-1 ${borderColor}`} />
                        ) : (
                          <button
                            key={item.id}
                            onClick={() => {
                              item.onClick?.();
                              setIsProfileOpen(false);
                            }}
                            className={`
                              w-full text-left px-4 py-2 text-sm transition-colors
                              flex items-center gap-3
                              ${item.danger
                                ? 'text-red-600 hover:bg-red-50'
                                : isDark
                                ? 'text-gray-300 hover:bg-gray-700'
                                : 'text-gray-700 hover:bg-gray-100'
                              }
                              focus:outline-none focus:bg-gray-100
                            `}
                            role="menuitem"
                          >
                            {item.icon}
                            {item.label}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`
                md:hidden p-2 rounded-lg transition-all
                ${isDark 
                  ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }
                focus:outline-none focus:ring-2 focus:ring-blue-500
              `}
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className={`
            md:hidden border-t ${borderColor}
            ${bgColor}
            animate-fade-in-down
          `}
        >
          <div className="px-4 py-3 space-y-1">
            {/* Mobile Search */}
            {searchEnabled && (
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="search"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`
                      w-full pl-10 pr-4 py-2 rounded-lg
                      ${isDark 
                        ? 'bg-gray-800 text-white placeholder-gray-400 border-gray-700' 
                        : 'bg-gray-100 text-gray-900 placeholder-gray-500 border-gray-300'
                      }
                      border focus:outline-none focus:ring-2 focus:ring-blue-500
                    `}
                    aria-label="Search"
                  />
                  <svg
                    className={`absolute left-3 top-2.5 w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </form>
            )}

            {/* Mobile Nav Items */}
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`
                  block px-4 py-3 rounded-lg text-base font-medium transition-all
                  ${isDark 
                    ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }
                  ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                      {item.badge}
                    </span>
                  )}
                </span>
              </a>
            ))}

            {/* Mobile User Section */}
            {user && (
              <>
                <hr className={`my-3 ${borderColor}`} />
                <div className="px-4 py-2">
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full border-2 border-blue-500"
                    />
                    <div>
                      <p className={`text-sm font-semibold ${textColor}`}>{user.name}</p>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {user.email}
                      </p>
                    </div>
                  </div>
                  {profileDropdownItems.map((item) =>
                    item.divider ? null : (
                      <button
                        key={item.id}
                        onClick={() => {
                          item.onClick?.();
                          setIsMenuOpen(false);
                        }}
                        className={`
                          w-full text-left px-4 py-2 rounded-lg text-sm transition-colors
                          flex items-center gap-3
                          ${item.danger
                            ? 'text-red-600 hover:bg-red-50'
                            : isDark
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                          }
                        `}
                      >
                        {item.icon}
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
