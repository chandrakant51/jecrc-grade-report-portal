import { Link } from 'react-router-dom';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Badge, Button, Card, PageHeader } from '../../components/ui';
import { ROUTES } from '../../config/navigation';

const ASSIGNED_SUBJECTS = [
  {
    meta: '6CS4-01 • Theory (4 Credits)',
    title: 'Machine Learning & Pattern Recognition',
    students: '68 Students',
    batch: 'B.Tech CSE • Semester VI • Section A',
  },
  {
    meta: '6CS4-21 • Practical (2 Credits)',
    title: 'Machine Learning Lab',
    students: '68 Students',
    batch: 'B.Tech CSE • Semester VI • Batch A1 & A2',
  },
  {
    meta: '4CS3-02 • Theory (4 Credits)',
    title: 'Data Structures & Algorithms',
    students: '64 Students',
    batch: 'B.Tech CSE • Semester IV • Section A',
  },
];

export function TeacherSubjectsPage() {
  return (
    <TeacherLayout navbarTitle="My Subjects">
      <PageHeader
        title="My Subjects"
        subtitle="Courses and laboratory sections assigned to you for Academic Session 2026-27."
      />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ASSIGNED_SUBJECTS.map((sub) => (
          <Card key={sub.meta} className="p-6 flex flex-col justify-between gap-4">
            <header className="flex items-start justify-between gap-3">
              <div>
                <p className="font-label text-label-sm text-secondary">{sub.meta}</p>
                <h2 className="font-headline text-title-lg text-on-surface mt-1">{sub.title}</h2>
              </div>
              <Badge variant="primary">{sub.students}</Badge>
            </header>

            <p className="text-body-sm text-on-surface-variant">{sub.batch}</p>

            <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
              <Link
                to={ROUTES.teacherStudents}
                className="font-label text-label-md text-secondary hover:underline"
              >
                View Roster
              </Link>
              <Link to={ROUTES.teacherMarksEntry}>
                <Button size="md">Enter Marks</Button>
              </Link>
            </footer>
          </Card>
        ))}
      </section>
    </TeacherLayout>
  );
}
