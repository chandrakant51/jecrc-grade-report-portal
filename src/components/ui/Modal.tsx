import React, { useEffect } from 'react';
import { Icon } from './Icon';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidthClass = 'max-w-lg',
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} bg-surface rounded-md border border-outline-variant shadow-lg overflow-hidden flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-outline-variant flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="font-headline text-title-lg text-primary">
              {title}
            </h2>
            {subtitle ? (
              <p className="text-body-sm text-on-surface-variant mt-0.5">{subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
          >
            <Icon name="close" className="text-title-lg" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">{children}</div>

        {footer ? (
          <footer className="px-6 py-4 border-t border-outline-variant bg-surface-container/50 flex items-center justify-end gap-3">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}
