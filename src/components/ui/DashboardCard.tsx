import React from 'react';
import { Icon } from './Icon';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <article
      className={`bg-surface rounded-md border border-outline-variant shadow-sm ${className}`}
    >
      {children}
    </article>
  );
}

interface DashboardCardProps {
  title: string;
  value: string | number;
  meta?: string;
  metaTone?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
  icon?: string;
  iconTone?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  badge?: React.ReactNode;
  valueTone?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
}

const META_TONE: Record<NonNullable<DashboardCardProps['metaTone']>, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
  neutral: 'text-on-surface-variant',
};

const ICON_TONE: Record<NonNullable<DashboardCardProps['iconTone']>, string> = {
  primary: 'bg-primary-container text-primary',
  secondary: 'bg-secondary-container text-secondary',
  success: 'bg-success-container text-success',
  warning: 'bg-warning-container text-warning',
  error: 'bg-error-container text-error',
};

const VALUE_TONE: Record<NonNullable<DashboardCardProps['valueTone']>, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
};

export function DashboardCard({
  title,
  value,
  meta,
  metaTone = 'neutral',
  icon,
  iconTone = 'primary',
  badge,
  valueTone = 'primary',
}: DashboardCardProps) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
      <header className="flex items-center justify-between gap-3">
        <span className="font-label text-label-lg text-on-surface-variant">{title}</span>
        {icon ? (
          <span
            className={`inline-flex items-center justify-center w-10 h-10 rounded shrink-0 ${ICON_TONE[iconTone]}`}
          >
            <Icon name={icon} className="text-title-lg" />
          </span>
        ) : null}
      </header>
      <div className="flex items-center justify-between gap-2">
        <p className={`font-headline text-display-lg tabular-nums ${VALUE_TONE[valueTone]}`}>{value}</p>
        {badge
          ? badge
          : meta
            ? <span className={`font-label text-label-sm tabular-nums ${META_TONE[metaTone]}`}>{meta}</span>
            : null}
      </div>
    </article>
  );
}
