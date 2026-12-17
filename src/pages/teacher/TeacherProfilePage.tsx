import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Card } from '../../components/ui';
import { ASSETS } from '../../config/navigation';

export function TeacherProfilePage() {
  return (
    <TeacherLayout navbarTitle="Notifications & Profile">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-5 p-6 flex flex-col gap-4">
          <div className="flex items-center gap-4 pb-4 border-b border-outline-variant">
            <img
              src={ASSETS.avatarTeacher}
              alt="Dr. Anurag Sharma"
              className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div>
              <h1 className="font-headline text-title-lg text-primary">Dr. Anurag Sharma</h1>
              <p className="text-body-sm text-on-surface-variant">Associate Professor • FAC-104</p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 text-body-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Email:</span>
              <span className="font-semibold text-on-surface">anurag.sharma@jecrc.ac.in</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Department:</span>
              <span className="font-semibold text-on-surface">Computer Science &amp; Engg.</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Qualification:</span>
              <span className="font-semibold text-on-surface">Ph.D. (Machine Learning)</span>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-7 p-6 flex flex-col gap-4">
          <h2 className="font-headline text-title-lg text-on-surface">
            Controller &amp; Exam Notifications
          </h2>
          <div className="divide-y divide-outline-variant">
            <div className="py-3.5">
              <p className="font-label text-label-md text-primary">End-Term Marks Lock Reminder</p>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                All Odd Semester theory marks must be submitted for HOD verification by 20 Dec 2026.
              </p>
            </div>
            <div className="py-3.5">
              <p className="font-label text-label-md text-on-surface">
                6CS4-21 Practical Marks Approved
              </p>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                Controller of Examinations approved your Machine Learning Lab marksheet.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </TeacherLayout>
  );
}
