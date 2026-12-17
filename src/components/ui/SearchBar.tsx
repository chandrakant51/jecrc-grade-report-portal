import { Icon } from './Icon';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className = '',
}: SearchBarProps) {
  return (
    <div className={`relative w-full flex items-center ${className}`}>
      <Icon
        name="search"
        className="text-on-surface-variant absolute left-3.5 text-title-lg pointer-events-none"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded border border-outline-variant bg-surface-container pl-10 pr-3.5 py-2 text-body-md text-on-surface placeholder:text-outline focus:bg-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </div>
  );
}
