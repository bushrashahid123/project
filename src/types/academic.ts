export type UserRole = 'student' | 'teacher' | 'admin';

export type PortalSection =
  | 'overview'
  | 'courses'
  | 'assignments'
  | 'grades'
  | 'attendance'
  | 'announcements'
  | 'users'
  | 'reports';

export type AccentTone = 'powder' | 'lavender' | 'peach' | 'sand' | 'neutral';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: 'active' | 'invited' | 'inactive';
  avatarInitials: string;
  joinedAt: string;
  termOrTitle: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  instructorId: string;
  instructorName: string;
  department: string;
  schedule: string;
  room: string;
  enrolledCount: number;
  capacity: number;
  progress: number;
  averageGrade: number;
  attendanceRate: number;
  accent: AccentTone;
  nextSession: string;
  description: string;
}

export type AssignmentStatus = 'pending' | 'submitted' | 'graded' | 'overdue';

export interface Assignment {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  description: string;
  dueDate: string;
  pointsMax: number;
  score?: number;
  status: AssignmentStatus;
  submittedCount: number;
  totalStudents: number;
  priority: 'normal' | 'due-soon' | 'milestone';
}

export type AttendanceState = 'present' | 'late' | 'absent' | 'excused';

export interface AttendanceRecord {
  id: string;
  courseId: string;
  courseCode: string;
  studentId: string;
  studentName: string;
  date: string;
  status: AttendanceState;
  note?: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  authorName: string;
  authorRole: UserRole;
  audience: 'all' | 'student' | 'teacher';
  courseCode?: string;
  createdAt: string;
  pinned?: boolean;
  tone: AccentTone;
}

export interface GradeSummary {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  credits: number;
  currentScore: number;
  letterGrade: string;
  trend: number;
  assignmentsCompleted: number;
  assignmentsTotal: number;
}

export interface WeeklyMetricPoint {
  label: string;
  primary: number;
  secondary: number;
}

export interface DistributionSegment {
  label: string;
  value: number;
  color: string;
}

export interface NavItem {
  id: PortalSection;
  label: string;
  badge?: string | number;
}
