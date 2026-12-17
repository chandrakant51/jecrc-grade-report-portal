import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, DashboardCard, Icon, PageHeader } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

export function TeacherDashboardPage() {
  const [search, setSearch] = useState('');

  return (
    <TeacherLayout
      navbarTitle="Teacher Dashboard"
      searchQuery={search}
      onSearchChange={setSearch}
    >
      <PageHeader
        title="Teacher Dashboard"
        subtitle="Welcome back, Dr. Anurag Sharma • Department of Computer Science & Engineering"
        actions={
          <Link to={ROUTES.teacherMarksEntry}>
            <Button icon="edit_note">Enter Student Marks</Button>
          </Link>
        }
      />

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        <DashboardCard
          title="Assigned Subjects"
          value="4"
          meta="Theory + Lab"
          metaTone="secondary"
          icon="menu_book"
          iconTone="primary"
        />
        <DashboardCard
          title="Assigned Students"
          value="264"
          meta="Sem IV & VI"
          metaTone="neutral"
          icon="groups"
          iconTone="secondary"
        />
        <DashboardCard
          title="Pending Submissions"
          value="2"
          valueTone="warning"
          meta="Due 20 Dec"
          metaTone="warning"
          icon="pending_actions"
          iconTone="warning"
        />
        <DashboardCard
          title="Approved Batches"
          value="6"
          valueTone="success"
          meta="100% Locked"
          metaTone="success"
          icon="verified"
          iconTone="success"
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface">
              Upcoming Examinations &amp; Deadlines
            </h2>
          </header>
          <div className="divide-y divide-outline-variant">
            <div className="py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-label text-label-lg text-on-surface">
                  Machine Learning Lab (6CS4-21) Viva
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  B.Tech CSE Sem VI • Lab 3, Block A
                </p>
              </div>
              <Badge variant="primary">19 Dec 2026</Badge>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-label text-label-lg text-on-surface">
                  Data Structures (4CS3-02) Marks Lock
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  Internal + Mid-Term Submission Cutoff
                </p>
              </div>
              <Badge variant="warning">20 Dec 2026</Badge>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-on-surface">Recent Activity</h2>
          <ul className="flex flex-col gap-3.5 text-body-md">
            <li className="flex items-start gap-3">
              <Icon name="check_circle" className="text-success text-title-lg mt-0.5" />
              <div>
                <p className="text-on-surface">Submitted 6CS4-01 marks for Admin approval</p>
                <p className="text-body-sm text-on-surface-variant">Yesterday at 4:15 PM</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="save" className="text-secondary text-title-lg mt-0.5" />
              <div>
                <p className="text-on-surface">Saved draft marks for 4CS3-02 (Sec A)</p>
                <p className="text-body-sm text-on-surface-variant">2 days ago</p>
              </div>
            </li>
          </ul>
        </Card>
      </section>
    </TeacherLayout>
  );
}
