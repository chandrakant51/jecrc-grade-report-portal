import React from 'react';
import { ROLE_CONFIGS } from '../config/navigation';
import { PortalLayout } from './PortalLayout';

interface RoleLayoutProps {
  navbarTitle?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  navbarRightSlot?: React.ReactNode;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function AdminLayout(props: RoleLayoutProps) {
  return <PortalLayout config={ROLE_CONFIGS.admin} {...props} />;
}

export function TeacherLayout(props: RoleLayoutProps) {
  return <PortalLayout config={ROLE_CONFIGS.teacher} {...props} />;
}

export function StudentLayout(props: RoleLayoutProps) {
  return <PortalLayout config={ROLE_CONFIGS.student} {...props} />;
}
