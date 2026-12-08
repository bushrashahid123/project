import { useState } from 'react';
import { useClassTrack } from '@/hooks/useClassTrack';
import { AppShell } from '@/components/layout/AppShell';
import { StudentDashboard } from '@/features/student/StudentDashboard';
import { StudentCoursesView } from '@/features/student/StudentCoursesView';
import { StudentAssignmentsView } from '@/features/student/StudentAssignmentsView';
import { StudentGradesView } from '@/features/student/StudentGradesView';
import { TeacherDashboard } from '@/features/teacher/TeacherDashboard';
import { TeacherClassesView } from '@/features/teacher/TeacherClassesView';
import { TeacherAssignmentsView } from '@/features/teacher/TeacherAssignmentsView';
import { TeacherAttendanceView } from '@/features/teacher/TeacherAttendanceView';
import { AdminDashboard } from '@/features/admin/AdminDashboard';
import { AdminUsersView } from '@/features/admin/AdminUsersView';
import { AdminCoursesView } from '@/features/admin/AdminCoursesView';
import { AdminReportsView } from '@/features/admin/AdminReportsView';
import { AnnouncementFeed } from '@/features/announcements/AnnouncementFeed';
import { AnnouncementFormModal } from '@/features/announcements/AnnouncementFormModal';

export function PortalPage() {
  const {
    role,
    activeSection,
    setActiveSection,
    sidebarCollapsed,
    toggleSidebar,
    searchQuery,
    setSearchQuery,
    currentUser,
    navItems,
    announcements,
    toastMessage,
    createAnnouncement,
    logout,
  } = useClassTrack();

  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false);

  const filteredAnnouncements = announcements.filter((a) => {
    const matchesAudience = a.audience === 'all' || a.audience === role || role === 'admin';
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.body.toLowerCase().includes(q) ||
      (a.courseCode?.toLowerCase().includes(q) ?? false);
    return matchesAudience && matchesSearch;
  });

  const renderSection = () => {
    if (activeSection === 'announcements') {
      return (
        <>
          <AnnouncementFeed
            announcements={filteredAnnouncements}
            canPublish={role === 'teacher' || role === 'admin'}
            onOpenNew={() => setAnnouncementModalOpen(true)}
          />
          <AnnouncementFormModal
            open={announcementModalOpen}
            onClose={() => setAnnouncementModalOpen(false)}
            onPublish={createAnnouncement}
          />
        </>
      );
    }

    if (role === 'student') {
      switch (activeSection) {
        case 'courses':
          return <StudentCoursesView />;
        case 'assignments':
          return <StudentAssignmentsView />;
        case 'grades':
          return <StudentGradesView />;
        default:
          return <StudentDashboard />;
      }
    }

    if (role === 'teacher') {
      switch (activeSection) {
        case 'courses':
          return <TeacherClassesView />;
        case 'assignments':
          return <TeacherAssignmentsView />;
        case 'attendance':
          return <TeacherAttendanceView />;
        default:
          return <TeacherDashboard />;
      }
    }

    // Admin portal
    switch (activeSection) {
      case 'users':
        return <AdminUsersView />;
      case 'courses':
        return <AdminCoursesView />;
      case 'reports':
        return <AdminReportsView />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AppShell
      role={role}
      user={currentUser}
      navItems={navItems}
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={toggleSidebar}
      unreadCount={filteredAnnouncements.length}
      toastMessage={toastMessage}
      onLogout={logout}
    >
      {renderSection()}
    </AppShell>
  );
}
