import { useState } from 'react';
import { StudentLayout } from '../../layouts/RoleLayouts';
import { Badge, Card, DataTable, FormSelect, PageHeader, TableColumn } from '../../components/ui';
import { STUDENT_SEMESTER_SUBJECTS } from '../../data/mockPortalData';

type SubjectResult = (typeof STUDENT_SEMESTER_SUBJECTS)[number];

export function StudentResultsPage() {
  const [semester, setSemester] = useState('sem5');

  const columns: TableColumn<SubjectResult>[] = [
    {
      key: 'code',
      header: 'Code',
      cellClassName: 'font-semibold text-primary tabular-nums',
      render: (r) => r.code,
    },
    { key: 'name', header: 'Subject Name', render: (r) => r.name },
    { key: 'credits', header: 'Credits', cellClassName: 'tabular-nums', render: (r) => r.credits },
    { key: 'internal', header: 'Internal', cellClassName: 'tabular-nums', render: (r) => r.internal },
    { key: 'external', header: 'External', cellClassName: 'tabular-nums', render: (r) => r.external },
    {
      key: 'total',
      header: 'Total',
      cellClassName: 'font-semibold tabular-nums',
      render: (r) => r.total,
    },
    {
      key: 'grade',
      header: 'Grade',
      cellClassName: 'font-semibold text-primary tabular-nums',
      render: (r) => `${r.grade} (${r.points})`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge variant="success">{r.status}</Badge>,
    },
  ];

  const sgpaLabel =
    semester === 'sem5' ? '9.05' : semester === 'sem4' ? '8.84' : '8.76';

  return (
    <StudentLayout navbarTitle="Semester Results">
      <PageHeader
        title={`B.Tech ${semester === 'sem5' ? 'Semester V' : semester === 'sem4' ? 'Semester IV' : 'Semester III'} Results`}
        subtitle={`SGPA: ${sgpaLabel} • Result Status: PASS`}
        actions={
          <FormSelect
            aria-label="Select Semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            options={[
              { value: 'sem5', label: 'Semester V (2026)' },
              { value: 'sem4', label: 'Semester IV (2025)' },
              { value: 'sem3', label: 'Semester III (2025)' },
            ]}
          />
        }
      />

      <Card className="overflow-hidden">
        <DataTable
          columns={columns}
          data={STUDENT_SEMESTER_SUBJECTS}
          keyExtractor={(r) => r.code}
        />
      </Card>
    </StudentLayout>
  );
}
