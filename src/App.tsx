import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ROUTES } from './config/navigation';

// Common & Auth (4)
import { LoginPage } from './pages/auth/LoginPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { UnauthorizedPage } from './pages/auth/UnauthorizedPage';

// Admin (10)
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage';
import { AdminTeachersPage } from './pages/admin/AdminTeachersPage';
import { AdminDepartmentsPage } from './pages/admin/AdminDepartmentsPage';
import { AdminCoursesPage } from './pages/admin/AdminCoursesPage';
import { AdminExaminationsPage } from './pages/admin/AdminExaminationsPage';
import { AdminMarksApprovalPage } from './pages/admin/AdminMarksApprovalPage';
import { AdminResultsPage } from './pages/admin/AdminResultsPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

// Teacher / Faculty (7)
import { TeacherDashboardPage } from './pages/teacher/TeacherDashboardPage';
import { TeacherSubjectsPage } from './pages/teacher/TeacherSubjectsPage';
import { TeacherStudentsPage } from './pages/teacher/TeacherStudentsPage';
import { TeacherMarksEntryPage } from './pages/teacher/TeacherMarksEntryPage';
import { TeacherSubmissionsPage } from './pages/teacher/TeacherSubmissionsPage';
import { TeacherPerformancePage } from './pages/teacher/TeacherPerformancePage';
import { TeacherProfilePage } from './pages/teacher/TeacherProfilePage';

// Student (7)
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';
import { StudentResultsPage } from './pages/student/StudentResultsPage';
import { StudentAnalyticsPage } from './pages/student/StudentAnalyticsPage';
import { StudentHistoryPage } from './pages/student/StudentHistoryPage';
import { StudentMarksheetPage } from './pages/student/StudentMarksheetPage';
import { StudentSettingsPage } from './pages/student/StudentSettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.root} element={<Navigate to={ROUTES.login} replace />} />

          {/* Common & Auth Routes (4) */}
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
          <Route path={ROUTES.resetPassword} element={<ResetPasswordPage />} />
          <Route path={ROUTES.unauthorized} element={<UnauthorizedPage />} />

          {/* Admin Routes (10) */}
          <Route path={ROUTES.adminDashboard} element={<AdminDashboardPage />} />
          <Route path={ROUTES.adminStudents} element={<AdminStudentsPage />} />
          <Route path={ROUTES.adminTeachers} element={<AdminTeachersPage />} />
          <Route path={ROUTES.adminDepartments} element={<AdminDepartmentsPage />} />
          <Route path={ROUTES.adminCourses} element={<AdminCoursesPage />} />
          <Route path={ROUTES.adminExaminations} element={<AdminExaminationsPage />} />
          <Route path={ROUTES.adminMarksApproval} element={<AdminMarksApprovalPage />} />
          <Route path={ROUTES.adminResults} element={<AdminResultsPage />} />
          <Route path={ROUTES.adminReports} element={<AdminReportsPage />} />
          <Route path={ROUTES.adminSettings} element={<AdminSettingsPage />} />

          {/* Faculty / Teacher Routes (7) */}
          <Route path={ROUTES.teacherDashboard} element={<TeacherDashboardPage />} />
          <Route path={ROUTES.teacherSubjects} element={<TeacherSubjectsPage />} />
          <Route path={ROUTES.teacherStudents} element={<TeacherStudentsPage />} />
          <Route path={ROUTES.teacherMarksEntry} element={<TeacherMarksEntryPage />} />
          <Route path={ROUTES.teacherSubmissions} element={<TeacherSubmissionsPage />} />
          <Route path={ROUTES.teacherPerformance} element={<TeacherPerformancePage />} />
          <Route path={ROUTES.teacherProfile} element={<TeacherProfilePage />} />

          {/* Student Routes (7) */}
          <Route path={ROUTES.studentDashboard} element={<StudentDashboardPage />} />
          <Route path={ROUTES.studentProfile} element={<StudentProfilePage />} />
          <Route path={ROUTES.studentResults} element={<StudentResultsPage />} />
          <Route path={ROUTES.studentAnalytics} element={<StudentAnalyticsPage />} />
          <Route path={ROUTES.studentHistory} element={<StudentHistoryPage />} />
          <Route path={ROUTES.studentMarksheet} element={<StudentMarksheetPage />} />
          <Route path={ROUTES.studentSettings} element={<StudentSettingsPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={ROUTES.login} replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
