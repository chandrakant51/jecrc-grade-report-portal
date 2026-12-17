import { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, Modal, PageHeader, ToastBanner } from '../../components/ui';

export function AdminResultsPage() {
  const [published, setPublished] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handlePublish = () => {
    setPublished(true);
    setToast('B.Tech CSE — Semester VI results published to the Student Portal.');
  };

  return (
    <AdminLayout navbarTitle="Result Publication">
      <PageHeader
        title="Result Publication"
        subtitle="Preview compiled semester results, confirm publication, and review release history."
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 flex flex-col gap-4">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                B.Tech CSE — Semester VI
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                342 Students • All 8 Subjects Approved
              </p>
            </div>
            <Badge variant="success">{published ? 'Published Live' : 'Ready to Publish'}</Badge>
          </header>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded bg-surface-container">
              <p className="text-body-sm text-on-surface-variant">Pass %</p>
              <p className="font-headline text-title-lg text-success tabular-nums">94.2%</p>
            </div>
            <div className="p-3 rounded bg-surface-container">
              <p className="text-body-sm text-on-surface-variant">Avg SGPA</p>
              <p className="font-headline text-title-lg text-primary tabular-nums">8.41</p>
            </div>
            <div className="p-3 rounded bg-surface-container">
              <p className="text-body-sm text-on-surface-variant">Distinction</p>
              <p className="font-headline text-title-lg text-secondary tabular-nums">118</p>
            </div>
          </div>

          <footer className="pt-3 border-t border-outline-variant flex items-center justify-end gap-3">
            <Button variant="outline" size="md" onClick={() => setPreviewOpen(true)}>
              Preview Results
            </Button>
            <Button size="md" onClick={handlePublish} disabled={published}>
              {published ? 'Published' : 'Confirm & Publish'}
            </Button>
          </footer>
        </Card>

        <Card className="p-6 flex flex-col gap-4">
          <header>
            <h2 className="font-headline text-title-lg text-on-surface">
              Published Result History
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              Recently released official transcripts
            </p>
          </header>

          <div className="divide-y divide-outline-variant">
            {published ? (
              <div className="py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-label text-label-md text-on-surface">
                    B.Tech CSE Sem VI (2026-27)
                  </p>
                  <p className="text-body-sm text-on-surface-variant tabular-nums">
                    Published Today • 342 Students
                  </p>
                </div>
                <Badge variant="success">Live</Badge>
              </div>
            ) : null}
            <div className="py-3 flex items-center justify-between gap-2">
              <div>
                <p className="font-label text-label-md text-on-surface">
                  B.Tech Sem V (All Branches)
                </p>
                <p className="text-body-sm text-on-surface-variant tabular-nums">
                  Published 18 Jun 2026 • 1,180 Students
                </p>
              </div>
              <Badge variant="success">Live</Badge>
            </div>
            <div className="py-3 flex items-center justify-between gap-2">
              <div>
                <p className="font-label text-label-md text-on-surface">
                  B.Tech Sem III (All Branches)
                </p>
                <p className="text-body-sm text-on-surface-variant tabular-nums">
                  Published 14 Jun 2026 • 1,210 Students
                </p>
              </div>
              <Badge variant="success">Live</Badge>
            </div>
          </div>
        </Card>
      </section>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="B.Tech CSE — Semester VI Result Summary"
        subtitle="Compiled SGPA & grade distribution prior to student portal release."
        footer={
          <>
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setPreviewOpen(false);
                handlePublish();
              }}
            >
              Confirm &amp; Publish
            </Button>
          </>
        }
      >
        <div className="text-body-md text-on-surface flex flex-col gap-2">
          <p>
            <strong>Total Appeared:</strong> 342 students
          </p>
          <p>
            <strong>Passed:</strong> 322 students (94.2%)
          </p>
          <p>
            <strong>Highest SGPA:</strong> 9.82 (23EJCCS014)
          </p>
          <p>
            <strong>Verification:</strong> All 8 theory &amp; lab subjects approved by HOD &amp; COE.
          </p>
        </div>
      </Modal>
    </AdminLayout>
  );
}
