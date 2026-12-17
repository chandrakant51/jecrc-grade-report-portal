import { useMemo, useState } from 'react';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Card, DataTable, FormSelect, PageHeader, TableColumn } from '../../components/ui';

interface AssignedStudentRow {
  enrollment: string;
  name: string;
  subject: string;
  internal: number;
  endTerm: number;
  grade: string;
  gradeTone: 'success' | 'primary';
}

const ASSIGNED_STUDENTS: AssignedStudentRow[] = [
  {
    enrollment: '23EJCCS042',
    name: 'Aarav Sharma',
    subject: '6CS4-01',
    internal: 36,
    endTerm: 52,
    grade: 'A+ (88%)',
    gradeTone: 'success',
  },
  {
    enrollment: '23EJCCS043',
    name: 'Diya Bansal',
    subject: '6CS4-01',
    internal: 38,
    endTerm: 55,
    grade: 'O (93%)',
    gradeTone: 'success',
  },
  {
    enrollment: '23EJCCS044',
    name: 'Karan Malhotra',
    subject: '6CS4-01',
    internal: 28,
    endTerm: 41,
    grade: 'B+ (69%)',
    gradeTone: 'primary',
  },
  {
    enrollment: '24EJCCS011',
    name: 'Sneha Rathore',
    subject: '4CS3-02',
    internal: 35,
    endTerm: 50,
    grade: 'A+ (85%)',
    gradeTone: 'success',
  },
];

export function TeacherStudentsPage() {
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('6CS4-01');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ASSIGNED_STUDENTS.filter(
      (s) =>
        s.subject === subject &&
        (!q || s.name.toLowerCase().includes(q) || s.enrollment.toLowerCase().includes(q))
    );
  }, [search, subject]);

  const columns: TableColumn<AssignedStudentRow>[] = [
    {
      key: 'enrollment',
      header: 'Enrollment No.',
      cellClassName: 'font-semibold text-primary tabular-nums',
      render: (r) => r.enrollment,
    },
    { key: 'name', header: 'Student Name', render: (r) => r.name },
    { key: 'internal', header: 'Internal (40)', cellClassName: 'tabular-nums', render: (r) => r.internal },
    { key: 'endTerm', header: 'End-Term (60)', cellClassName: 'tabular-nums', render: (r) => r.endTerm },
    {
      key: 'grade',
      header: 'Grade',
      cellClassName: 'tabular-nums',
      render: (r) => (
        <span className={`font-semibold ${r.gradeTone === 'success' ? 'text-success' : 'text-primary'}`}>
          {r.grade}
        </span>
      ),
    },
  ];

  return (
    <TeacherLayout navbarTitle="Assigned Students" searchQuery={search} onSearchChange={setSearch}>
      <PageHeader
        title="Assigned Students"
        subtitle="View academic standing and subject performance for students in your classes."
        actions={
          <FormSelect
            aria-label="Filter by Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            options={[
              { value: '6CS4-01', label: '6CS4-01: Machine Learning (Sec A)' },
              { value: '4CS3-02', label: '4CS3-02: Data Structures (Sec A)' },
            ]}
          />
        }
      />

      <Card className="overflow-hidden">
        <DataTable columns={columns} data={filtered} keyExtractor={(r) => r.enrollment} />
      </Card>
    </TeacherLayout>
  );
}
