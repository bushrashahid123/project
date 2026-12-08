import { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { useClassTrack } from '@/hooks/useClassTrack';
import { Card, CardHeader } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { AttendanceTracker } from '@/features/attendance/AttendanceTracker';

export function TeacherAttendanceView() {
  const { currentUser, attendance, courses, searchQuery, updateAttendance } =
    useClassTrack();
  const [courseFilter, setCourseFilter] = useState<string>('all');

  const teacherCourses = courses.filter((c) => c.instructorId === currentUser.id);
  const teacherCourseIds = new Set(teacherCourses.map((c) => c.id));

  const query = searchQuery.trim().toLowerCase();
  const filtered = attendance.filter((r) => {
    if (!teacherCourseIds.has(r.courseId)) return false;
    if (courseFilter !== 'all' && r.courseId !== courseFilter) return false;
    if (!query) return true;
    return (
      r.studentName.toLowerCase().includes(query) ||
      r.courseCode.toLowerCase().includes(query) ||
      (r.note?.toLowerCase().includes(query) ?? false)
    );
  });

  const presentCount = filtered.filter((r) => r.status === 'present').length;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="Session Attendance Roster"
          subtitle="Tap any status pill to record attendance for your assigned sections"
          action={
            <div className="w-full sm:w-64">
              <Select
                aria-label="Filter by course"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Assigned Sections' },
                  ...teacherCourses.map((c) => ({
                    value: c.id,
                    label: `${c.code} — ${c.title}`,
                  })),
                ]}
              />
            </div>
          }
        />

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge tone="powder">
            Present: {presentCount}/{filtered.length}
          </Badge>
          <Badge tone="sand" soft>
            Session: Dec 1, 2026
          </Badge>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<CalendarCheck className="w-5 h-5" />}
            title="No attendance records match"
            description="Adjust your section filter or search query to view roster entries."
          />
        ) : (
          <AttendanceTracker
            records={filtered}
            editable
            onUpdateStatus={updateAttendance}
          />
        )}
      </Card>
    </div>
  );
}
