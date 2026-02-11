// Navigation-related TypeScript types

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role?: string;
}

export interface NavbarProps {
  logo?: React.ReactNode;
  brandName?: string;
  navItems: NavItem[];
  user?: UserProfile;
  searchEnabled?: boolean;
  onSearch?: (query: string) => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
  variant?: 'light' | 'dark';
  sticky?: boolean;
}

export interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  divider?: boolean;
  danger?: boolean;
}
