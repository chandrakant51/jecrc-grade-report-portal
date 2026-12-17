export interface ApprovalQueueRow {
  id: string;
  subject: string;
  code: string;
  dept: 'CSE' | 'IT' | 'ECE' | 'ME' | 'CE';
  semester: string;
  studentCount: number;
  faculty: string;
  submittedDate: string;
  status: 'Pending Approval' | 'Approved' | 'Revision Sent';
  avgMarks: string;
  passRate: string;
  absentCount: number;
}

export interface StudentRecord {
  id: string;
  name: string;
  enrollment: string;
  email: string;
  branch: 'CSE' | 'IT' | 'ECE' | 'ME';
  semester: string;
  section: string;
  cgpa: string;
  status: 'Active' | 'Probation';
}

export interface TeacherRecord {
  id: string;
  facId: string;
  name: string;
  designation: string;
  email: string;
  department: 'CSE' | 'ECE' | 'IT' | 'ME';
  subjects: string[];
  workload: string;
}

export interface DepartmentRecord {
  code: string;
  name: string;
  established: string;
  students: string;
  hod: string;
  facultyCount: string;
  activeCourses: string;
}

export const INITIAL_APPROVAL_QUEUE: ApprovalQueueRow[] = [
  {
    id: 'apr-1',
    subject: 'Machine Learning',
    code: '6CS4-01',
    dept: 'CSE',
    semester: 'Sem VI',
    studentCount: 68,
    faculty: 'Dr. Anurag Sharma',
    submittedDate: '16 Dec 2026',
    status: 'Pending Approval',
    avgMarks: '78.4%',
    passRate: '95.6%',
    absentCount: 1,
  },
  {
    id: 'apr-2',
    subject: 'Digital Signal Processing',
    code: '5EC4-02',
    dept: 'ECE',
    semester: 'Sem V',
    studentCount: 62,
    faculty: 'Prof. Meenakshi Joshi',
    submittedDate: '15 Dec 2026',
    status: 'Pending Approval',
    avgMarks: '74.1%',
    passRate: '91.9%',
    absentCount: 2,
  },
  {
    id: 'apr-3',
    subject: 'Cloud Computing',
    code: '6IT4-03',
    dept: 'IT',
    semester: 'Sem VI',
    studentCount: 64,
    faculty: 'Dr. Vikramaditya Rao',
    submittedDate: '14 Dec 2026',
    status: 'Approved',
    avgMarks: '81.2%',
    passRate: '96.8%',
    absentCount: 0,
  },
  {
    id: 'apr-4',
    subject: 'Fluid Mechanics Lab',
    code: '4ME4-22',
    dept: 'ME',
    semester: 'Sem IV',
    studentCount: 58,
    faculty: 'Prof. Sanjay Rathore',
    submittedDate: '13 Dec 2026',
    status: 'Revision Sent',
    avgMarks: '69.8%',
    passRate: '87.9%',
    absentCount: 3,
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-1',
    name: 'Aarav Sharma',
    enrollment: '23EJCCS042',
    email: 'aarav.23ejccs042@jecrc.ac.in',
    branch: 'CSE',
    semester: 'Sem VI',
    section: 'A',
    cgpa: '8.92',
    status: 'Active',
  },
  {
    id: 'stu-2',
    name: 'Diya Bansal',
    enrollment: '23EJCCS043',
    email: 'diya.23ejccs043@jecrc.ac.in',
    branch: 'CSE',
    semester: 'Sem VI',
    section: 'A',
    cgpa: '9.24',
    status: 'Active',
  },
  {
    id: 'stu-3',
    name: 'Karan Malhotra',
    enrollment: '24EJCIT019',
    email: 'karan.24ejcit019@jecrc.ac.in',
    branch: 'IT',
    semester: 'Sem IV',
    section: 'B',
    cgpa: '7.68',
    status: 'Active',
  },
  {
    id: 'stu-4',
    name: 'Riya Agarwal',
    enrollment: '25EJCEC088',
    email: 'riya.25ejcec088@jecrc.ac.in',
    branch: 'ECE',
    semester: 'Sem II',
    section: 'A',
    cgpa: '8.15',
    status: 'Active',
  },
];

export const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: 't-1',
    facId: 'FAC-104',
    name: 'Dr. Anurag Sharma',
    designation: 'Associate Professor',
    email: 'anurag.sharma@jecrc.ac.in',
    department: 'CSE',
    subjects: ['6CS4-01', '4CS3-02'],
    workload: '18 hrs/wk',
  },
  {
    id: 't-2',
    facId: 'FAC-118',
    name: 'Prof. Meenakshi Joshi',
    designation: 'Assistant Professor',
    email: 'meenakshi.joshi@jecrc.ac.in',
    department: 'ECE',
    subjects: ['5EC4-02', '3EC4-05'],
    workload: '16 hrs/wk',
  },
  {
    id: 't-3',
    facId: 'FAC-021',
    name: 'Dr. Vikramaditya Rao',
    designation: 'Professor & HOD',
    email: 'vikram.rao@jecrc.ac.in',
    department: 'IT',
    subjects: ['4IT3-04'],
    workload: '12 hrs/wk',
  },
];

export const INITIAL_DEPARTMENTS: DepartmentRecord[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engg.',
    established: 'Est. 2000',
    students: '1,420 Students',
    hod: 'Dr. Bhavna Tiwari',
    facultyCount: '68 Members',
    activeCourses: '44 Subjects',
  },
  {
    code: 'IT',
    name: 'Information Technology',
    established: 'Est. 2002',
    students: '960 Students',
    hod: 'Dr. Vikramaditya Rao',
    facultyCount: '42 Members',
    activeCourses: '32 Subjects',
  },
  {
    code: 'ECE',
    name: 'Electronics & Comm.',
    established: 'Est. 2000',
    students: '840 Students',
    hod: 'Dr. Pankaj Verma',
    facultyCount: '38 Members',
    activeCourses: '28 Subjects',
  },
  {
    code: 'ME',
    name: 'Mechanical Engineering',
    established: 'Est. 2000',
    students: '780 Students',
    hod: 'Prof. Sanjay Rathore',
    facultyCount: '34 Members',
    activeCourses: '24 Subjects',
  },
];

export const STUDENT_SEMESTER_SUBJECTS = [
  {
    code: '5CS4-01',
    name: 'Design & Analysis of Algorithms',
    credits: 4,
    internal: 36,
    external: 54,
    total: '90',
    marksLabel: '90 / 100',
    grade: 'O',
    points: 10,
    status: 'Pass',
  },
  {
    code: '5CS4-02',
    name: 'Computer Networks',
    credits: 4,
    internal: 34,
    external: 50,
    total: '84',
    marksLabel: '84 / 100',
    grade: 'A+',
    points: 9,
    status: 'Pass',
  },
  {
    code: '5CS4-03',
    name: 'Operating Systems',
    credits: 4,
    internal: 35,
    external: 51,
    total: '86',
    marksLabel: '86 / 100',
    grade: 'A+',
    points: 9,
    status: 'Pass',
  },
  {
    code: '5CS4-21',
    name: 'Algorithms & OS Lab (Practical)',
    credits: 2,
    internal: 24,
    external: 23,
    total: '47/50',
    marksLabel: '47 / 50',
    grade: 'O',
    points: 10,
    status: 'Pass',
  },
];
