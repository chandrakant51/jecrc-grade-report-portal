import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import {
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

interface SubjectRow {
  code: string;
  name: string;
  credits: number;
  faculty: string;
  semester: string;
}

const INITIAL_SUBJECTS: SubjectRow[] = [
  {
    code: '6CS4-01',
    name: 'Machine Learning & Pattern Recognition',
    credits: 4,
    faculty: 'Dr. Anurag Sharma',
    semester: 'sem6-cse',
  },
  {
    code: '6CS4-02',
    name: 'Distributed Systems & Cloud',
    credits: 4,
    faculty: 'Prof. Rohit Agarwal',
    semester: 'sem6-cse',
  },
  {
    code: '4IT3-04',
    name: 'Database Management Systems',
    credits: 4,
    faculty: 'Dr. Vikramaditya Rao',
    semester: 'sem4-it',
  },
  {
    code: '5EC4-02',
    name: 'Digital Signal Processing',
    credits: 4,
    faculty: 'Prof. Meenakshi Joshi',
    semester: 'sem5-ece',
  },
];

export function AdminCoursesPage() {
  const [subjects, setSubjects] = useState<SubjectRow[]>(INITIAL_SUBJECTS);
  const [semesterFilter, setSemesterFilter] = useState('sem6-cse');
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [faculty, setFaculty] = useState('');

  const filtered = subjects.filter((s) => s.semester === semesterFilter);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;
    setSubjects((prev) => [
      ...prev,
      {
        code: code.trim().toUpperCase(),
        name: name.trim(),
        credits: 4,
        faculty: faculty.trim() || 'Dr. Anurag Sharma',
        semester: semesterFilter,
      },
    ]);
    setCode('');
    setName('');
    setFaculty('');
    setModalOpen(false);
    setToast('Subject added and mapped to faculty.');
  };

  const columns: TableColumn<SubjectRow>[] = [
    {
      key: 'code',
      header: 'Subject Code',
      cellClassName: 'tabular-nums',
      render: (s) => <span className="font-label text-label-md text-primary">{s.code}</span>,
    },
    {
      key: 'name',
      header: 'Subject Name',
      render: (s) => <span className="text-body-md text-on-surface">{s.name}</span>,
    },
    {
      key: 'credits',
      header: 'Credits',
      cellClassName: 'tabular-nums',
      render: (s) => <span className="text-body-md text-on-surface">{s.credits}</span>,
    },
    {
      key: 'faculty',
      header: 'Assigned Faculty',
      render: (s) => <span className="text-body-md text-on-surface-variant">{s.faculty}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (s) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setToast(`Editing subject mapping for ${s.code}.`)}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout navbarTitle="Courses & Subjects">
      <PageHeader
        title="Courses & Subjects"
        subtitle="Manage degree programs, subject codes, credit weights, semester mapping, and faculty allocation."
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => setToast('Degree program catalog synchronized.')}
            >
              Add Course
            </Button>
            <Button icon="add" onClick={() => setModalOpen(true)}>
              Add Subject
            </Button>
          </>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="p-5 flex flex-col gap-2">
          <p className="font-headline text-title-lg text-primary">B.Tech (4 Years / 8 Sem)</p>
          <p className="text-body-sm text-on-surface-variant">
            CSE, IT, ECE, ME, CE, AI &amp; DS • 160 Credits
          </p>
        </Card>
        <Card className="p-5 flex flex-col gap-2">
          <p className="font-headline text-title-lg text-primary">M.Tech (2 Years / 4 Sem)</p>
          <p className="text-body-sm text-on-surface-variant">
            CSE, VLSI, Thermal Engg • 72 Credits
          </p>
        </Card>
        <Card className="p-5 flex flex-col gap-2">
          <p className="font-headline text-title-lg text-primary">MCA (2 Years / 4 Sem)</p>
          <p className="text-body-sm text-on-surface-variant">
            Computer Applications • 80 Credits
          </p>
        </Card>
      </section>

      <Card className="overflow-hidden">
        <header className="p-5 border-b border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-title-lg text-on-surface">
            Subject Catalog &amp; Faculty Mapping
          </h2>
          <FormSelect
            aria-label="Filter by Semester"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            options={[
              { value: 'sem6-cse', label: 'Semester VI (B.Tech CSE)' },
              { value: 'sem4-it', label: 'Semester IV (B.Tech IT)' },
              { value: 'sem5-ece', label: 'Semester V (B.Tech ECE)' },
            ]}
          />
        </header>
        <DataTable columns={columns} data={filtered} keyExtractor={(s) => s.code} />
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Subject"
        subtitle="Map a new subject code and credit weight to the selected semester."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-subject-form">
              Save Subject
            </Button>
          </>
        }
      >
        <form id="add-subject-form" onSubmit={handleAddSubject} className="flex flex-col gap-4">
          <FormInput
            id="sub-code"
            label="Subject Code"
            placeholder="e.g. 6CS4-05"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <FormInput
            id="sub-name"
            label="Subject Title"
            placeholder="e.g. Deep Learning & Neural Networks"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <FormInput
            id="sub-fac"
            label="Assigned Faculty"
            placeholder="e.g. Dr. Anurag Sharma"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
          />
        </form>
      </Modal>
    </AdminLayout>
  );
}
