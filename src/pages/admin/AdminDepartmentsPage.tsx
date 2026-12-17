import React, { useState } from 'react';
import { AdminLayout } from '../../layouts/RoleLayouts';
import {
  Badge,
  Button,
  Card,
  FormInput,
  Modal,
  PageHeader,
  ToastBanner,
} from '../../components/ui';
import { DepartmentRecord, INITIAL_DEPARTMENTS } from '../../data/mockPortalData';

export function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState<DepartmentRecord[]>(INITIAL_DEPARTMENTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [hod, setHod] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    const item: DepartmentRecord = {
      code: code.trim().toUpperCase(),
      name: name.trim(),
      established: 'Est. 2026',
      students: '120 Students',
      hod: hod.trim() || 'TBA',
      facultyCount: '12 Members',
      activeCourses: '10 Subjects',
    };
    setDepartments((prev) => [...prev, item]);
    setName('');
    setCode('');
    setHod('');
    setModalOpen(false);
    setToast(`Department ${item.name} (${item.code}) created.`);
  };

  return (
    <AdminLayout navbarTitle="Academic Departments">
      <PageHeader
        title="Department Management"
        subtitle="Configure academic departments, assign Heads of Department (HOD), and monitor enrollment capacity."
        actions={
          <Button icon="add_business" onClick={() => setModalOpen(true)}>
            Add Department
          </Button>
        }
      />

      <ToastBanner message={toast} onDismiss={() => setToast(null)} />

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
        {departments.map((dept) => (
          <Card key={dept.code} className="p-6 flex flex-col justify-between gap-4 h-full">
            <header className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-headline text-title-lg text-on-surface">{dept.name}</h2>
                <p className="text-body-sm text-on-surface-variant">
                  Code: {dept.code} • {dept.established}
                </p>
              </div>
              <Badge variant="primary">{dept.students}</Badge>
            </header>

            <div className="flex flex-col gap-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">HOD:</span>
                <span className="font-semibold text-on-surface">{dept.hod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Faculty:</span>
                <span className="tabular-nums text-on-surface">{dept.facultyCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Active Courses:</span>
                <span className="tabular-nums text-on-surface">{dept.activeCourses}</span>
              </div>
            </div>

            <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setToast(`Editing ${dept.name} (${dept.code}) configuration.`)}
              >
                Edit Dept
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setToast(`HOD assignment updated for ${dept.code}.`)}
              >
                Assign HOD
              </Button>
            </footer>
          </Card>
        ))}
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Academic Department"
        subtitle="Create a new department and assign an initial Head of Department."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-dept-form">
              Create Department
            </Button>
          </>
        }
      >
        <form id="add-dept-form" onSubmit={handleCreate} className="flex flex-col gap-4">
          <FormInput
            id="dept-name"
            label="Department Name"
            placeholder="e.g. Artificial Intelligence & Data Science"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <FormInput
            id="dept-code"
            label="Department Code"
            placeholder="e.g. AIDS"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <FormInput
            id="dept-hod"
            label="Head of Department (HOD)"
            placeholder="e.g. Dr. Kavita Sharma"
            value={hod}
            onChange={(e) => setHod(e.target.value)}
          />
        </form>
      </Modal>
    </AdminLayout>
  );
}
