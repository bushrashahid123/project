import { useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Plus,
  Users,
} from 'lucide-react';
import type { Assignment, Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import {
  ATTENDANCE_TREND_METRICS,
  TEACHER_ACTIVITY_METRICS,
} from '@/services/mockData';
import { formatShortDate } from '@/utils/formatters';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AttendanceTrendChart } from '@/components/charts/AttendanceTrendChart';
import { WeeklyActivityBarChart } from '@/components/charts/WeeklyActivityBarChart';
import { AssignmentFormModal } from '@/features/assignments/AssignmentFormModal';
import { GradeAssignmentModal } from '@/features/assignments/GradeAssignmentModal';
import { CourseDetailModal } from '@/features/courses/CourseDetailModal';

export function TeacherDashboard() {
  const {
    currentUser,
    courses,
    assignments,
    attendance,
    searchQuery,
    setSearchQuery,
    setActiveSection,
    createAssignment,
    gradeAssignment,
  } = useClassTrack();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [gradingTarget, setGradingTarget] = useState<Assignment | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const teacherCourses = courses.filter((c) => c.instructorId === currentUser.id);
  const teacherCourseIds = new Set(teacherCourses.map((c) => c.id));

  const visibleCourses = query
    ? teacherCourses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.department.toLowerCase().includes(query)
      )
    : teacherCourses;

  const teacherAssignments = assignments.filter((a) =>
    teacherCourseIds.has(a.courseId)
  );
  const ungraded = teacherAssignments.filter((a) => {
    if (a.status === 'graded') return false;
    if (!query) return true;
    return (
      a.title.toLowerCase().includes(query) ||
      a.courseCode.toLowerCase().includes(query)
    );
  });

  const teacherAttendance = attendance.filter((r) =>
    teacherCourseIds.has(r.courseId)
  );

  const totalStudents = teacherCourses.reduce((acc, c) => acc + c.enrolledCount, 0);
  const presentRate = Math.round(
    (teacherAttendance.filter((r) => r.status === 'present').length /
      Math.max(1, teacherAttendance.length)) *
      100
  );

  return (
    <div className="space-y-6">
      {/* Calm Faculty Header */}
      <Card surface="lavender" padding="lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="powder">Faculty Workspace</Badge>
              <Badge tone="sand" soft>
                {currentUser.termOrTitle}
              </Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
              Good morning, {currentUser.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {ungraded.length} assignments are awaiting rubric scores across your{' '}
              {teacherCourses.length} assigned classes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setModalOpen(true)}
            >
              New Assignment
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveSection('attendance')}
            >
              Take Attendance
            </Button>
          </div>
        </div>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Assigned Classes"
          value={teacherCourses.length}
          helper="Fall Term 2026"
          delta="View Classes"
          tone="powder"
          icon={<BookOpen className="w-5 h-5" />}
          onClick={() => setActiveSection('courses')}
        />
        <StatCard
          label="Total Roster"
          value={totalStudents}
          helper={`Across ${teacherCourses.length} sections`}
          delta="94% active"
          tone="lavender"
          icon={<Users className="w-5 h-5" />}
          onClick={() => setActiveSection('courses')}
        />
        <StatCard
          label="Grading Queue"
          value={ungraded.length}
          helper="Submissions ready"
          delta="Review"
          tone="peach"
          icon={<ClipboardList className="w-5 h-5" />}
          onClick={() => setActiveSection('assignments')}
        />
        <StatCard
          label="Today's Attendance"
          value={`${presentRate}%`}
          helper="Latest section check-ins"
          delta="Open Roster"
          tone="sand"
          icon={<CalendarCheck className="w-5 h-5" />}
          onClick={() => setActiveSection('attendance')}
        />
      </div>

      {/* Assigned Classes & Subjects */}
      <Card>
        <CardHeader
          title="Assigned Classes & Subjects"
          subtitle="Tap any class card to inspect schedule, syllabus progress, and class average"
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setActiveSection('courses')}
            >
              Manage Classes
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCourses.length === 0 ? (
            <div className="md:col-span-2 rounded-xl p-4 bg-[#F8FBFF] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#64748B]">
              <span>No assigned classes match "{searchQuery}".</span>
              <Button size="sm" variant="outline" onClick={() => setSearchQuery('')}>
                Clear search
              </Button>
            </div>
          ) : (
            visibleCourses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedCourse(course)}
                className="text-left rounded-xl p-4 bg-[#F8FBFF] hover:bg-[#EEF6FF] border border-[#E2E8F0] transition-colors cursor-pointer space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge tone={course.accent}>{course.code}</Badge>
                    <Badge tone="neutral" soft>
                      {course.department}
                    </Badge>
                  </div>
                  <span className="text-xs font-medium text-[#64748B] truncate">
                    {course.enrolledCount}/{course.capacity} students
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1E293B] truncate">
                  {course.title}
                </p>
                <p className="text-xs text-[#64748B] truncate">
                  {course.schedule} • {course.room}
                </p>
                <ProgressBar value={course.progress} tone={course.accent} showLabel />
              </button>
            ))
          )}
        </div>
      </Card>

      {/* Teaching Activity & Attendance Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Weekly Teaching Activity"
              subtitle="Lecture/studio instruction vs. grading & student advising"
              action={<Badge tone="lavender" soft>18.7 hrs</Badge>}
            />
            <WeeklyActivityBarChart
              data={TEACHER_ACTIVITY_METRICS}
              primaryLabel="Lectures & Labs (hrs)"
              secondaryLabel="Grading & Advising (hrs)"
              maxValue={6}
            />
          </Card>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="6-Week Class Attendance Trend"
              subtitle="Average attendance rate across assigned sections"
              action={<Badge tone="powder" soft>Weeks 7–12</Badge>}
            />
            <AttendanceTrendChart data={ATTENDANCE_TREND_METRICS} />
          </Card>
        </div>
      </div>

      {/* Quick Grading Queue */}
      <Card>
        <CardHeader
          title="Quick Grading Queue"
          subtitle="Enter and publish scores directly from your overview"
          action={
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveSection('assignments')}
            >
              View all assignments
            </Button>
          }
        />
        {ungraded.length === 0 ? (
          <p className="text-xs sm:text-sm text-[#64748B] py-3">
            All assignments in your assigned classes have been graded.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ungraded.map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-3.5 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge tone="powder" soft>
                      {item.courseCode}
                    </Badge>
                    <span className="text-xs text-[#64748B]">
                      {item.submittedCount}/{item.totalStudents} submitted
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#1E293B] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Due {formatShortDate(item.dueDate)} • {item.pointsMax} pts
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="lavender"
                  onClick={() => setGradingTarget(item)}
                >
                  Grade
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <AssignmentFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        courses={teacherCourses}
        onCreate={createAssignment}
      />

      <GradeAssignmentModal
        assignment={gradingTarget}
        onClose={() => setGradingTarget(null)}
        onPublish={gradeAssignment}
      />

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
