import React, { useMemo, useState } from 'react';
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
import { ASSETS } from '../../config/navigation';
import { INITIAL_STUDENTS, StudentRecord } from '../../data/mockPortalData';

export function AdminStudentsPage() {
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [semFilter, setSemFilter] = useState('all');
  const [secFilter, setSecFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord>(INITIAL_STUDENTS[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [newName, setNewName] = useState('');
  const [newEnrollment, setNewEnrollment] = useState('');
  const [newBranch, setNewBranch] = useState<'CSE' | 'IT' | 'ECE' | 'ME'>('CSE');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      const okBranch = branchFilter === 'all' || s.branch === branchFilter;
      const okSem = semFilter === 'all' || s.semester === semFilter;
      const okSec = secFilter === 'all' || s.section === secFilter;
      const okQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.enrollment.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      return okBranch && okSem && okSec && okQuery;
    });
  }, [students, search, branchFilter, semFilter, secFilter]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEnrollment.trim()) return;
    const created: StudentRecord = {
      id: `stu-${Date.now()}`,
      name: newName.trim(),
      enrollment: newEnrollment.trim().toUpperCase(),
      email: `${newEnrollment.trim().toLowerCase()}@jecrc.ac.in`,
      branch: newBranch,
      semester: 'Sem VI',
      section: 'A',
      cgpa: '8.50',
      status: 'Active',
    };
    setStudents((prev) => [created, ...prev]);
    setSelectedStudent(created);
    setNewName('');
    setNewEnrollment('');
    setIsModalOpen(false);
    setToast(`Student ${created.name} (${created.enrollment}) enrolled successfully.`);
  };

  const columns: TableColumn<StudentRecord>[] = [
    {
      key: 'student',
      header: 'Student',
      render: (s) => (
        <div>
          <p className="font-label text-label-lg text-on-surface">{s.name}</p>
          <p className="text-body-sm text-on-surface-variant tabular-nums">
            {s.enrollment} • Sec {s.section}
          </p>
        </div>
      ),
    },
    {
      key: 'branch',
      header: 'Branch & Sem',
      render: (s) => (
        <div>
          <p className="text-body-md text-on-surface">B.Tech {s.branch}</p>
          <p className="text-body-sm text-on-surface-variant">{s.semester}</p>
        </div>
      ),
    },
    {
      key: 'cgpa',
      header: 'CGPA',
      cellClassName: 'tabular-nums',
      render: (s) => <span className="font-label text-label-lg text-primary">{s.cgpa}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (s) => (
        <Badge variant="success" withDot>
          {s.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (s) => (
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedStudent(s);
          }}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout
      navbarTitle="Student Management"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      <PageHeader
        title="Student Management"
        subtitle="Manage student enrollments, branch/semester assignments, and academic records."
        actions={
          <Button icon="person_add" onClick={() => setIsModalOpen(true)}>
            Add Student
          </Button>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      {/* Filter Bar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <FormSelect
            aria-label="Filter by Branch"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Branches' },
              { value: 'CSE', label: 'B.Tech CSE' },
              { value: 'IT', label: 'B.Tech IT' },
              { value: 'ECE', label: 'B.Tech ECE' },
              { value: 'ME', label: 'B.Tech ME' },
            ]}
          />
          <FormSelect
            aria-label="Filter by Semester"
            value={semFilter}
            onChange={(e) => setSemFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Semesters' },
              { value: 'Sem VI', label: 'Semester VI' },
              { value: 'Sem IV', label: 'Semester IV' },
              { value: 'Sem II', label: 'Semester II' },
            ]}
          />
          <FormSelect
            aria-label="Filter by Section"
            value={secFilter}
            onChange={(e) => setSecFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Sections' },
              { value: 'A', label: 'Section A' },
              { value: 'B', label: 'Section B' },
            ]}
          />
        </div>
        <p className="text-body-sm text-on-surface-variant tabular-nums">
          Showing {filtered.length} of 4,820 students
        </p>
      </Card>

      {/* Students Table + Selected Academic History Drawer Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-8 overflow-hidden">
          <DataTable
            columns={columns}
            data={filtered}
            keyExtractor={(s) => s.id}
            onRowClick={(s) => setSelectedStudent(s)}
          />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-5">
          <header className="flex items-center gap-3.5 pb-4 border-b border-outline-variant">
            <img
              src={ASSETS.avatarStudent}
              alt={selectedStudent.name}
              className="w-12 h-12 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-headline text-title-lg text-on-surface truncate">
                {selectedStudent.name}
              </h2>
              <p className="text-body-sm text-on-surface-variant truncate">
                {selectedStudent.email}
              </p>
            </div>
          </header>

          <div className="flex flex-col gap-2.5 text-body-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Enrollment No.:</span>
              <span className="font-semibold text-primary tabular-nums">
                {selectedStudent.enrollment}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Programme:</span>
              <span className="font-semibold text-on-surface">
                B.Tech {selectedStudent.branch} • {selectedStudent.semester}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Cumulative CGPA:</span>
              <span className="font-semibold text-success tabular-nums">{selectedStudent.cgpa}</span>
            </div>
          </div>

          <div className="p-3.5 rounded bg-surface-container border border-outline-variant flex flex-col gap-2">
            <p className="font-label text-label-sm text-primary">Recent Semester SGPA</p>
            <div className="flex justify-between text-body-sm tabular-nums">
              <span className="text-on-surface-variant">Semester V (2025-26)</span>
              <span className="font-semibold text-on-surface">9.05 (Pass)</span>
            </div>
            <div className="flex justify-between text-body-sm tabular-nums">
              <span className="text-on-surface-variant">Semester IV (2024-25)</span>
              <span className="font-semibold text-on-surface">8.84 (Pass)</span>
            </div>
          </div>
        </Card>
      </section>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Student"
        subtitle="Register a student into the JECRC Grade Portal directory."
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-student-form">
              Enroll Student
            </Button>
          </>
        }
      >
        <form id="add-student-form" onSubmit={handleAddStudent} className="flex flex-col gap-4">
          <FormInput
            id="new-stu-name"
            label="Full Name"
            placeholder="e.g. Ananya Verma"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <FormInput
            id="new-stu-roll"
            label="Enrollment Number"
            placeholder="e.g. 23EJCCS099"
            value={newEnrollment}
            onChange={(e) => setNewEnrollment(e.target.value)}
            required
          />
          <FormSelect
            id="new-stu-branch"
            label="Department / Branch"
            value={newBranch}
            onChange={(e) => setNewBranch(e.target.value as 'CSE' | 'IT' | 'ECE' | 'ME')}
            options={[
              { value: 'CSE', label: 'B.Tech CSE' },
              { value: 'IT', label: 'B.Tech IT' },
              { value: 'ECE', label: 'B.Tech ECE' },
              { value: 'ME', label: 'B.Tech ME' },
            ]}
          />
        </form>
      </Modal>
    </AdminLayout>
  );
}
