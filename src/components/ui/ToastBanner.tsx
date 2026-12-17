import { Icon } from './Icon';

interface ToastBannerProps {
  message: string | null;
  onDismiss?: () => void;
  variant?: 'success' | 'info' | 'warning' | 'error';
}

const STYLES = {
  success: 'bg-success-container border-success/30 text-on-success-container',
  info: 'bg-primary-container border-accent/40 text-on-primary-container',
  warning: 'bg-warning-container border-warning/30 text-on-warning-container',
  error: 'bg-error-container border-error/30 text-on-error-container',
};

const ICONS = {
  success: 'check_circle',
  info: 'info',
  warning: 'warning',
  error: 'error',
};

export function ToastBanner({ message, onDismiss, variant = 'success' }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className={`rounded-md border px-4 py-3 flex items-center justify-between gap-3 ${STYLES[variant]}`}
    >
      <div className="flex items-center gap-2.5">
        <Icon name={ICONS[variant]} className="text-title-lg shrink-0" />
        <p className="text-body-md">{message}</p>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="hover:opacity-75 shrink-0"
        >
          <Icon name="close" className="text-title-md" />
        </button>
      ) : null}
    </div>
  );
}
