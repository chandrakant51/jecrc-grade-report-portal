import { useState } from 'react';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import { Card, DashboardCard, FormSelect, PageHeader } from '../../components/ui';

const DISTRIBUTION = [
  { grade: 'O', count: 14, height: 84, barClass: 'bg-primary', textClass: 'text-primary' },
  { grade: 'A+', count: 22, height: 120, barClass: 'bg-secondary', textClass: 'text-primary' },
  { grade: 'A', count: 18, height: 100, barClass: 'bg-accent', textClass: 'text-primary' },
  { grade: 'B+', count: 9, height: 54, barClass: 'bg-secondary', textClass: 'text-primary' },
  { grade: 'B', count: 2, height: 20, barClass: 'bg-accent', textClass: 'text-primary' },
  { grade: 'F', count: 3, height: 24, barClass: 'bg-error', textClass: 'text-error' },
];

export function TeacherPerformancePage() {
  const [subject, setSubject] = useState('6CS4-01');

  return (
    <TeacherLayout navbarTitle="Performance Analysis">
      <PageHeader
        title="Performance Analysis"
        subtitle="Subject-wise highest, average, and lowest marks with pass/fail distribution."
        actions={
          <FormSelect
            aria-label="Select Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            options={[
              { value: '6CS4-01', label: '6CS4-01: Machine Learning (Sec A)' },
              { value: '4CS3-02', label: '4CS3-02: Data Structures (Sec A)' },
            ]}
          />
        }
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardCard title="Highest Marks" value="96 / 100" valueTone="success" />
        <DashboardCard title="Class Average" value="78.4" valueTone="primary" />
        <DashboardCard title="Lowest Marks" value="36 / 100" valueTone="warning" />
        <DashboardCard title="Pass Percentage" value="95.6%" valueTone="secondary" />
      </section>

      <Card className="p-6 flex flex-col gap-4">
        <h2 className="font-headline text-title-lg text-on-surface">
          Grade Distribution ({subject} • 68 Students)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 items-end h-48 pt-4 border-b border-outline-variant pb-2">
          {DISTRIBUTION.map((item) => (
            <div key={item.grade} className="flex flex-col items-center gap-2">
              <span className={`font-label text-label-sm tabular-nums ${item.textClass}`}>
                {item.count}
              </span>
              <div
                className={`w-12 rounded-t ${item.barClass}`}
                style={{ height: `${item.height}px` }}
              />
              <span className="font-label text-label-md">{item.grade}</span>
            </div>
          ))}
        </div>
      </Card>
    </TeacherLayout>
  );
}
