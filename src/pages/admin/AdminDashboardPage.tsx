import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../layouts/RoleLayouts';
import {
  Badge,
  Button,
  Card,
  DashboardCard,
  DataTable,
  FormSelect,
  PageHeader,
  TableColumn,
  ToastBanner,
} from '../../components/ui';
import { ROUTES } from '../../config/navigation';
import { ApprovalQueueRow, INITIAL_APPROVAL_QUEUE } from '../../data/mockPortalData';

const DEPT_VERIFICATION = [
  { name: 'Computer Science (CSE)', pct: 96, ratio: '42/44', barClass: 'bg-primary' },
  { name: 'Information Technology (IT)', pct: 91, ratio: '29/32', barClass: 'bg-secondary' },
  { name: 'Electronics & Comm. (ECE)', pct: 82, ratio: '23/28', barClass: 'bg-accent' },
  { name: 'Mechanical Engineering (ME)', pct: 75, ratio: '18/24', barClass: 'bg-secondary' },
  { name: 'Civil Engineering (CE)', pct: 71, ratio: '10/14', barClass: 'bg-accent' },
];

export function AdminDashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [session, setSession] = useState('2026-27-odd');
  const [queue, setQueue] = useState<ApprovalQueueRow[]>(INITIAL_APPROVAL_QUEUE);
  const [toast, setToast] = useState<string | null>(null);

  const filteredQueue = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return queue.filter((row) => {
      const matchesDept = deptFilter === 'all' || row.dept === deptFilter;
      const matchesSearch =
        !q ||
        row.subject.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.faculty.toLowerCase().includes(q) ||
        row.dept.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [queue, deptFilter, searchQuery]);

  const handleApproveRow = (id: string) => {
    setQueue((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: 'Approved' } : row))
    );
    setToast('Subject marks approved and locked for result compilation.');
  };

  const columns: TableColumn<ApprovalQueueRow>[] = [
    {
      key: 'subject',
      header: 'Subject & Code',
      render: (row) => (
        <div>
          <p className="font-label text-label-lg text-on-surface">
            {row.subject} ({row.code})
          </p>
          <p className="text-body-sm text-on-surface-variant">
            B.Tech {row.dept} • {row.semester} • {row.studentCount} Students
          </p>
        </div>
      ),
    },
    {
      key: 'faculty',
      header: 'Faculty',
      render: (row) => (
        <div>
          <p className="text-body-md text-on-surface">{row.faculty}</p>
          <p className="text-body-sm text-on-surface-variant tabular-nums">{row.submittedDate}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => {
        const variant =
          row.status === 'Approved'
            ? 'success'
            : row.status === 'Revision Sent'
              ? 'error'
              : 'warning';
        return (
          <Badge variant={variant} withDot>
            {row.status}
          </Badge>
        );
      },
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (row) =>
        row.status === 'Approved' ? (
          <Link to={ROUTES.adminMarksApproval}>
            <Button variant="outline" size="sm">
              View
            </Button>
          </Link>
        ) : (
          <Button size="sm" onClick={() => handleApproveRow(row.id)}>
            Approve
          </Button>
        ),
    },
  ];

  return (
    <AdminLayout
      navbarTitle="Admin Dashboard"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <PageHeader
        title="Admin Dashboard"
        subtitle="JECRC Foundation College • Academic Session 2026-27 (Odd Semester)"
        actions={
          <>
            <FormSelect
              aria-label="Select Academic Session"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              options={[
                { value: '2026-27-odd', label: 'Session 2026-27 (Odd)' },
                { value: '2025-26-even', label: 'Session 2025-26 (Even)' },
                { value: '2025-26-odd', label: 'Session 2025-26 (Odd)' },
              ]}
            />
            <Button
              icon="publish"
              onClick={() =>
                setToast('Verified semester results queued for student portal publication.')
              }
            >
              Publish Results
            </Button>
          </>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      {/* 4 KPI Summary Cards */}
      <section
        aria-label="Institutional Overview"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
      >
        <DashboardCard
          title="Total Students"
          value="4,820"
          meta="+6.4% YoY"
          metaTone="success"
          icon="school"
          iconTone="primary"
        />
        <DashboardCard
          title="Total Teachers"
          value="248"
          meta="12 Depts"
          metaTone="secondary"
          icon="badge"
          iconTone="secondary"
        />
        <DashboardCard
          title="Departments"
          value="8"
          meta="B.Tech & M.Tech"
          metaTone="neutral"
          icon="account_balance"
          iconTone="primary"
        />
        <DashboardCard
          title="Active Subjects"
          value="142"
          meta="14 pending"
          metaTone="warning"
          icon="menu_book"
          iconTone="secondary"
        />
      </section>

      {/* Charts Row: Academic Performance & Department Verification */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Academic Performance Trend
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                University-wide semester pass percentage (2024–2026)
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" aria-hidden="true" />
              <span>Pass Rate %</span>
            </span>
          </header>

          <div className="w-full pt-2">
            <svg
              viewBox="0 0 640 220"
              className="w-full h-52 overflow-visible"
              role="img"
              aria-label="Academic Performance line chart showing pass rate rising from 84% to 92.4%"
            >
              <defs>
                <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4B83C3" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#4B83C3" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="40" y1="30" x2="620" y2="30" stroke="#E0E2EB" strokeDasharray="4 4" />
              <line x1="40" y1="80" x2="620" y2="80" stroke="#E0E2EB" strokeDasharray="4 4" />
              <line x1="40" y1="130" x2="620" y2="130" stroke="#E0E2EB" strokeDasharray="4 4" />
              <line x1="40" y1="180" x2="620" y2="180" stroke="#E0E2EB" />

              <text x="8" y="34" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
                100%
              </text>
              <text x="14" y="84" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
                85%
              </text>
              <text x="14" y="134" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
                70%
              </text>
              <text x="14" y="184" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
                55%
              </text>

              <path
                d="M 70 112 L 170 96 L 270 102 L 370 76 L 470 64 L 580 54 L 580 180 L 70 180 Z"
                fill="url(#perfFill)"
              />
              <path
                d="M 70 112 L 170 96 L 270 102 L 370 76 L 470 64 L 580 54"
                fill="none"
                stroke="#245B91"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {[
                { cx: 70, cy: 112 },
                { cx: 170, cy: 96 },
                { cx: 270, cy: 102 },
                { cx: 370, cy: 76 },
                { cx: 470, cy: 64 },
              ].map((pt) => (
                <circle
                  key={pt.cx}
                  cx={pt.cx}
                  cy={pt.cy}
                  r="5"
                  fill="#FFFFFF"
                  stroke="#245B91"
                  strokeWidth="2.5"
                />
              ))}
              <circle cx="580" cy="54" r="6" fill="#102D50" stroke="#FFFFFF" strokeWidth="2.5" />

              <rect x="536" y="18" width="76" height="24" rx="6" fill="#102D50" />
              <text
                x="574"
                y="34"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                92.4%
              </text>

              {[
                { x: 70, label: '2024 Odd' },
                { x: 170, label: '2024 Even' },
                { x: 270, label: '2025 Odd' },
                { x: 370, label: '2025 Even' },
                { x: 470, label: '2026 Odd' },
              ].map((lbl) => (
                <text
                  key={lbl.label}
                  x={lbl.x}
                  y="204"
                  textAnchor="middle"
                  fill="#38485D"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {lbl.label}
                </text>
              ))}
              <text
                x="580"
                y="204"
                textAnchor="middle"
                fill="#102D50"
                fontWeight="600"
                fontSize="11"
                fontFamily="Inter, sans-serif"
              >
                Current
              </text>
            </svg>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Department Verification
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                Marks entry &amp; HOD sign-off completion
              </p>
            </div>
            <span className="font-label text-label-md text-secondary tabular-nums">86% Overall</span>
          </header>

          <div className="flex flex-col gap-4">
            {DEPT_VERIFICATION.map((dept) => (
              <div key={dept.name} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-body-sm">
                  <span className="font-label text-label-md text-on-surface">{dept.name}</span>
                  <span className="text-body-sm text-on-surface-variant tabular-nums">
                    {dept.pct}% ({dept.ratio})
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                  <div className={`h-full rounded-full ${dept.barClass}`} style={{ width: `${dept.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Marks Approval Queue & Quick Release Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-8 overflow-hidden flex flex-col">
          <header className="p-6 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">Marks Approval Queue</h2>
              <p className="text-body-sm text-on-surface-variant">
                Review and approve faculty-submitted internal, external, and practical marks.
              </p>
            </div>
            <FormSelect
              aria-label="Filter by Department"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Departments' },
                { value: 'CSE', label: 'CSE' },
                { value: 'ECE', label: 'ECE' },
                { value: 'IT', label: 'IT' },
                { value: 'ME', label: 'ME' },
              ]}
            />
          </header>

          <DataTable
            columns={columns}
            data={filteredQueue}
            keyExtractor={(row) => row.id}
            emptyMessage="No approval submissions match your filter."
          />
        </Card>

        <Card className="lg:col-span-4 p-6 flex flex-col gap-5">
          <header className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Ready for Publication
              </h2>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                B.Tech CSE • Semester VI
              </p>
            </div>
            <Badge variant="success">Verified</Badge>
          </header>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded bg-surface-container border border-outline-variant">
              <p className="text-body-sm text-on-surface-variant">Pass Rate</p>
              <p className="font-headline text-title-lg text-success tabular-nums">94.2%</p>
            </div>
            <div className="p-3 rounded bg-surface-container border border-outline-variant">
              <p className="text-body-sm text-on-surface-variant">Avg SGPA</p>
              <p className="font-headline text-title-lg text-primary tabular-nums">8.41</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              fullWidth
              icon="workspace_premium"
              onClick={() =>
                setToast('B.Tech CSE Sem VI results published to Student Dashboard.')
              }
            >
              Release CSE Sem VI Results
            </Button>
            <Link to={ROUTES.adminResults}>
              <Button variant="outline" fullWidth>
                Open Result Publication
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </AdminLayout>
  );
}
