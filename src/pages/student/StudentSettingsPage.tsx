import { useState } from 'react';
import { StudentLayout } from '../../layouts/RoleLayouts';
import { Card, PageHeader, ToastBanner } from '../../components/ui';

export function StudentSettingsPage() {
  const [resultEmail, setResultEmail] = useState(true);
  const [examReminders, setExamReminders] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  return (
    <StudentLayout navbarTitle="Notifications & Settings">
      <PageHeader
        title="Notifications & Settings"
        subtitle="Manage result alert preferences and security settings."
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <Card className="p-6 flex flex-col gap-4">
        <h2 className="font-headline text-title-lg text-on-surface">Alert Preferences</h2>
        <div className="flex items-center justify-between py-2 border-b border-outline-variant">
          <div>
            <p className="font-label text-label-md text-on-surface">Result Publication Email</p>
            <p className="text-body-sm text-on-surface-variant">
              Receive instant notification when semester grades are released
            </p>
          </div>
          <input
            type="checkbox"
            checked={resultEmail}
            onChange={(e) => {
              setResultEmail(e.target.checked);
              setToast('Alert preference updated.');
            }}
            className="rounded border-outline text-primary focus:ring-accent"
          />
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="font-label text-label-md text-on-surface">Exam Schedule Reminders</p>
            <p className="text-body-sm text-on-surface-variant">
              Receive reminders 48 hours before Mid-Term and End-Term exams
            </p>
          </div>
          <input
            type="checkbox"
            checked={examReminders}
            onChange={(e) => {
              setExamReminders(e.target.checked);
              setToast('Alert preference updated.');
            }}
            className="rounded border-outline text-primary focus:ring-accent"
          />
        </div>
      </Card>
    </StudentLayout>
  );
}
