import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_ATTENDANCE,
  INITIAL_COURSES,
  INITIAL_USERS,
} from './mockData';
import type {
  Announcement,
  Assignment,
  AttendanceRecord,
  AttendanceState,
  Course,
  User,
  UserRole,
} from '@/types';
import { getInitials } from '@/utils/formatters';

export interface CreateAssignmentInput {
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  pointsMax: number;
  priority: Assignment['priority'];
}

export interface CreateAnnouncementInput {
  title: string;
  body: string;
  audience: Announcement['audience'];
  authorName: string;
  authorRole: UserRole;
  courseCode?: string;
  tone: Announcement['tone'];
}

export interface CreateUserInput {
  name: string;
  email: string;
  role: UserRole;
  department: string;
  termOrTitle: string;
}

export const classTrackService = {
  getInitialSnapshot() {
    return {
      users: INITIAL_USERS,
      courses: INITIAL_COURSES,
      assignments: INITIAL_ASSIGNMENTS,
      attendance: INITIAL_ATTENDANCE,
      announcements: INITIAL_ANNOUNCEMENTS,
    };
  },

  buildAssignment(input: CreateAssignmentInput, courses: Course[]): Assignment {
    const course = courses.find((c) => c.id === input.courseId) ?? courses[0];
    return {
      id: `asg-${Date.now()}`,
      courseId: course.id,
      courseCode: course.code,
      courseTitle: course.title,
      title: input.title.trim(),
      description: input.description.trim(),
      dueDate: input.dueDate,
      pointsMax: input.pointsMax,
      status: 'pending',
      submittedCount: 0,
      totalStudents: course.enrolledCount,
      priority: input.priority,
    };
  },

  buildAnnouncement(input: CreateAnnouncementInput): Announcement {
    return {
      id: `ann-${Date.now()}`,
      title: input.title.trim(),
      body: input.body.trim(),
      authorName: input.authorName,
      authorRole: input.authorRole,
      audience: input.audience,
      courseCode: input.courseCode || undefined,
      createdAt: new Date().toISOString().slice(0, 10),
      tone: input.tone,
    };
  },

  buildUser(input: CreateUserInput): User {
    return {
      id: `usr-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      role: input.role,
      department: input.department.trim(),
      status: 'invited',
      avatarInitials: getInitials(input.name),
      joinedAt: new Date().toISOString().slice(0, 10),
      termOrTitle: input.termOrTitle.trim() || 'Fall 2026',
    };
  },

  updateAttendanceStatus(
    records: AttendanceRecord[],
    recordId: string,
    status: AttendanceState
  ): AttendanceRecord[] {
    return records.map((rec) => (rec.id === recordId ? { ...rec, status } : rec));
  },
};
