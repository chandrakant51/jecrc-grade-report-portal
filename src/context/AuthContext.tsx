import React, { createContext, useContext, useState } from 'react';
import { ROLE_CONFIGS } from '../config/navigation';
import { UserProfile, UserRole } from '../types/portal';

interface AuthContextValue {
  role: UserRole;
  user: UserProfile;
  isAuthenticated: boolean;
  loginWithRole: (role: UserRole, email?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function detectRoleFromEmail(email: string): UserRole {
  const normalized = (email || '').trim().toLowerCase();
  if (normalized.includes('admin') || normalized.includes('coe')) {
    return 'admin';
  }
  if (
    normalized.includes('faculty') ||
    normalized.includes('teacher') ||
    normalized.includes('prof')
  ) {
    return 'teacher';
  }
  return 'student';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('admin');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  const loginWithRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const user = ROLE_CONFIGS[role].user;

  return (
    <AuthContext.Provider value={{ role, user, isAuthenticated, loginWithRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
