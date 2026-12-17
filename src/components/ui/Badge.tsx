import React from 'react';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  withDot?: boolean;
  children: React.ReactNode;
  className?: string;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-primary-container text-primary',
  secondary: 'bg-secondary text-on-secondary',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  error: 'bg-error-container text-on-error-container',
  neutral: 'bg-surface-container text-on-surface-variant border border-outline-variant',
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-primary',
  secondary: 'bg-on-secondary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  neutral: 'bg-outline',
};

export function Badge({
  variant = 'primary',
  withDot = false,
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${BADGE_CLASSES[variant]} ${className}`}
    >
      {withDot ? (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_CLASSES[variant]}`} aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}
