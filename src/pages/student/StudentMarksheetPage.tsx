import { StudentLayout } from '../../layouts/RoleLayouts';
import { Button } from '../../components/ui';
import { ASSETS } from '../../config/navigation';
import { STUDENT_SEMESTER_SUBJECTS } from '../../data/mockPortalData';

export function StudentMarksheetPage() {
  return (
    <StudentLayout
      navbarTitle="Official A4 Marksheet Preview"
      maxWidthClass="max-w-5xl"
      navbarRightSlot={
        <Button icon="download" size="md" onClick={() => window.print()}>
          Download PDF
        </Button>
      }
    >
      <div className="flex justify-end lg:hidden print:hidden">
        <Button icon="download" size="md" onClick={() => window.print()}>
          Download PDF
        </Button>
      </div>

      {/* Official A4 Sheet Container */}
      <article className="bg-surface border-2 border-primary rounded-md p-8 sm:p-10 shadow-sm flex flex-col gap-6 print:border print:shadow-none">
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-2 border-primary">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.crest}
              alt="JECRC Foundation College Crest"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="font-headline text-headline-md text-primary">
                JECRC FOUNDATION COLLEGE
              </h1>
              <p className="text-body-sm text-on-surface-variant">
                Jaipur Engineering College &amp; Research Centre • Accredited Academic Transcript
              </p>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="font-label text-label-md text-primary">STATEMENT OF GRADES</p>
            <p className="text-body-sm text-on-surface-variant tabular-nums">
              Serial No: JEC/2026/05/04218
            </p>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container p-4 rounded border border-outline-variant text-body-sm">
          <div>
            <span className="text-on-surface-variant">Student Name:</span>{' '}
            <strong className="text-on-surface">Aarav Sharma</strong>
          </div>
          <div>
            <span className="text-on-surface-variant">Enrollment No.:</span>{' '}
            <strong className="text-primary tabular-nums">23EJCCS042</strong>
          </div>
          <div>
            <span className="text-on-surface-variant">Programme:</span>{' '}
            <strong className="text-on-surface">B.Tech (Computer Science &amp; Engg.)</strong>
          </div>
          <div>
            <span className="text-on-surface-variant">Semester / Session:</span>{' '}
            <strong className="text-on-surface">Semester V • 2025-26</strong>
          </div>
        </section>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse border border-outline-variant text-body-sm tabular-nums">
            <thead className="bg-primary text-on-primary">
              <tr>
                <th className="px-4 py-2.5 border border-primary">Code</th>
                <th className="px-4 py-2.5 border border-primary">Course Title</th>
                <th className="px-4 py-2.5 border border-primary">Credits</th>
                <th className="px-4 py-2.5 border border-primary">Marks</th>
                <th className="px-4 py-2.5 border border-primary">Grade</th>
                <th className="px-4 py-2.5 border border-primary">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {STUDENT_SEMESTER_SUBJECTS.map((sub) => (
                <tr key={sub.code}>
                  <td className="px-4 py-2.5">{sub.code}</td>
                  <td className="px-4 py-2.5">{sub.name}</td>
                  <td className="px-4 py-2.5">{sub.credits}</td>
                  <td className="px-4 py-2.5">{sub.marksLabel}</td>
                  <td className="px-4 py-2.5 font-semibold">{sub.grade}</td>
                  <td className="px-4 py-2.5">{sub.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-3.5 rounded bg-primary-container text-primary text-center">
            <p className="text-body-sm">Semester SGPA</p>
            <p className="font-headline text-title-lg tabular-nums">9.05</p>
          </div>
          <div className="p-3.5 rounded bg-primary-container text-primary text-center">
            <p className="text-body-sm">Cumulative CGPA</p>
            <p className="font-headline text-title-lg tabular-nums">8.92</p>
          </div>
          <div className="p-3.5 rounded bg-success-container text-on-success-container text-center">
            <p className="text-body-sm">Final Result</p>
            <p className="font-headline text-title-lg">PASS</p>
          </div>
        </section>

        <footer className="pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-variant">
          <p>Date of Issue: 18 Jun 2026 • JECRC Grade Portal</p>
          <div className="text-center sm:text-right">
            <p className="font-semibold text-primary">Dr. Rajeshwar Mathur</p>
            <p>Controller of Examinations, JECRC Foundation</p>
          </div>
        </footer>
      </article>
    </StudentLayout>
  );
}
