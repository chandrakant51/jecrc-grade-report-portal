import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Button, Card, FormInput, Icon, ToastBanner } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

export function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const [bannerVariant, setBannerVariant] = useState<'success' | 'error'>('success');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setBannerVariant('error');
      setBannerMsg('Password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setBannerVariant('error');
      setBannerMsg('Passwords do not match. Please re-enter.');
      return;
    }
    setBannerVariant('success');
    setBannerMsg('Password updated successfully. You may now sign in.');
  };

  return (
    <AuthLayout
      badgeIcon="verified_user"
      badgeText="Security Verification"
      headline="Create a Strong New Password."
      description="Protect your academic records and marksheets with a password of at least 8 characters, including uppercase, numbers, and a symbol."
    >
      <Card className="p-6 sm:p-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1.5">
          <h1 className="font-headline text-headline-lg text-primary">Reset Password</h1>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Set a new password for{' '}
            <span className="text-on-surface font-semibold">aarav.23ejccs042@jecrc.ac.in</span>
          </p>
        </header>

        <ToastBanner
          message={bannerMsg}
          variant={bannerVariant}
          onDismiss={() => setBannerMsg(null)}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            id="new-password"
            label="New Password"
            icon="lock"
            isPassword
            required
            placeholder="Minimum 8 characters"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <FormInput
            id="confirm-password"
            label="Confirm New Password"
            icon="lock"
            isPassword
            required
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <div className="rounded bg-surface-container border border-outline-variant p-3.5 flex flex-col gap-1.5">
            <p className="font-label text-label-sm text-on-surface">Password Requirements</p>
            <ul className="text-body-sm text-on-surface-variant flex flex-col gap-1">
              <li className="flex items-center gap-2">
                <Icon name="check_circle" className="text-success text-body-md" />
                <span>At least 8 characters long</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check_circle" className="text-success text-body-md" />
                <span>Contains 1 uppercase letter and 1 number</span>
              </li>
            </ul>
          </div>

          <Button type="submit" fullWidth className="mt-1 py-3">
            Update Password
          </Button>
        </form>

        <div className="pt-3 border-t border-outline-variant text-center">
          <Link to={ROUTES.login} className="font-label text-label-md text-secondary hover:underline">
            Return to Sign In
          </Link>
        </div>
      </Card>
    </AuthLayout>
  );
}
