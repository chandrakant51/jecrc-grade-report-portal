import { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import { Button, Card, DataTable, FormSelect, PageHeader, TableColumn, ToastBanner } from '../../components/ui';

interface GradeScaleRow {
  grade: string;
  range: string;
  points: number;
  status: 'Pass' | 'Fail';
}

const GRADING_SCALE: GradeScaleRow[] = [
  { grade: 'A++ / O', range: '90 – 100', points: 10, status: 'Pass' },
  { grade: 'A+', range: '80 – 89', points: 9, status: 'Pass' },
  { grade: 'A', range: '70 – 79', points: 8, status: 'Pass' },
  { grade: 'B+', range: '60 – 69', points: 7, status: 'Pass' },
  { grade: 'F', range: 'Below 40', points: 0, status: 'Fail' },
];

export function AdminSettingsPage() {
  const [session, setSession] = useState('2026-27-odd');
  const [autoEmail, setAutoEmail] = useState(true);
  const [lockAfterApproval, setLockAfterApproval] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const columns: TableColumn<GradeScaleRow>[] = [
    {
      key: 'grade',
      header: 'Grade',
      render: (r) => (
        <span className={`font-semibold ${r.status === 'Fail' ? 'text-error' : 'text-primary'}`}>
          {r.grade}
        </span>
      ),
    },
    {
      key: 'range',
      header: 'Marks Range (%)',
      cellClassName: 'tabular-nums',
      render: (r) => r.range,
    },
    {
      key: 'points',
      header: 'Grade Points',
      cellClassName: 'tabular-nums',
      render: (r) => r.points,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <span className={r.status === 'Fail' ? 'text-error' : 'text-success'}>{r.status}</span>
      ),
    },
  ];

  return (
    <AdminLayout navbarTitle="Notifications & System Settings">
      <PageHeader
        title="Notifications & Settings"
        subtitle="Configure academic sessions, university grading scales, portal notifications, and admin profile."
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Configurable Grading Scale
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                10-point CBCS grading scale used for automatic SGPA/CGPA calculation
              </p>
            </div>
            <Button size="md" onClick={() => setToast('10-point CBCS grading scale saved.')}>
              Save Scale
            </Button>
          </header>

          <DataTable columns={columns} data={GRADING_SCALE} keyExtractor={(r) => r.grade} />
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col gap-5">
          <h2 className="font-headline text-title-lg text-on-surface">
            Session &amp; Notification Controls
          </h2>

          <FormSelect
            id="active-session"
            label="Active Academic Session"
            value={session}
            onChange={(e) => {
              setSession(e.target.value);
              setToast('Active academic session updated.');
            }}
            options={[
              { value: '2026-27-odd', label: '2026-27 (Odd Semester)' },
              { value: '2025-26-even', label: '2025-26 (Even Semester)' },
            ]}
          />

          <div className="flex items-center justify-between py-2 border-t border-outline-variant">
            <div>
              <p className="font-label text-label-md text-on-surface">
                Auto-Email Marksheet on Publish
              </p>
              <p className="text-body-sm text-on-surface-variant">
                Notify students via @jecrc.ac.in
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoEmail}
              onChange={(e) => setAutoEmail(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-accent"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-outline-variant">
            <div>
              <p className="font-label text-label-md text-on-surface">
                Lock Marks After Admin Approval
              </p>
              <p className="text-body-sm text-on-surface-variant">
                Prevent post-approval faculty edits
              </p>
            </div>
            <input
              type="checkbox"
              checked={lockAfterApproval}
              onChange={(e) => setLockAfterApproval(e.target.checked)}
              className="rounded border-outline text-primary focus:ring-accent"
            />
          </div>
        </Card>
      </section>
    </AdminLayout>
  );
}
