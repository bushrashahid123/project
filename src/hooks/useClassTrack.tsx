import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  Announcement,
  Assignment,
  AttendanceRecord,
  AttendanceState,
  Course,
  NavItem,
  PortalSection,
  User,
  UserRole,
} from '@/types';
import {
  classTrackService,
  type CreateAnnouncementInput,
  type CreateAssignmentInput,
  type CreateUserInput,
} from '@/services/classTrackService';
import { useLocalStorage } from './useLocalStorage';

interface ClassTrackContextValue {
  isAuthenticated: boolean;
  login: (role: UserRole, identifier: string, rememberMe: boolean) => void;
  logout: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeSection: PortalSection;
  setActiveSection: (section: PortalSection) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentUser: User;
  navItems: NavItem[];
  users: User[];
  courses: Course[];
  assignments: Assignment[];
  attendance: AttendanceRecord[];
  announcements: Announcement[];
  toastMessage: string | null;
  submitAssignment: (assignmentId: string) => void;
  gradeAssignment: (assignmentId: string, score: number) => void;
  createAssignment: (input: CreateAssignmentInput) => void;
  createAnnouncement: (input: Omit<CreateAnnouncementInput, 'authorName' | 'authorRole'>) => void;
  createUser: (input: CreateUserInput) => void;
  updateAttendance: (recordId: string, status: AttendanceState) => void;
  toggleUserStatus: (userId: string) => void;
}

const ClassTrackContext = createContext<ClassTrackContextValue | null>(null);

const PORTAL_NAVS: Record<UserRole, PortalSection[]> = {
  student: ['overview', 'courses', 'assignments', 'grades', 'announcements'],
  teacher: ['overview', 'courses', 'assignments', 'attendance', 'announcements'],
  admin: ['overview', 'users', 'courses', 'reports', 'announcements'],
};

const SECTION_LABELS: Record<PortalSection, string> = {
  overview: 'Overview',
  courses: 'Courses',
  assignments: 'Assignments',
  grades: 'Grades',
  attendance: 'Attendance',
  announcements: 'Announcements',
  users: 'People & Roles',
  reports: 'Analytics',
};

export function ClassTrackProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => classTrackService.getInitialSnapshot(), []);

  const [rememberedAuth, setRememberedAuth] = useLocalStorage<boolean>('ct-remember-auth', false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(rememberedAuth));
  const [storedRole, setRoleState] = useLocalStorage<UserRole>('ct-active-role', 'student');
  const role: UserRole =
    storedRole === 'student' || storedRole === 'teacher' || storedRole === 'admin'
      ? storedRole
      : 'student';

  const getInitialSectionFromHash = useCallback(
    (currentRole: UserRole): PortalSection => {
      if (typeof window === 'undefined') return 'overview';
      const raw = window.location.hash.replace(/^#/, '') as PortalSection;
      return PORTAL_NAVS[currentRole].includes(raw) ? raw : 'overview';
    },
    []
  );

  const [activeSection, setActiveSectionState] = useState<PortalSection>(() =>
    getInitialSectionFromHash(role)
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage<boolean>('ct-sidebar-collapsed', false);
  const [searchQuery, setSearchQuery] = useState('');

  const [users, setUsers] = useState<User[]>(initial.users);
  const [courses] = useState<Course[]>(initial.courses);
  const [assignments, setAssignments] = useState<Assignment[]>(initial.assignments);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initial.attendance);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initial.announcements);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  const setActiveSection = useCallback(
    (nextSection: PortalSection) => {
      const allowed = PORTAL_NAVS[role];
      const target: PortalSection = allowed.includes(nextSection)
        ? nextSection
        : 'overview';
      setActiveSectionState(target);
      if (typeof window !== 'undefined' && isAuthenticated) {
        const nextHash = `#${target}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState({ section: target }, '', nextHash);
        }
      }
    },
    [role, isAuthenticated]
  );

  useEffect(() => {
    if (!isAuthenticated || typeof window === 'undefined') return;
    const handlePopState = () => {
      setActiveSectionState(getInitialSectionFromHash(role));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAuthenticated, role, getInitialSectionFromHash]);

  const setRole = useCallback(
    (nextRole: UserRole) => {
      setRoleState(nextRole);
      setActiveSectionState((prev) =>
        PORTAL_NAVS[nextRole].includes(prev) ? prev : 'overview'
      );
      setSearchQuery('');
    },
    [setRoleState]
  );

  const login = useCallback(
    (nextRole: UserRole, identifier: string, rememberMe: boolean) => {
      setRoleState(nextRole);
      setActiveSectionState('overview');
      setRememberedAuth(rememberMe);
      setIsAuthenticated(true);
      setSearchQuery('');
      if (typeof window !== 'undefined') {
        window.history.replaceState({ section: 'overview' }, '', '#overview');
      }
      showToast(`Signed in as ${identifier.trim() || nextRole}.`);
    },
    [setRoleState, setRememberedAuth, showToast]
  );

  const logout = useCallback(() => {
    setRememberedAuth(false);
    setIsAuthenticated(false);
    setActiveSectionState('overview');
    setSearchQuery('');
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [setRememberedAuth]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, [setSidebarCollapsed]);

  const currentUser = useMemo(() => {
    return users.find((u) => u.role === role) ?? users[0];
  }, [users, role]);

  const navItems: NavItem[] = useMemo(() => {
    const visibleCourses =
      role === 'teacher'
        ? courses.filter((c) => c.instructorId === currentUser.id)
        : courses;
    const visibleCourseIds = new Set(visibleCourses.map((c) => c.id));
    const visibleAssignments =
      role === 'teacher'
        ? assignments.filter((a) => visibleCourseIds.has(a.courseId))
        : assignments;
    const pendingCount = visibleAssignments.filter(
      (a) => a.status === 'pending' || a.status === 'overdue'
    ).length;
    const visibleAnnouncementsCount = announcements.filter(
      (a) => a.audience === 'all' || a.audience === role || role === 'admin'
    ).length;

    return PORTAL_NAVS[role].map((sectionId) => {
      let badge: number | undefined;
      if (sectionId === 'assignments' && pendingCount > 0) {
        badge = pendingCount;
      } else if (sectionId === 'announcements') {
        badge = visibleAnnouncementsCount;
      }
      return {
        id: sectionId,
        label: SECTION_LABELS[sectionId],
        badge,
      };
    });
  }, [role, courses, currentUser.id, assignments, announcements]);

  const submitAssignment = useCallback(
    (assignmentId: string) => {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === assignmentId
            ? {
              ...item,
              status: 'submitted',
              submittedCount: Math.min(item.totalStudents, item.submittedCount + 1),
            }
            : item
        )
      );
      showToast('Assignment submitted cleanly.');
    },
    [showToast]
  );

  const gradeAssignment = useCallback(
    (assignmentId: string, score: number) => {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === assignmentId
            ? { ...item, status: 'graded', score }
            : item
        )
      );
      showToast('Grade recorded and published.');
    },
    [showToast]
  );

  const createAssignment = useCallback(
    (input: CreateAssignmentInput) => {
      const created = classTrackService.buildAssignment(input, courses);
      setAssignments((prev) => [created, ...prev]);
      showToast(`Created "${created.title}".`);
    },
    [courses, showToast]
  );

  const createAnnouncement = useCallback(
    (input: Omit<CreateAnnouncementInput, 'authorName' | 'authorRole'>) => {
      const created = classTrackService.buildAnnouncement({
        ...input,
        authorName: currentUser.name,
        authorRole: currentUser.role,
      });
      setAnnouncements((prev) => [created, ...prev]);
      showToast('Announcement published.');
    },
    [currentUser.name, currentUser.role, showToast]
  );

  const createUser = useCallback(
    (input: CreateUserInput) => {
      const created = classTrackService.buildUser(input);
      setUsers((prev) => [created, ...prev]);
      showToast(`Invitation sent to ${created.name}.`);
    },
    [showToast]
  );

  const updateAttendance = useCallback(
    (recordId: string, status: AttendanceState) => {
      setAttendance((prev) =>
        classTrackService.updateAttendanceStatus(prev, recordId, status)
      );
      showToast('Attendance updated.');
    },
    [showToast]
  );

  const toggleUserStatus = useCallback(
    (userId: string) => {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
            : u
        )
      );
      showToast('Member status updated.');
    },
    [showToast]
  );

  const value: ClassTrackContextValue = {
    isAuthenticated,
    login,
    logout,
    role,
    setRole,
    activeSection,
    setActiveSection,
    sidebarCollapsed,
    toggleSidebar,
    searchQuery,
    setSearchQuery,
    currentUser,
    navItems,
    users,
    courses,
    assignments,
    attendance,
    announcements,
    toastMessage,
    submitAssignment,
    gradeAssignment,
    createAssignment,
    createAnnouncement,
    createUser,
    updateAttendance,
    toggleUserStatus,
  };

  return (
    <ClassTrackContext.Provider value={value}>{children}</ClassTrackContext.Provider>
  );
}

export function useClassTrack() {
  const ctx = useContext(ClassTrackContext);
  if (!ctx) {
    throw new Error('useClassTrack must be used inside ClassTrackProvider');
  }
  return ctx;
}
