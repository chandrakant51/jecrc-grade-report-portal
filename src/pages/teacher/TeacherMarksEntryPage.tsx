import { useState } from 'react';
import { TeacherLayout } from '../../layouts/RoleLayouts';
import {
  Badge,
  Button,
  Card,
  FormSelect,
  PageHeader,
  ToastBanner,
} from '../../components/ui';

interface MarkRow {
  enrollment: string;
  name: string;
  internal: number;
  midTerm: number;
  endTerm: number;
}

const INITIAL_MARKS: MarkRow[] = [
  { enrollment: '23EJCCS042', name: 'Aarav Sharma', internal: 18, midTerm: 18, endTerm: 52 },
  { enrollment: '23EJCCS043', name: 'Diya Bansal', internal: 19, midTerm: 19, endTerm: 55 },
  { enrollment: '23EJCCS044', name: 'Karan Malhotra', internal: 14, midTerm: 14, endTerm: 41 },
];

function calcGrade(total: number) {
  if (total >= 90) return 'O';
  if (total >= 80) return 'A+';
  if (total >= 70) return 'A';
  if (total >= 60) return 'B+';
  if (total >= 50) return 'B';
  if (total >= 40) return 'C';
  return 'F';
}

export function TeacherMarksEntryPage() {
  const [subject, setSubject] = useState('6CS4-01');
  const [exam, setExam] = useState('odd-final');
  const [rows, setRows] = useState<MarkRow[]>(INITIAL_MARKS);
  const [toast, setToast] = useState<string | null>(null);

  const updateMark = (
    enrollment: string,
    field: 'internal' | 'midTerm' | 'endTerm',
    rawValue: string,
    max: number
  ) => {
    const clamped = Math.max(0, Math.min(max, Number(rawValue) || 0));
    setRows((prev) =>
      prev.map((row) => (row.enrollment === enrollment ? { ...row, [field]: clamped } : row))
    );
  };

  return (
    <TeacherLayout navbarTitle="Marks Entry & Auto-Grade Calculator">
      <PageHeader
        title="Enter & Update Marks"
        subtitle="Enter Internal (Max 20), Mid-Term (Max 20), and End-Term (Max 60) marks. Grades calculate automatically."
        actions={
          <>
            <Button variant="outline" onClick={() => setToast('Marks saved as draft locally.')}>
              Save as Draft
            </Button>
            <Button
              onClick={() =>
                setToast('Marks submitted to Controller of Examinations for Admin approval.')
              }
            >
              Submit for Approval
            </Button>
          </>
        }
      />

      <Card className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormSelect
          label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          options={[
            { value: '6CS4-01', label: '6CS4-01: Machine Learning (Sec A)' },
            { value: '4CS3-02', label: '4CS3-02: Data Structures (Sec A)' },
          ]}
        />
        <FormSelect
          label="Examination"
          value={exam}
          onChange={(e) => setExam(e.target.value)}
          options={[
            { value: 'odd-final', label: 'Odd Sem 2026 — Final Compilation' },
            { value: 'mid-term', label: 'Mid-Term Examination' },
          ]}
        />
        <div className="flex items-end justify-between p-2.5 rounded bg-primary-container/50 border border-outline-variant">
          <span className="font-label text-label-md text-primary">Max Total: 100</span>
          <span className="font-label text-label-md text-secondary">Pass: 40</span>
        </div>
      </Card>

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <Card className="overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant">
              <tr>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Enrollment
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Student Name
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Internal (20)
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Mid-Term (20)
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  End-Term (60)
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Total
                </th>
                <th className="px-5 py-3.5 text-label-md font-label text-on-surface-variant">
                  Grade
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant tabular-nums">
              {rows.map((row) => {
                const total = row.internal + row.midTerm + row.endTerm;
                const grade = calcGrade(total);
                const variant =
                  grade === 'F' ? 'error' : total >= 80 ? 'success' : 'primary';

                return (
                  <tr key={row.enrollment}>
                    <td className="px-5 py-3.5 font-semibold text-primary">{row.enrollment}</td>
                    <td className="px-5 py-3.5">{row.name}</td>
                    <td className="px-5 py-3.5">
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={row.internal}
                        onChange={(e) => updateMark(row.enrollment, 'internal', e.target.value, 20)}
                        className="w-20 rounded border border-outline-variant px-2.5 py-1.5 text-body-md"
                      />
                    </td>
                    <td className="px-5 py-3.5">
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={row.midTerm}
                        onChange={(e) => updateMark(row.enrollment, 'midTerm', e.target.value, 20)}
                        className="w-20 rounded border border-outline-variant px-2.5 py-1.5 text-body-md"
                      />
                    </td>
                    <td className="px-5 py-3.5">
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={row.endTerm}
                        onChange={(e) => updateMark(row.enrollment, 'endTerm', e.target.value, 60)}
                        className="w-20 rounded border border-outline-variant px-2.5 py-1.5 text-body-md"
                      />
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-primary">{total}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant={variant}>{grade}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </TeacherLayout>
  );
}
