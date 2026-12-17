import { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, FormTextarea, PageHeader, ToastBanner } from '../../components/ui';
import { ApprovalQueueRow, INITIAL_APPROVAL_QUEUE } from '../../data/mockPortalData';

export function AdminMarksApprovalPage() {
  const [submissions, setSubmissions] = useState<ApprovalQueueRow[]>(INITIAL_APPROVAL_QUEUE);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_APPROVAL_QUEUE[0].id);
  const [remarks, setRemarks] = useState('');
  const [toast, setToast] = useState<{ msg: string; variant: 'success' | 'warning' } | null>(null);

  const selected = submissions.find((s) => s.id === selectedId) ?? submissions[0];
  const pendingCount = submissions.filter((s) => s.status === 'Pending Approval').length;

  const updateStatus = (status: 'Approved' | 'Revision Sent') => {
    setSubmissions((prev) =>
      prev.map((item) => (item.id === selected.id ? { ...item, status } : item))
    );
    if (status === 'Approved') {
      setToast({
        msg: `${selected.code} (${selected.subject}) marks approved and locked.`,
        variant: 'success',
      });
    } else {
      setToast({
        msg: `${selected.code} returned to ${selected.faculty} for revision.`,
        variant: 'warning',
      });
    }
    setRemarks('');
  };

  return (
    <AdminLayout navbarTitle="Marks Approval Workflow">
      <PageHeader
        title="Marks Approval"
        subtitle="Inspect faculty-submitted marksheets, approve verified batches, or return with revision feedback."
      />

      <ToastBanner
        message={toast?.msg ?? null}
        variant={toast?.variant ?? 'success'}
        onDismiss={() => setToast(null)}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 overflow-hidden">
          <header className="p-5 border-b border-outline-variant flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface">Faculty Submissions</h2>
            <Badge variant="warning">{pendingCount} Pending</Badge>
          </header>
          <div className="divide-y divide-outline-variant">
            {submissions.map((sub) => {
              const isSelected = sub.id === selected.id;
              const badgeVariant =
                sub.status === 'Approved'
                  ? 'success'
                  : sub.status === 'Revision Sent'
                    ? 'error'
                    : 'warning';
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedId(sub.id)}
                  className={`w-full text-left p-5 flex items-center justify-between gap-4 transition-colors ${
                    isSelected ? 'bg-primary-container/30' : 'hover:bg-surface-container-low'
                  }`}
                >
                  <div>
                    <p
                      className={`font-label text-label-lg ${
                        isSelected ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {sub.code} • {sub.subject}
                    </p>
                    <p className="text-body-sm text-on-surface-variant">
                      {sub.faculty} • {sub.studentCount} Students • {sub.semester}
                    </p>
                  </div>
                  <Badge variant={badgeVariant}>
                    {sub.status === 'Pending Approval' ? 'Pending' : sub.status}
                  </Badge>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col gap-5">
          <header className="border-b border-outline-variant pb-4">
            <h2 className="font-headline text-title-lg text-on-surface">
              {selected.code} Marks Preview
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              Submitted by {selected.faculty} on {selected.submittedDate}
            </p>
          </header>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded bg-surface-container border border-outline-variant">
              <p className="font-label text-label-sm text-on-surface-variant">Avg Marks</p>
              <p className="font-headline text-title-lg text-primary tabular-nums">
                {selected.avgMarks}
              </p>
            </div>
            <div className="p-3 rounded bg-surface-container border border-outline-variant">
              <p className="font-label text-label-sm text-on-surface-variant">Pass Rate</p>
              <p className="font-headline text-title-lg text-success tabular-nums">
                {selected.passRate}
              </p>
            </div>
            <div className="p-3 rounded bg-surface-container border border-outline-variant">
              <p className="font-label text-label-sm text-on-surface-variant">Absent</p>
              <p className="font-headline text-title-lg text-on-surface tabular-nums">
                {selected.absentCount}
              </p>
            </div>
          </div>

          <FormTextarea
            id="controller-remarks"
            label="Controller Remarks / Rejection Feedback"
            rows={3}
            placeholder="Optional note if returning marks for faculty revision..."
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />

          <div className="flex items-center gap-3 pt-1">
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => updateStatus('Revision Sent')}
            >
              Reject with Feedback
            </Button>
            <Button className="flex-1" onClick={() => updateStatus('Approved')}>
              Approve Marks
            </Button>
          </div>
        </Card>
      </section>
    </AdminLayout>
  );
}
