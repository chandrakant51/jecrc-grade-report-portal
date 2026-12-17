import { Link } from 'react-router-dom';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, DataTable, PageHeader, TableColumn } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

interface SubmissionRow {
  subject: string;
  details: string;
  submitted: string;
  status: 'Pending Approval' | 'Draft' | 'Approved';
  remarks: string;
}

const SUBMISSIONS: SubmissionRow[] = [
  {
    subject: '6CS4-01 • Machine Learning',
    details: 'End-Term + Internal (68 Students)',
    submitted: '16 Dec 2026',
    status: 'Pending Approval',
    remarks: 'Awaiting COE sign-off',
  },
  {
    subject: '4CS3-02 • Data Structures',
    details: 'Mid-Term (64 Students)',
    submitted: 'Draft saved',
    status: 'Draft',
    remarks: '2 absent students remaining',
  },
  {
    subject: '6CS4-21 • Machine Learning Lab',
    details: 'Practical (68 Students)',
    submitted: '12 Dec 2026',
    status: 'Approved',
    remarks: 'Verified by HOD & COE',
  },
];

export function TeacherSubmissionsPage() {
  const columns: TableColumn<SubmissionRow>[] = [
    {
      key: 'subject',
      header: 'Subject & Exam',
      render: (r) => (
        <div>
          <p className="font-label text-label-lg text-on-surface">{r.subject}</p>
          <p className="text-body-sm text-on-surface-variant">{r.details}</p>
        </div>
      ),
    },
    {
      key: 'submitted',
      header: 'Submitted',
      cellClassName: 'tabular-nums text-body-sm text-on-surface-variant',
      render: (r) => r.submitted,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <Badge
          variant={
            r.status === 'Approved' ? 'success' : r.status === 'Draft' ? 'primary' : 'warning'
          }
        >
          {r.status}
        </Badge>
      ),
    },
    {
      key: 'remarks',
      header: 'Remarks',
      cellClassName: 'text-body-sm text-on-surface-variant',
      render: (r) => r.remarks,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (r) =>
        r.status === 'Approved' ? (
          <Button variant="outline" size="sm" disabled>
            Locked
          </Button>
        ) : r.status === 'Draft' ? (
          <Link to={ROUTES.teacherMarksEntry}>
            <Button size="sm">Resume</Button>
          </Link>
        ) : (
          <Link to={ROUTES.teacherMarksEntry}>
            <Button variant="outline" size="sm">
              View
            </Button>
          </Link>
        ),
    },
  ];

  return (
    <TeacherLayout navbarTitle="Submission Status">
      <PageHeader
        title="Submission Status"
        subtitle="Track draft mark sheets, pending controller approvals, approved batches, and revision requests."
      />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={SUBMISSIONS} keyExtractor={(r) => r.subject} />
      </Card>
    </TeacherLayout>
  );
}
