import { RoleLayoutConfig, UserRole } from '../types/portal';

export const ASSETS = {
  crest: '/assets/jecrc-crest.png',
  campusBg: '/assets/campus-bg.png',
  avatarAdmin: '/assets/avatar-admin.png',
  avatarTeacher: '/assets/avatar-teacher.png',
  avatarStudent: '/assets/avatar-student.png',
} as const;

export const ROUTES = {
  // Common & Auth (4)
  root: '/',
  login: '/login',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  unauthorized: '/unauthorized',

  // Admin (10)
  adminDashboard: '/admin/dashboard',
  adminStudents: '/admin/students',
  adminTeachers: '/admin/teachers',
  adminDepartments: '/admin/departments',
  adminCourses: '/admin/courses',
  adminExaminations: '/admin/examinations',
  adminMarksApproval: '/admin/marks-approval',
  adminResults: '/admin/results',
  adminReports: '/admin/reports',
  adminSettings: '/admin/settings',

  // Teacher / Faculty (7)
  teacherDashboard: '/teacher/dashboard',
  teacherSubjects: '/teacher/subjects',
  teacherStudents: '/teacher/students',
  teacherMarksEntry: '/teacher/marks-entry',
  teacherSubmissions: '/teacher/submissions',
  teacherPerformance: '/teacher/performance',
  teacherProfile: '/teacher/profile',

  // Student (7)
  studentDashboard: '/student/dashboard',
  studentProfile: '/student/profile',
  studentResults: '/student/results',
  studentAnalytics: '/student/analytics',
  studentHistory: '/student/history',
  studentMarksheet: '/student/marksheet',
  studentSettings: '/student/settings',
} as const;

export const ROLE_CONFIGS: Record<UserRole, RoleLayoutConfig> = {
  admin: {
    role: 'admin',
    consoleLabel: 'Admin Console',
    navAriaLabel: 'Admin Navigation',
    searchPlaceholder: 'Search students, faculty, or subject codes...',
    navItems: [
      { label: 'Dashboard', path: ROUTES.adminDashboard, icon: 'dashboard' },
      { label: 'Students', path: ROUTES.adminStudents, icon: 'school' },
      { label: 'Teachers', path: ROUTES.adminTeachers, icon: 'badge' },
      { label: 'Departments', path: ROUTES.adminDepartments, icon: 'account_balance' },
      { label: 'Courses & Subjects', path: ROUTES.adminCourses, icon: 'menu_book' },
      { label: 'Examinations', path: ROUTES.adminExaminations, icon: 'event_note' },
      { label: 'Marks Approval', path: ROUTES.adminMarksApproval, icon: 'fact_check', badge: 14 },
      { label: 'Result Publication', path: ROUTES.adminResults, icon: 'workspace_premium' },
      { label: 'Reports', path: ROUTES.adminReports, icon: 'analytics' },
    ],
    bottomNavItem: {
      label: 'Notifications & Settings',
      path: ROUTES.adminSettings,
      icon: 'settings',
    },
    user: {
      name: 'Dr. Rajeshwar Mathur',
      subtitle: 'Controller of Exams',
      email: 'coe.admin@jecrc.ac.in',
      avatar: ASSETS.avatarAdmin,
      role: 'admin',
    },
  },
  teacher: {
    role: 'teacher',
    consoleLabel: 'Faculty Console',
    navAriaLabel: 'Teacher Navigation',
    searchPlaceholder: 'Search assigned subjects or student roll numbers...',
    navItems: [
      { label: 'Dashboard', path: ROUTES.teacherDashboard, icon: 'dashboard' },
      { label: 'My Subjects', path: ROUTES.teacherSubjects, icon: 'menu_book' },
      { label: 'Students', path: ROUTES.teacherStudents, icon: 'school' },
      { label: 'Marks Entry', path: ROUTES.teacherMarksEntry, icon: 'edit_note' },
      { label: 'Submission Status', path: ROUTES.teacherSubmissions, icon: 'fact_check', badge: 2 },
      { label: 'Performance', path: ROUTES.teacherPerformance, icon: 'bar_chart' },
    ],
    bottomNavItem: {
      label: 'Notifications & Profile',
      path: ROUTES.teacherProfile,
      icon: 'person',
    },
    user: {
      name: 'Dr. Anurag Sharma',
      subtitle: 'Assoc. Professor, CSE',
      email: 'anurag.sharma@jecrc.ac.in',
      avatar: ASSETS.avatarTeacher,
      role: 'teacher',
    },
  },
  student: {
    role: 'student',
    consoleLabel: 'Student Console',
    navAriaLabel: 'Student Navigation',
    searchPlaceholder: 'Search courses, grades, or semesters...',
    navItems: [
      { label: 'Dashboard', path: ROUTES.studentDashboard, icon: 'dashboard' },
      { label: 'My Profile', path: ROUTES.studentProfile, icon: 'person' },
      { label: 'Semester Results', path: ROUTES.studentResults, icon: 'grading' },
      { label: 'SGPA & CGPA', path: ROUTES.studentAnalytics, icon: 'trending_up' },
      { label: 'Result History', path: ROUTES.studentHistory, icon: 'history_edu' },
      { label: 'Download Marksheet', path: ROUTES.studentMarksheet, icon: 'picture_as_pdf' },
    ],
    bottomNavItem: {
      label: 'Notifications & Settings',
      path: ROUTES.studentSettings,
      icon: 'settings',
    },
    user: {
      name: 'Aarav Sharma',
      subtitle: '23EJCCS042',
      email: 'aarav.23ejccs042@jecrc.ac.in',
      avatar: ASSETS.avatarStudent,
      role: 'student',
    },
  },
};
