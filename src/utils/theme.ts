import type { AccentTone, AssignmentStatus, AttendanceState, UserRole } from '@/types';

/**
 * Centralized ClassTrack design palette.
 * Keeps all Student, Teacher, and Admin portals aligned to the exact tokens.
 */
export const PALETTE = {
  powderBlue: '#DCEEFF',
  powderBlueSoft: '#EEF6FF',
  softLavender: '#E9E0FF',
  softLavenderSoft: '#F5F0FF',
  white: '#FFFFFF',
  canvas: '#F8FBFF',
  warmPeach: '#F6C7A7',
  warmPeachSoft: '#FDF0E6',
  sandYellow: '#F4D58D',
  sandYellowSoft: '#FCF5E1',
  mainText: '#1E293B',
  secondaryText: '#64748B',
  border: '#E2E8F0',
} as const;

export const TONE_SURFACE_CLASSES: Record<
  AccentTone,
  { bg: string; softBg: string; border: string; iconBg: string; bar: string }
> = {
  powder: {
    bg: 'bg-[#DCEEFF]',
    softBg: 'bg-[#EEF6FF]',
    border: 'border-[#C5E0FC]',
    iconBg: 'bg-[#DCEEFF] text-[#1E293B]',
    bar: '#9AC9F9',
  },
  lavender: {
    bg: 'bg-[#E9E0FF]',
    softBg: 'bg-[#F5F0FF]',
    border: 'border-[#D7C6FF]',
    iconBg: 'bg-[#E9E0FF] text-[#1E293B]',
    bar: '#C5AEFC',
  },
  peach: {
    bg: 'bg-[#F6C7A7]',
    softBg: 'bg-[#FDF0E6]',
    border: 'border-[#EEC0A0]',
    iconBg: 'bg-[#F6C7A7] text-[#1E293B]',
    bar: '#F6C7A7',
  },
  sand: {
    bg: 'bg-[#F4D58D]',
    softBg: 'bg-[#FCF5E1]',
    border: 'border-[#EACF8E]',
    iconBg: 'bg-[#F4D58D] text-[#1E293B]',
    bar: '#F4D58D',
  },
  neutral: {
    bg: 'bg-[#F1F5F9]',
    softBg: 'bg-[#F8FAFC]',
    border: 'border-[#E2E8F0]',
    iconBg: 'bg-[#F1F5F9] text-[#1E293B]',
    bar: '#94A3B8',
  },
};

export const ROLE_META: Record<
  UserRole,
  { label: string; subtitle: string; badgeTone: AccentTone; workspaceName: string }
> = {
  student: {
    label: 'Student',
    subtitle: 'Learning & Submissions',
    badgeTone: 'powder',
    workspaceName: 'Student Portal',
  },
  teacher: {
    label: 'Teacher',
    subtitle: 'Instruction & Grading',
    badgeTone: 'lavender',
    workspaceName: 'Faculty Portal',
  },
  admin: {
    label: 'Admin',
    subtitle: 'Campus & Operations',
    badgeTone: 'sand',
    workspaceName: 'Admin Console',
  },
};

export const ASSIGNMENT_STATUS_TONE: Record<AssignmentStatus, { label: string; tone: AccentTone }> = {
  pending: { label: 'In Progress', tone: 'powder' },
  submitted: { label: 'Submitted', tone: 'lavender' },
  graded: { label: 'Graded', tone: 'sand' },
  overdue: { label: 'Needs Attention', tone: 'peach' },
};

export const ATTENDANCE_STATE_TONE: Record<AttendanceState, { label: string; tone: AccentTone }> = {
  present: { label: 'Present', tone: 'powder' },
  late: { label: 'Late', tone: 'sand' },
  absent: { label: 'Absent', tone: 'peach' },
  excused: { label: 'Excused', tone: 'lavender' },
};
