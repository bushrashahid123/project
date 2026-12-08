import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  Megaphone,
  Users,
} from 'lucide-react';
import type { Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import {
  ATTENDANCE_TREND_METRICS,
  CAMPUS_ENROLLMENT_SEGMENTS,
} from '@/services/mockData';
import { formatShortDate } from '@/utils/formatters';
import { ROLE_META } from '@/utils/theme';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DonutBreakdownChart } from '@/components/charts/DonutBreakdownChart';
import { AttendanceTrendChart } from '@/components/charts/AttendanceTrendChart';
import { CourseDetailModal } from '@/features/courses/CourseDetailModal';

export function AdminDashboard() {
  const {
    currentUser,
    users,
    courses,
    announcements,
    searchQuery,
    setSearchQuery,
    setActiveSection,
    toggleUserStatus,
  } = useClassTrack();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const totalStudents = users.filter((u) => u.role === 'student').length;
  const totalTeachers = users.filter((u) => u.role === 'teacher').length;
  const activeUsersCount = users.filter((u) => u.status === 'active').length;
  const avgAttendance = Math.round(
    courses.reduce((acc, c) => acc + c.attendanceRate, 0) /
      Math.max(1, courses.length)
  );

  const filteredUsers = query
    ? users.filter(
        (u) =>
          u.name.toLowerCase().includes(query) ||
          u.department.toLowerCase().includes(query) ||
          u.role.toLowerCase().includes(query)
      )
    : users;

  const filteredCourses = query
    ? courses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.department.toLowerCase().includes(query)
      )
    : courses;

  const filteredAnnouncements = query
    ? announcements.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.body.toLowerCase().includes(query)
      )
    : announcements;

  return (
    <div className="space-y-6">
      {/* Calm Campus Operations Hero */}
      <Card surface="sand" padding="lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="powder">Principal & Admin Console</Badge>
              <Badge tone="peach" soft>
                {currentUser.termOrTitle}
              </Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
              Academic Operations Overview
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Overseeing {totalStudents} students, {totalTeachers} teachers, and{' '}
              {courses.length} active courses with {avgAttendance}% average attendance
              ({activeUsersCount} verified active accounts).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveSection('users')}
            >
              Manage Users
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveSection('reports')}
            >
              Academic Reports
            </Button>
          </div>
        </div>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Students"
          value={totalStudents}
          helper="1,170 campus cohort seats"
          delta="Manage"
          tone="powder"
          icon={<GraduationCap className="w-5 h-5" />}
          onClick={() => setActiveSection('users')}
        />
        <StatCard
          label="Total Teachers"
          value={totalTeachers}
          helper="Across active departments"
          delta="Directory"
          tone="lavender"
          icon={<Users className="w-5 h-5" />}
          onClick={() => setActiveSection('users')}
        />
        <StatCard
          label="Classes & Courses"
          value={courses.length}
          helper="4 active departments"
          delta="Catalog"
          tone="sand"
          icon={<BookOpen className="w-5 h-5" />}
          onClick={() => setActiveSection('courses')}
        />
        <StatCard
          label="Academic Reports"
          value={`${avgAttendance}%`}
          helper="Mean campus attendance"
          delta="Analytics"
          tone="peach"
          icon={<BarChart3 className="w-5 h-5" />}
          onClick={() => setActiveSection('reports')}
        />
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Enrollment by Department"
              subtitle="Tap a department to inspect exact student distribution"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSection('reports')}
                >
                  Full Report
                </Button>
              }
            />
            <DonutBreakdownChart
              segments={CAMPUS_ENROLLMENT_SEGMENTS}
              centerValue="1,170"
              centerLabel="Students"
            />
          </Card>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Campus Attendance Index"
              subtitle="Weekly aggregate attendance across portals"
              action={<Badge tone="powder" soft>Weeks 7–12</Badge>}
            />
            <AttendanceTrendChart data={ATTENDANCE_TREND_METRICS} />
          </Card>
        </div>
      </div>

      {/* Classes & Courses + Announcements Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Classes & Courses Overview"
              subtitle="Tap any section to review capacity, room, and syllabus progress"
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveSection('courses')}
                >
                  All Courses
                </Button>
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredCourses.length === 0 ? (
                <div className="sm:col-span-2 rounded-xl p-4 bg-[#F8FBFF] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#64748B]">
                  <span>No courses match "{searchQuery}".</span>
                  <Button size="sm" variant="outline" onClick={() => setSearchQuery('')}>
                    Clear search
                  </Button>
                </div>
              ) : (
                filteredCourses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="text-left rounded-xl p-3.5 bg-[#F8FBFF] hover:bg-[#EEF6FF] border border-[#E2E8F0] transition-colors cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={course.accent}>{course.code}</Badge>
                      <span className="text-xs text-[#64748B]">
                        {course.enrolledCount}/{course.capacity} seats
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1E293B] truncate">
                      {course.title}
                    </p>
                    <ProgressBar value={course.progress} tone={course.accent} />
                  </button>
                ))
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Campus Announcements"
              subtitle="Recent notices published across portals"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSection('announcements')}
                >
                  Manage Notices
                </Button>
              }
            />
            <div className="space-y-2.5">
              {filteredAnnouncements.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection('announcements')}
                  className="w-full text-left rounded-xl p-3 bg-[#F8FBFF] hover:bg-[#EEF6FF] border border-[#E2E8F0] transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={item.tone} soft>
                      <Megaphone className="w-3 h-3" />
                      {item.audience === 'all' ? 'All Portals' : item.audience}
                    </Badge>
                    <span className="text-[11px] text-[#64748B]">
                      {formatShortDate(item.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#1E293B] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#64748B] line-clamp-1">{item.body}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Directory Preview */}
      <Card>
        <CardHeader
          title="User Management Snapshot"
          subtitle="Toggle account status or open full directory to invite members"
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setActiveSection('users')}
            >
              Open Directory
            </Button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredUsers.length === 0 ? (
            <div className="sm:col-span-2 lg:col-span-3 rounded-xl p-4 bg-[#F8FBFF] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#64748B]">
              <span>No directory accounts match "{searchQuery}".</span>
              <Button size="sm" variant="outline" onClick={() => setSearchQuery('')}>
                Clear search
              </Button>
            </div>
          ) : (
            filteredUsers.slice(0, 6).map((member) => {
              const roleMeta = ROLE_META[member.role];
              return (
                <div
                  key={member.id}
                  className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center justify-between gap-3 min-w-0"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar
                      initials={member.avatarInitials}
                      tone={roleMeta.badgeTone}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1E293B] truncate">
                        {member.name}
                      </p>
                      <p className="text-xs text-[#64748B] truncate">
                        {roleMeta.label} • {member.status}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleUserStatus(member.id)}
                  >
                    {member.status === 'active' ? 'Pause' : 'Activate'}
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </Card>

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
