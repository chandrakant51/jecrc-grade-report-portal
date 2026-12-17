import { Link } from 'react-router-dom';
import { StudentLayout } from '../../layouts/RoleLayouts';
import { Badge, Card, DataTable, PageHeader, TableColumn } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

interface HistoryRow {
  semester: string;
  year: string;
  credits: number;
  sgpa: string;
  status: string;
}

const HISTORY: HistoryRow[] = [
  { semester: 'Semester V', year: '2025-26', credits: 26, sgpa: '9.05', status: 'Pass' },
  { semester: 'Semester IV', year: '2024-25', credits: 26, sgpa: '8.84', status: 'Pass' },
  { semester: 'Semester III', year: '2024-25', credits: 26, sgpa: '8.76', status: 'Pass' },
  { semester: 'Semester II', year: '2023-24', credits: 25, sgpa: '8.72', status: 'Pass' },
  { semester: 'Semester I', year: '2023-24', credits: 25, sgpa: '8.65', status: 'Pass' },
];

export function StudentHistoryPage() {
  const columns: TableColumn<HistoryRow>[] = [
    {
      key: 'semester',
      header: 'Semester',
      cellClassName: 'font-semibold text-primary',
      render: (r) => r.semester,
    },
    { key: 'year', header: 'Academic Year', cellClassName: 'tabular-nums', render: (r) => r.year },
    { key: 'credits', header: 'Credits', cellClassName: 'tabular-nums', render: (r) => r.credits },
    {
      key: 'sgpa',
      header: 'SGPA',
      cellClassName: 'font-semibold tabular-nums',
      render: (r) => r.sgpa,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge variant="success">{r.status}</Badge>,
    },
    {
      key: 'marksheet',
      header: 'Marksheet',
      align: 'right',
      render: () => (
        <Link
          to={ROUTES.studentMarksheet}
          className="font-label text-label-md text-secondary hover:underline"
        >
          View PDF
        </Link>
      ),
    },
  ];

  return (
    <StudentLayout navbarTitle="Result History">
      <PageHeader
        title="Result History"
        subtitle="Year-wise academic records and published semester results."
      />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={HISTORY} keyExtractor={(r) => r.semester} />
      </Card>
    </StudentLayout>
  );
}
