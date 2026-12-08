import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import type { Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { STUDENT_GRADES, WEEKLY_STUDY_METRICS } from '@/services/mockData';
import { formatShortDate } from '@/utils/formatters';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { WeeklyActivityBarChart } from '@/components/charts/WeeklyActivityBarChart';
import { CourseDetailModal } from '@/features/courses/CourseDetailModal';

export function StudentDashboard() {
  const {
    currentUser,
    courses,
    assignments,
    announcements,
    searchQuery,
    setSearchQuery,
    setActiveSection,
    submitAssignment,
  } = useClassTrack();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const filteredCourses = query
    ? courses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.instructorName.toLowerCase().includes(query)
      )
    : courses;

  const pendingAssignments = assignments.filter((a) => {
    const isPending = a.status === 'pending' || a.status === 'overdue';
    if (!isPending) return false;
    if (!query) return true;
    return (
      a.title.toLowerCase().includes(query) ||
      a.courseCode.toLowerCase().includes(query)
    );
  });

  const studentAnnouncements = announcements.filter((a) => {
    const visibleToStudent = a.audience === 'all' || a.audience === 'student';
    if (!visibleToStudent) return false;
    if (!query) return true;
    return (
      a.title.toLowerCase().includes(query) ||
      a.body.toLowerCase().includes(query)
    );
  });

  const completedCount = assignments.filter(
    (a) => a.status === 'submitted' || a.status === 'graded'
  ).length;
  const avgScore = Math.round(
    STUDENT_GRADES.reduce((acc, g) => acc + g.currentScore, 0) / STUDENT_GRADES.length
  );

  return (
    <div className="space-y-6">
      {/* Calm Welcome Banner */}
      <Card surface="powder" padding="lg" className="relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="sand">
                <Sparkles className="w-3 h-3" />
                Fall Term 2026
              </Badge>
              <Badge tone="lavender" soft>
                {currentUser.termOrTitle}
              </Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
              Welcome back, {currentUser.name.split(' ')[0]}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              You have {pendingAssignments.length} active deliverables this week and a
              steady {avgScore}% term average across {courses.length} enrolled courses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight className="w-4 h-4" />}
              onClick={() => setActiveSection('assignments')}
            >
              Review Tasks
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveSection('grades')}
            >
              View Transcript
            </Button>
          </div>
        </div>
      </Card>

      {/* Adaptive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Enrolled Courses"
          value={courses.length}
          helper="15 credit hours"
          delta="View Courses"
          tone="powder"
          icon={<BookOpen className="w-5 h-5" />}
          onClick={() => setActiveSection('courses')}
        />
        <StatCard
          label="Term Average"
          value={`${avgScore}%`}
          helper="Cumulative standing"
          delta="3.82 GPA"
          tone="lavender"
          icon={<Award className="w-5 h-5" />}
          onClick={() => setActiveSection('grades')}
        />
        <StatCard
          label="Due This Week"
          value={pendingAssignments.length}
          helper="Next due Dec 4"
          delta="Open Tasks"
          tone="peach"
          icon={<CalendarClock className="w-5 h-5" />}
          onClick={() => setActiveSection('assignments')}
        />
        <StatCard
          label="Completed Work"
          value={`${completedCount}/${assignments.length}`}
          helper="94% on-time rate"
          delta="On Track"
          tone="sand"
          icon={<CheckCircle2 className="w-5 h-5" />}
          onClick={() => setActiveSection('assignments')}
        />
      </div>

      {/* Main Responsive Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Weekly Study Rhythm"
              subtitle="Tap or hover any day to inspect deep study vs. lab hours"
              action={<Badge tone="powder" soft>This Week</Badge>}
            />
            <WeeklyActivityBarChart
              data={WEEKLY_STUDY_METRICS}
              primaryLabel="Deep Study (hrs)"
              secondaryLabel="Studio & Labs (hrs)"
              maxValue={8}
            />
          </Card>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <Card className="h-full flex flex-col justify-between">
            <div>
              <CardHeader
                title="Upcoming Deliverables"
                subtitle="Submit pending work or open full assignment list"
                action={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveSection('assignments')}
                  >
                    See all
                  </Button>
                }
              />
              {pendingAssignments.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#64748B] py-4">
                  All matching assignments are submitted or graded.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {pendingAssignments.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge tone="powder" soft>
                            {task.courseCode}
                          </Badge>
                          {task.priority === 'due-soon' && (
                            <Badge tone="peach" soft>
                              Due Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium text-[#1E293B] truncate">
                          {task.title}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Due {formatShortDate(task.dueDate)} • {task.pointsMax} pts
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => submitAssignment(task.id)}
                      >
                        Submit
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Course Progress Strip */}
      <Card>
        <CardHeader
          title="Enrolled Courses & Syllabus Progress"
          subtitle="Tap any course to inspect syllabus details and room schedule"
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCourses.length === 0 ? (
            <div className="md:col-span-2 rounded-xl p-4 bg-[#F8FBFF] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#64748B]">
              <span>No enrolled courses match "{searchQuery}".</span>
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
                className="text-left rounded-xl p-4 bg-[#F8FBFF] hover:bg-[#EEF6FF] border border-[#E2E8F0] transition-colors cursor-pointer space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={course.accent}>{course.code}</Badge>
                  <span className="text-xs text-[#64748B] truncate">
                    {course.nextSession}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1E293B] truncate">
                  {course.title}
                </p>
                <ProgressBar value={course.progress} tone={course.accent} showLabel />
              </button>
            ))
          )}
        </div>
      </Card>

      {/* Grades & Announcements Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Current Grades Snapshot"
              subtitle="Live course standing across active subjects"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSection('grades')}
                >
                  Full Grades
                </Button>
              }
            />
            <div className="space-y-2.5">
              {STUDENT_GRADES.map((grade) => (
                <div
                  key={grade.courseId}
                  className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E293B] truncate">
                      {grade.courseTitle}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {grade.courseCode} • {grade.assignmentsCompleted}/
                      {grade.assignmentsTotal} graded
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-bold text-[#1E293B]">
                      {grade.currentScore}%
                    </span>
                    <Badge tone={grade.currentScore >= 90 ? 'sand' : 'lavender'}>
                      {grade.letterGrade}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Recent Announcements"
              subtitle="Campus and course updates"
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveSection('announcements')}
                >
                  View All
                </Button>
              }
            />
            <div className="space-y-2.5">
              {studentAnnouncements.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection('announcements')}
                  className="w-full text-left rounded-xl p-3 bg-[#F8FBFF] hover:bg-[#EEF6FF] border border-[#E2E8F0] transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={item.tone} soft>
                      <Megaphone className="w-3 h-3" />
                      {item.courseCode ?? 'Campus-wide'}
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

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
