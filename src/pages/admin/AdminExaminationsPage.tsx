import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import {
  Badge,
  Button,
  Card,
  DataTable,
  FormInput,
  FormSelect,
  Modal,
  PageHeader,
  TableColumn,
  ToastBanner,
} from '../../components/ui';

interface ExamRow {
  id: string;
  title: string;
  type: string;
  window: string;
  maxPass: string;
  status: 'Completed' | 'Ongoing' | 'Scheduled';
}

const INITIAL_EXAMS: ExamRow[] = [
  {
    id: 'ex-1',
    title: 'B.Tech Sem VI End-Term Theory',
    type: 'End-Term',
    window: '02 Dec – 14 Dec 2026',
    maxPass: '60 / 24',
    status: 'Completed',
  },
  {
    id: 'ex-2',
    title: 'B.Tech Sem IV Practical & Viva',
    type: 'Practical',
    window: '15 Dec – 20 Dec 2026',
    maxPass: '50 / 20',
    status: 'Ongoing',
  },
];

export function AdminExaminationsPage() {
  const [exams, setExams] = useState<ExamRow[]>(INITIAL_EXAMS);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('End-Term');
  const [windowText, setWindowText] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setExams((prev) => [
      ...prev,
      {
        id: `ex-${Date.now()}`,
        title: title.trim(),
        type,
        window: windowText.trim() || '22 Dec – 30 Dec 2026',
        maxPass: type === 'End-Term' ? '60 / 24' : '20 / 8',
        status: 'Scheduled',
      },
    ]);
    setTitle('');
    setWindowText('');
    setModalOpen(false);
    setToast('New examination schedule created.');
  };

  const columns: TableColumn<ExamRow>[] = [
    {
      key: 'title',
      header: 'Exam Title',
      render: (e) => <p className="font-label text-label-lg text-on-surface">{e.title}</p>,
    },
    {
      key: 'type',
      header: 'Type',
      render: (e) => <span className="text-body-md text-on-surface-variant">{e.type}</span>,
    },
    {
      key: 'window',
      header: 'Schedule Window',
      cellClassName: 'tabular-nums',
      render: (e) => <span className="text-body-md text-on-surface">{e.window}</span>,
    },
    {
      key: 'maxPass',
      header: 'Max / Pass',
      cellClassName: 'tabular-nums',
      render: (e) => <span className="text-body-md text-on-surface">{e.maxPass}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (e) => (
        <Badge
          variant={
            e.status === 'Completed' ? 'success' : e.status === 'Ongoing' ? 'warning' : 'primary'
          }
        >
          {e.status}
        </Badge>
      ),
    },
  ];

  return (
    <AdminLayout navbarTitle="Examination Management">
      <PageHeader
        title="Examination Management"
        subtitle="Schedule Internal, Mid-Term, End-Term, and Practical examinations with maximum and passing marks rules."
        actions={
          <Button icon="add_circle" onClick={() => setModalOpen(true)}>
            Create Examination
          </Button>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { label: 'Internal Assessment', rule: 'Max 20 • Pass 8', desc: 'Continuous evaluation & quizzes' },
          { label: 'Mid-Term Examination', rule: 'Max 20 • Pass 8', desc: 'Mid-semester written test' },
          { label: 'End-Term Examination', rule: 'Max 60 • Pass 24', desc: 'University final theory exam' },
          { label: 'Practical & Viva', rule: 'Max 50 • Pass 20', desc: 'Lab execution & external viva' },
        ].map((item) => (
          <Card key={item.label} className="p-5 flex flex-col gap-2">
            <p className="font-label text-label-md text-secondary">{item.label}</p>
            <p className="font-headline text-headline-md text-primary tabular-nums">{item.rule}</p>
            <p className="text-body-sm text-on-surface-variant">{item.desc}</p>
          </Card>
        ))}
      </section>

      <Card className="overflow-hidden">
        <header className="p-5 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-on-surface">
            Examination Schedule (Odd Semester 2026)
          </h2>
        </header>
        <DataTable columns={columns} data={exams} keyExtractor={(e) => e.id} />
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Examination"
        subtitle="Schedule an assessment window for the active semester."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="create-exam-form">
              Schedule Exam
            </Button>
          </>
        }
      >
        <form id="create-exam-form" onSubmit={handleCreate} className="flex flex-col gap-4">
          <FormInput
            id="exam-title"
            label="Examination Title"
            placeholder="e.g. B.Tech Sem II Mid-Term Assessment"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <FormSelect
            id="exam-type"
            label="Examination Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            options={[
              { value: 'Internal', label: 'Internal Assessment' },
              { value: 'Mid-Term', label: 'Mid-Term Examination' },
              { value: 'End-Term', label: 'End-Term Examination' },
              { value: 'Practical', label: 'Practical & Viva' },
            ]}
          />
          <FormInput
            id="exam-window"
            label="Schedule Window"
            placeholder="e.g. 22 Dec – 30 Dec 2026"
            value={windowText}
            onChange={(e) => setWindowText(e.target.value)}
          />
        </form>
      </Modal>
    </AdminLayout>
  );
}
