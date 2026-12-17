import { StudentLayout } from '../../layouts/RoleLayouts';
import { Card, DashboardCard, PageHeader } from '../../components/ui';

const SGPA_BARS = [
  { sem: 'Sem I', sgpa: '8.65', height: 112, barClass: 'bg-accent' },
  { sem: 'Sem II', sgpa: '8.72', height: 118, barClass: 'bg-accent' },
  { sem: 'Sem III', sgpa: '8.76', height: 122, barClass: 'bg-secondary' },
  { sem: 'Sem IV', sgpa: '8.84', height: 128, barClass: 'bg-secondary' },
  { sem: 'Sem V', sgpa: '9.05', height: 140, barClass: 'bg-primary' },
];

export function StudentAnalyticsPage() {
  return (
    <StudentLayout navbarTitle="SGPA & CGPA Analytics">
      <PageHeader
        title="SGPA & CGPA Analytics"
        subtitle="Track cumulative grade point average, credit completion, and subject-domain strengths."
      />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Cumulative CGPA"
          value="8.92 / 10"
          meta="Top 8% in B.Tech CSE"
          metaTone="success"
        />
        <DashboardCard
          title="Credit Completion"
          value="80%"
          valueTone="secondary"
          meta="128 of 160 Credits Earned"
        />
        <DashboardCard
          title="Equivalent Percentage"
          value="84.7%"
          meta="First Division with Honours"
        />
      </section>

      <Card className="p-6 flex flex-col gap-4">
        <h2 className="font-headline text-title-lg text-on-surface">
          Semester-wise SGPA Comparison
        </h2>
        <div className="grid grid-cols-5 gap-4 items-end h-48 pt-4 border-b border-outline-variant pb-2">
          {SGPA_BARS.map((bar) => (
            <div key={bar.sem} className="flex flex-col items-center gap-2">
              <span className="font-label text-label-sm text-primary tabular-nums">{bar.sgpa}</span>
              <div
                className={`w-12 rounded-t ${bar.barClass}`}
                style={{ height: `${bar.height}px` }}
              />
              <span className="font-label text-label-md">{bar.sem}</span>
            </div>
          ))}
        </div>
      </Card>
    </StudentLayout>
  );
}
