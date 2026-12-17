import React, { useState } from 'react';
import { Icon } from './Icon';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: string;
  isPassword?: boolean;
  error?: string;
}

export function FormInput({
  label,
  icon,
  isPassword = false,
  error,
  id,
  className = '',
  type = 'text',
  ...props
}: FormInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-label text-label-md text-on-surface">
        {label}
      </label>
      <div className="relative flex items-center">
        {icon ? (
          <Icon
            name={icon}
            className="text-on-surface-variant absolute left-3.5 text-title-lg pointer-events-none"
          />
        ) : null}
        <input
          id={id}
          type={inputType}
          className={`w-full rounded border border-outline-variant bg-surface py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-2 focus:ring-accent/30 ${
            icon ? 'pl-10' : 'pl-3.5'
          } ${isPassword ? 'pr-11' : 'pr-3.5'} ${className}`}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute right-2.5 inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-primary hover:bg-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="text-title-lg" />
          </button>
        ) : null}
      </div>
      {error ? <p className="text-body-sm text-error">{error}</p> : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function FormSelect({
  label,
  options,
  id,
  className = '',
  ...props
}: FormSelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={id} className="font-label text-label-sm text-on-surface-variant">
          {label}
        </label>
      ) : null}
      <select
        id={id}
        className={`rounded border border-outline-variant bg-surface-container px-3 py-2 text-body-sm text-on-surface focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function FormTextarea({ label, id, className = '', ...props }: FormTextareaProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-on-surface">{label}</span>
      <textarea
        id={id}
        className={`w-full rounded border border-outline-variant bg-surface p-3 text-body-sm text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        {...props}
      />
    </label>
  );
}
