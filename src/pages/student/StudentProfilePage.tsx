import { StudentLayout } from '../../layouts/RoleLayouts';
import { Card } from '../../components/ui';
import { ASSETS } from '../../config/navigation';

export function StudentProfilePage() {
  return (
    <StudentLayout navbarTitle="My Profile">
      <Card className="p-6 sm:p-8 flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-outline-variant">
          <img
            src={ASSETS.avatarStudent}
            alt="Aarav Sharma"
            className="w-20 h-20 rounded-full object-cover border border-outline-variant shrink-0"
          />
          <div>
            <h1 className="font-headline text-headline-lg text-primary">Aarav Sharma</h1>
            <p className="text-body-md text-on-surface-variant tabular-nums">
              Enrollment No: 23EJCCS042 • Batch 2023–2027
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-body-md">
          <div>
            <p className="text-body-sm text-on-surface-variant">Institutional Email</p>
            <p className="font-semibold text-on-surface">aarav.23ejccs042@jecrc.ac.in</p>
          </div>
          <div>
            <p className="text-body-sm text-on-surface-variant">Department</p>
            <p className="font-semibold text-on-surface">Computer Science &amp; Engineering</p>
          </div>
          <div>
            <p className="text-body-sm text-on-surface-variant">Course</p>
            <p className="font-semibold text-on-surface">Bachelor of Technology (B.Tech)</p>
          </div>
          <div>
            <p className="text-body-sm text-on-surface-variant">Current Semester &amp; Section</p>
            <p className="font-semibold text-on-surface">Semester VI • Section A</p>
          </div>
          <div>
            <p className="text-body-sm text-on-surface-variant">Academic Session</p>
            <p className="font-semibold text-on-surface">2026-27 (Odd Semester)</p>
          </div>
          <div>
            <p className="text-body-sm text-on-surface-variant">Academic Standing</p>
            <p className="font-semibold text-success">Regular • No Backlogs</p>
          </div>
        </div>
      </Card>
    </StudentLayout>
  );
}
