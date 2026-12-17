export type UserRole = 'admin' | 'teacher' | 'student';

export interface UserProfile {
  name: string;
  subtitle: string;
  email: string;
  avatar: string;
  role: UserRole;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: string | number;
}

export interface RoleLayoutConfig {
  role: UserRole;
  consoleLabel: string;
  navAriaLabel: string;
  navItems: NavItem[];
  bottomNavItem: NavItem;
  user: UserProfile;
  searchPlaceholder?: string;
}
