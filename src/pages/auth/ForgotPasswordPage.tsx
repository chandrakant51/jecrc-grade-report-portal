import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Button, Card, FormInput, Icon, ToastBanner } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

export function ForgotPasswordPage() {
  const [recoveryId, setRecoveryId] = useState('');
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = recoveryId.trim() || 'your registered @jecrc.ac.in address';
    setSentMessage(`Reset Link Dispatched: A secure 15-minute reset link has been sent to ${target}.`);
  };

  return (
    <AuthLayout
      badgeIcon="lock_reset"
      badgeText="Account Recovery"
      headline="Recover Your Portal Access Securely."
      description="Enter your registered @jecrc.ac.in email or enrollment ID. We will send a time-limited verification link to reset your password."
    >
      <Card className="p-6 sm:p-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1.5">
          <Link
            to={ROUTES.login}
            className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-secondary hover:text-primary mb-2"
          >
            <Icon name="arrow_back" className="text-title-md" />
            <span>Back to Sign In</span>
          </Link>
          <h1 className="font-headline text-headline-lg text-primary">Forgot Password</h1>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Enter your institutional email or enrollment ID to receive a password reset link.
          </p>
        </header>

        <ToastBanner
          message={sentMessage}
          variant="success"
          onDismiss={() => setSentMessage(null)}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            id="recovery-input"
            label="College Email or Enrollment ID"
            icon="mail"
            type="text"
            required
            placeholder="e.g. 23EJCCS042 or name@jecrc.ac.in"
            value={recoveryId}
            onChange={(e) => setRecoveryId(e.target.value)}
          />

          <Button type="submit" fullWidth iconRight="send" className="mt-1 py-3">
            Send Reset Link
          </Button>
        </form>

        <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2 text-body-sm text-on-surface-variant">
          <Link to={ROUTES.resetPassword} className="text-secondary hover:underline font-label">
            Open Reset Password Form →
          </Link>
          <Icon name="support_agent" className="text-secondary text-title-md shrink-0" />
        </div>
      </Card>
    </AuthLayout>
  );
}
