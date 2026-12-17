import React from 'react';
import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconRight?: string;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-secondary active:bg-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
  secondary:
    'bg-secondary text-on-secondary hover:bg-primary focus-visible:ring-2 focus-visible:ring-accent',
  outline:
    'bg-surface text-primary border border-outline-variant hover:bg-primary-container focus-visible:ring-2 focus-visible:ring-accent',
  danger:
    'bg-error-container text-on-error-container hover:opacity-90 focus-visible:ring-2 focus-visible:ring-error',
  ghost:
    'bg-transparent text-on-surface-variant hover:bg-primary-container hover:text-primary focus-visible:ring-2 focus-visible:ring-accent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-label-md',
  md: 'px-4 py-2 text-label-md',
  lg: 'px-4 py-2.5 text-label-lg',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  icon,
  iconRight,
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon ? <Icon name={icon} className="text-title-lg" /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} className="text-title-lg" /> : null}
    </button>
  );
}
