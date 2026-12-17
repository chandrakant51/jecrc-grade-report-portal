import { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import {
  Button,
  Card,
  DashboardCard,
  DataTable,
  PageHeader,
  TableColumn,
  ToastBanner,
} from '../../components/ui';

interface DeptStatRow {
  department: string;
  students: string;
  avgSgpa: string;
  passPct: string;
}

const DEPT_STATS: DeptStatRow[] = [
  {
    department: 'Computer Science & Engineering',
    students: '1,420',
    avgSgpa: '8.48',
    passPct: '95.2%',
  },
  {
    department: 'Information Technology',
    students: '960',
    avgSgpa: '8.31',
    passPct: '93.8%',
  },
  {
    department: 'Electronics & Communication',
    students: '840',
    avgSgpa: '7.94',
    passPct: '89.6%',
  },
];

export function AdminReportsPage() {
  const [toast, setToast] = useState<string | null>(null);

  const columns: TableColumn<DeptStatRow>[] = [
    {
      key: 'department',
      header: 'Department',
      render: (r) => <span className="font-label text-label-lg text-on-surface">{r.department}</span>,
    },
    {
      key: 'students',
      header: 'Students',
      cellClassName: 'tabular-nums',
      render: (r) => r.students,
    },
    {
      key: 'avgSgpa',
      header: 'Avg SGPA',
      cellClassName: 'tabular-nums font-semibold text-primary',
      render: (r) => r.avgSgpa,
    },
    {
      key: 'passPct',
      header: 'Pass %',
      cellClassName: 'tabular-nums font-semibold text-success',
      render: (r) => r.passPct,
    },
    {
      key: 'export',
      header: 'Export',
      align: 'right',
      render: (r) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setToast(`Exported ${r.department} academic summary CSV.`)}
        >
          Export CSV
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout navbarTitle="Reports & Analytics">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Department-wise pass/fail statistics, SGPA/CGPA distributions, and downloadable academic reports."
        actions={
          <Button
            icon="download"
            onClick={() => setToast('Full institutional academic report downloaded.')}
          >
            Download Full Report
          </Button>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="University Pass Rate"
          value="92.4%"
          valueTone="success"
          meta="4,453 Passed • 367 Backlogs"
        />
        <DashboardCard
          title="Mean Institutional CGPA"
          value="8.18"
          valueTone="primary"
          meta="Up from 7.96 last session"
        />
        <DashboardCard
          title="First Division w/ Honours"
          value="38.6%"
          valueTone="secondary"
          meta="CGPA ≥ 8.50 across all branches"
        />
      </section>

      <Card className="overflow-hidden">
        <header className="p-5 border-b border-outline-variant">
          <h2 className="font-headline text-title-lg text-on-surface">
            Department-wise SGPA &amp; Pass Statistics
          </h2>
        </header>
        <DataTable columns={columns} data={DEPT_STATS} keyExtractor={(r) => r.department} />
      </Card>
    </AdminLayout>
  );
}
