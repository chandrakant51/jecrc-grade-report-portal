import React, { useMemo, useState } from 'react';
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
import { ASSETS } from '../../config/navigation';
import { INITIAL_TEACHERS, TeacherRecord } from '../../data/mockPortalData';

export function AdminTeachersPage() {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [search, setSearch] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord>(INITIAL_TEACHERS[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [facId, setFacId] = useState('');
  const [department, setDepartment] = useState<'CSE' | 'ECE' | 'IT' | 'ME'>('CSE');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return teachers.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.facId.toLowerCase().includes(q) ||
        t.department.toLowerCase().includes(q)
    );
  }, [teachers, search]);

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !facId.trim()) return;
    const next: TeacherRecord = {
      id: `t-${Date.now()}`,
      facId: facId.trim().toUpperCase(),
      name: name.trim(),
      designation: 'Assistant Professor',
      email: `${name.trim().toLowerCase().replace(/\s+/g, '.')}@jecrc.ac.in`,
      department,
      subjects: ['6CS4-05'],
      workload: '14 hrs/wk',
    };
    setTeachers((prev) => [next, ...prev]);
    setSelectedTeacher(next);
    setName('');
    setFacId('');
    setModalOpen(false);
    setToast(`Faculty member ${next.name} added to ${next.department}.`);
  };

  const columns: TableColumn<TeacherRecord>[] = [
    {
      key: 'faculty',
      header: 'Faculty Member',
      render: (t) => (
        <div>
          <p className="font-label text-label-lg text-on-surface">{t.name}</p>
          <p className="text-body-sm text-on-surface-variant">
            {t.designation} • {t.facId}
          </p>
        </div>
      ),
    },
    {
      key: 'dept',
      header: 'Department',
      render: (t) => <span className="text-body-md text-on-surface">{t.department}</span>,
    },
    {
      key: 'subjects',
      header: 'Assigned Subjects',
      render: (t) => (
        <span className="text-body-sm text-on-surface-variant">{t.subjects.join(', ')}</span>
      ),
    },
    {
      key: 'workload',
      header: 'Workload',
      cellClassName: 'tabular-nums',
      render: (t) => <span className="font-label text-label-md text-primary">{t.workload}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (t) => (
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedTeacher(t);
          }}
        >
          Assign
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout navbarTitle="Teacher Management" searchQuery={search} onSearchChange={setSearch}>
      <PageHeader
        title="Teacher Management"
        subtitle="Manage faculty accounts, department assignments, subject allocations, and teaching workload."
        actions={
          <Button icon="person_add" onClick={() => setModalOpen(true)}>
            Add Faculty
          </Button>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-8 overflow-hidden">
          <DataTable
            columns={columns}
            data={filtered}
            keyExtractor={(t) => t.id}
            onRowClick={(t) => setSelectedTeacher(t)}
          />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-5">
          <header className="flex items-center gap-3.5 pb-4 border-b border-outline-variant">
            <img
              src={ASSETS.avatarTeacher}
              alt={selectedTeacher.name}
              className="w-12 h-12 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-headline text-title-lg text-on-surface truncate">
                {selectedTeacher.name}
              </h2>
              <p className="text-body-sm text-on-surface-variant truncate">
                {selectedTeacher.email}
              </p>
            </div>
          </header>

          <div className="flex flex-col gap-3">
            <p className="font-label text-label-md text-on-surface">
              Subject &amp; Workload Allocation
            </p>
            <div className="p-3 rounded bg-surface-container border border-outline-variant flex items-center justify-between">
              <div>
                <p className="font-label text-label-md text-on-surface">
                  Machine Learning (6CS4-01)
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  Sem VI • Sec A &amp; B (132 students)
                </p>
              </div>
              <span className="font-label text-label-sm text-primary tabular-nums">10 hrs</span>
            </div>
            <div className="p-3 rounded bg-surface-container border border-outline-variant flex items-center justify-between">
              <div>
                <p className="font-label text-label-md text-on-surface">
                  Data Structures (4CS3-02)
                </p>
                <p className="text-body-sm text-on-surface-variant">Sem IV • Sec A (66 students)</p>
              </div>
              <span className="font-label text-label-sm text-primary tabular-nums">8 hrs</span>
            </div>
          </div>
        </Card>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Faculty Member"
        subtitle="Create a faculty account and assign a primary department."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-faculty-form">
              Save Faculty
            </Button>
          </>
        }
      >
        <form id="add-faculty-form" onSubmit={handleAddTeacher} className="flex flex-col gap-4">
          <FormInput
            id="fac-name"
            label="Faculty Name"
            placeholder="e.g. Dr. Neha Kulshrestha"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <FormInput
            id="fac-id"
            label="Employee ID"
            placeholder="e.g. FAC-142"
            value={facId}
            onChange={(e) => setFacId(e.target.value)}
            required
          />
          <FormSelect
            id="fac-dept"
            label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value as 'CSE' | 'ECE' | 'IT' | 'ME')}
            options={[
              { value: 'CSE', label: 'Computer Science & Engg. (CSE)' },
              { value: 'IT', label: 'Information Technology (IT)' },
              { value: 'ECE', label: 'Electronics & Comm. (ECE)' },
              { value: 'ME', label: 'Mechanical Engg. (ME)' },
            ]}
          />
        </form>
      </Modal>
    </AdminLayout>
  );
}
