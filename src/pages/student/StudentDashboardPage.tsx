import { Link } from 'react-router-dom';
import { StudentLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, DashboardCard, PageHeader } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

export function StudentDashboardPage() {
  return (
    <StudentLayout navbarTitle="Student Academic Portal">
      <PageHeader
        title="Welcome, Aarav Sharma"
        subtitle="B.Tech Computer Science & Engineering • Semester VI (Section A)"
        actions={
          <Link to={ROUTES.studentMarksheet}>
            <Button icon="download">Download PDF Marksheet</Button>
          </Link>
        }
      />

      {/* 4 Student Academic KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        <DashboardCard
          title="Latest SGPA (Sem V)"
          value="9.05"
          badge={<Badge variant="success">Pass</Badge>}
        />
        <DashboardCard
          title="Overall CGPA"
          value="8.92"
          valueTone="secondary"
          meta="Honours"
          metaTone="success"
        />
        <DashboardCard title="Current Semester" value="Sem VI" meta="2026-27" />
        <DashboardCard title="Credits Earned" value="128" meta="of 160" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">
                Academic Performance (SGPA)
              </h2>
              <p className="text-body-sm text-on-surface-variant">Semester I – V progression</p>
            </div>
            <Link
              to={ROUTES.studentAnalytics}
              className="font-label text-label-md text-secondary hover:underline"
            >
              Full Analytics
            </Link>
          </header>

          <svg
            viewBox="0 0 560 180"
            className="w-full h-44 overflow-visible"
            role="img"
            aria-label="SGPA progression chart from 8.65 to 9.05"
          >
            <line x1="30" y1="30" x2="540" y2="30" stroke="#E0E2EB" strokeDasharray="4 4" />
            <line x1="30" y1="90" x2="540" y2="90" stroke="#E0E2EB" strokeDasharray="4 4" />
            <line x1="30" y1="150" x2="540" y2="150" stroke="#E0E2EB" />
            <path
              d="M 60 95 L 170 84 L 280 78 L 390 68 L 500 45"
              fill="none"
              stroke="#245B91"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {[
              { cx: 60, cy: 95 },
              { cx: 170, cy: 84 },
              { cx: 280, cy: 78 },
              { cx: 390, cy: 68 },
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
            <circle cx="500" cy="45" r="6" fill="#102D50" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="60" y="170" textAnchor="middle" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
              Sem I (8.65)
            </text>
            <text x="170" y="170" textAnchor="middle" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
              Sem II (8.72)
            </text>
            <text x="280" y="170" textAnchor="middle" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
              Sem III (8.76)
            </text>
            <text x="390" y="170" textAnchor="middle" fill="#38485D" fontSize="11" fontFamily="Inter, sans-serif">
              Sem IV (8.84)
            </text>
            <text
              x="500"
              y="170"
              textAnchor="middle"
              fill="#102D50"
              fontWeight="600"
              fontSize="11"
              fontFamily="Inter, sans-serif"
            >
              Sem V (9.05)
            </text>
          </svg>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-on-surface">Recent Notifications</h2>
          <div className="divide-y divide-outline-variant">
            <div className="py-3">
              <p className="font-label text-label-md text-primary">
                Semester V Official Marksheet Published
              </p>
              <p className="text-body-sm text-on-surface-variant">Available for A4 PDF download.</p>
            </div>
            <div className="py-3">
              <p className="font-label text-label-md text-on-surface">
                Semester VI End-Term Exams Completed
              </p>
              <p className="text-body-sm text-on-surface-variant">
                Results under COE verification.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </StudentLayout>
  );
}
