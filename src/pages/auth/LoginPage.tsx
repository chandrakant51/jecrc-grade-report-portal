import React, { useState } from 'react';
import { googleLogin } from "../../googleAuth";
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Button, Card, FormInput, Icon, ToastBanner } from '../../components/ui';
import { ROUTES } from '../../config/navigation';
import { detectRoleFromEmail, useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/portal';

const ROLE_DESTINATION: Record<UserRole, { path: string; label: string }> = {
  admin: { path: ROUTES.adminDashboard, label: 'Admin Dashboard' },
  teacher: { path: ROUTES.teacherDashboard, label: 'Teacher Dashboard' },
  student: { path: ROUTES.studentDashboard, label: 'Student Dashboard' },
};

export function LoginPage() {
  const navigate = useNavigate();
  const { loginWithRole } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusVariant, setStatusVariant] = useState<'info' | 'warning'>('info');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setStatusVariant('warning');
      setStatusMessage('Please enter your JECRC email address and password.');
      return;
    }

    const detectedRole = detectRoleFromEmail(email);
    const dest = ROLE_DESTINATION[detectedRole];
    loginWithRole(detectedRole, email);
    setStatusVariant('info');
    setStatusMessage(`Account verified. Redirecting automatically to ${dest.label}...`);
    navigate(dest.path);
  };

  const handleQuickDemo = (role: UserRole) => {
    loginWithRole(role);
    navigate(ROLE_DESTINATION[role].path);
  };
  const handleGoogleLogin = async () => {
  try {
    const user = await googleLogin();

    console.log("Google login successful!");
    console.log("Name:", user.displayName);
    console.log("Email:", user.email);

  } catch (error) {
    console.error("Google login failed:", error);
    setStatusVariant('warning');
    setStatusMessage('Google login failed. Please try again.');
  }
};

  return (
    <AuthLayout
      badgeIcon="verified_user"
      badgeText="Unified Examination & Grade System"
      headline="Academic Excellence, Transparently Measured."
      description="One secure sign-in for Administrators, Faculty, and Students. Access real-time marks entry, controller approvals, SGPA/CGPA analytics, and official A4 marksheets."
      highlights={[
        {
          icon: 'auto_awesome',
          title: 'Auto Role Routing',
          description: 'Automatically directs you to Admin, Teacher, or Student workspace.',
        },
        {
          icon: 'description',
          title: 'Official Marksheets',
          description: 'Automated grade calculation with verified A4 PDF transcripts.',
        },
      ]}
    >
      <Card className="p-6 sm:p-8 flex flex-col gap-6">
        <header className="flex flex-col gap-1.5">
          <h1 className="font-headline text-headline-lg text-primary">College Grade Portal</h1>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Sign in with your JECRC Foundation College email. Your role is identified automatically.
          </p>
        </header>

        <ToastBanner
          message={statusMessage}
          variant={statusVariant}
          onDismiss={() => setStatusMessage(null)}
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            id="email-input"
            label="College Email Address"
            icon="mail"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="name@jecrc.ac.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <FormInput
            id="password-input"
            label="Password"
            icon="lock"
            isPassword
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-outline text-primary focus:ring-accent"
              />
              <span className="text-body-sm text-on-surface-variant">Remember me</span>
            </label>
            <Link
              to={ROUTES.forgotPassword}
              className="font-label text-label-md text-secondary hover:text-primary hover:underline rounded-sm"
            >
              Forgot password?
            </Link>
          </div>

          <Button type="submit" fullWidth iconRight="arrow_forward" className="mt-1 py-3">
            Sign In to Portal
          </Button>
        </form>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-outline-variant" />
          <span className="shrink mx-3 text-body-sm text-on-surface-variant">or continue with</span>
          <div className="flex-grow border-t border-outline-variant" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full inline-flex items-center justify-center gap-3 px-5 py-2.5 rounded bg-surface text-on-surface border border-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Quick Portal Access Shortcuts for Role Preview */}
        <div className="pt-2 border-t border-outline-variant flex flex-col gap-2">
          <p className="text-body-sm text-on-surface-variant">Quick Role Preview:</p>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickDemo('admin')}>
              Admin
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickDemo('teacher')}>
              Faculty
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleQuickDemo('student')}>
              Student
            </Button>
          </div>
        </div>

        <div className="pt-2 border-t border-outline-variant flex items-center justify-between gap-2 text-body-sm text-on-surface-variant">
          <span>Single sign-on for Admin, Faculty &amp; Students</span>
          <Icon name="shield_lock" className="text-secondary text-title-md shrink-0" />
        </div>
      </Card>
    </AuthLayout>
  );
}
