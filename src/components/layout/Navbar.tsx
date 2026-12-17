import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/navigation';
import { UserProfile } from '../../types/portal';
import { Icon } from '../ui/Icon';
import { SearchBar } from '../ui/SearchBar';

interface NavbarProps {
  title?: string;
  user: UserProfile;
  notificationsPath: string;
  onOpenSidebar: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  searchPlaceholder?: string;
  rightSlot?: React.ReactNode;
}

export function Navbar({
  title,
  user,
  notificationsPath,
  onOpenSidebar,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search...',
  rightSlot,
}: NavbarProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-6 py-3.5 flex items-center justify-between gap-4 print:hidden">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface hover:bg-surface-container shrink-0"
        >
          <Icon name="menu" className="text-title-lg" />
        </button>

        {onSearchChange !== undefined ? (
          <div className="w-full max-w-md hidden sm:block">
            <SearchBar
              value={searchQuery ?? ''}
              onChange={onSearchChange}
              placeholder={searchPlaceholder}
              ariaLabel={searchPlaceholder}
            />
          </div>
        ) : title ? (
          <p className="font-headline text-title-md text-on-surface truncate">{title}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {rightSlot}

        {/* Role Quick Switcher for Phase 1 Navigation Testing */}
        <div className="hidden xl:flex items-center gap-1 rounded border border-outline-variant bg-surface-container p-1 text-label-sm">
          <button
            type="button"
            onClick={() => navigate(ROUTES.adminDashboard)}
            className={`px-2 py-1 rounded font-label transition-colors ${
              user.role === 'admin'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.teacherDashboard)}
            className={`px-2 py-1 rounded font-label transition-colors ${
              user.role === 'teacher'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Faculty
          </button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.studentDashboard)}
            className={`px-2 py-1 rounded font-label transition-colors ${
              user.role === 'student'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Student
          </button>
        </div>

        <Link
          to={notificationsPath}
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface text-on-surface-variant border border-outline-variant hover:bg-primary-container hover:text-primary transition-colors duration-state-change"
        >
          <Icon name="notifications" className="text-title-lg" />
          <span
            role="status"
            aria-label="Unread notifications"
            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"
          />
        </Link>

        <div className="h-6 w-px bg-outline-variant hidden sm:block" aria-hidden="true" />

        <Link to={notificationsPath} className="flex items-center gap-3 group">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0"
          />
          <div className="hidden md:block">
            <p className="font-label text-label-lg text-on-surface leading-tight group-hover:text-primary">
              {user.name}
            </p>
            <p className="text-body-sm text-on-surface-variant tabular-nums">{user.subtitle}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
