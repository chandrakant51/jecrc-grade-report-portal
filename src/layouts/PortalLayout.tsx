import React, { useState } from 'react';
import { RoleLayoutConfig } from '../types/portal';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';

interface PortalLayoutProps {
  config: RoleLayoutConfig;
  navbarTitle?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  navbarRightSlot?: React.ReactNode;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function PortalLayout({
  config,
  navbarTitle,
  searchQuery,
  onSearchChange,
  navbarRightSlot,
  maxWidthClass = 'max-w-7xl',
  children,
}: PortalLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background text-on-background">
      <Sidebar config={config} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar
          title={navbarTitle}
          user={config.user}
          notificationsPath={config.bottomNavItem.path}
          onOpenSidebar={() => setSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          searchPlaceholder={config.searchPlaceholder}
          rightSlot={navbarRightSlot}
        />

        <main
          className={`flex-1 p-6 lg:p-8 ${maxWidthClass} w-full mx-auto flex flex-col gap-6 print:p-0 print:max-w-none`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
