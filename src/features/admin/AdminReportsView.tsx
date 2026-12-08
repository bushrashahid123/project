import { BarChart3 } from 'lucide-react';
import type { Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import {
  CAMPUS_ENROLLMENT_SEGMENTS,
  WEEKLY_STUDY_METRICS,
} from '@/services/mockData';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { DataTable, type TableColumn } from '@/components/ui/DataTable';
import { EmptyState } from '@/components/ui/EmptyState';
import { DonutBreakdownChart } from '@/components/charts/DonutBreakdownChart';
import { WeeklyActivityBarChart } from '@/components/charts/WeeklyActivityBarChart';

export function AdminReportsView() {
  const { courses, searchQuery } = useClassTrack();

  const query = searchQuery.trim().toLowerCase();
  const filteredCourses = query
    ? courses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.department.toLowerCase().includes(query)
      )
    : courses;

  const columns: TableColumn<Course>[] = [
    {
      key: 'course',
      header: 'Section',
      render: (row) => (
        <div>
          <p className="font-semibold text-[#1E293B]">{row.title}</p>
          <p className="text-xs text-[#64748B]">
            {row.code} • {row.department}
          </p>
        </div>
      ),
    },
    {
      key: 'capacity',
      header: 'Seat Utilization',
      align: 'center',
      render: (row) => (
        <span className="text-sm font-medium text-[#1E293B]">
          {Math.round((row.enrolledCount / row.capacity) * 100)}% ({row.enrolledCount}/
          {row.capacity})
        </span>
      ),
    },
    {
      key: 'attendance',
      header: 'Attendance',
      align: 'center',
      render: (row) => <Badge tone="powder">{row.attendanceRate}%</Badge>,
    },
    {
      key: 'avgGrade',
      header: 'Mean Score',
      align: 'right',
      render: (row) => <Badge tone="sand">{row.averageGrade}%</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Department Seat Share"
              subtitle="Active student registrations across schools"
            />
            <DonutBreakdownChart
              segments={CAMPUS_ENROLLMENT_SEGMENTS}
              centerValue="93%"
              centerLabel="Fill Rate"
            />
          </Card>
        </div>

        <div className="lg:col-span-6 min-w-0">
          <Card className="h-full">
            <CardHeader
              title="Portal Engagement Balance"
              subtitle="Daily active learning hours vs. faculty feedback sessions"
            />
            <WeeklyActivityBarChart
              data={WEEKLY_STUDY_METRICS}
              primaryLabel="Student Engagement"
              secondaryLabel="Faculty Feedback"
              maxValue={8}
            />
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader
          title="Section Health Matrix"
          subtitle="Attendance, seat capacity, and academic averages per course"
        />
        <DataTable
          columns={columns}
          data={filteredCourses}
          rowKey={(row) => row.id}
          mobileTitle={(row) => `${row.code} — ${row.title}`}
          emptyState={
            <EmptyState
              icon={<BarChart3 className="w-5 h-5" />}
              title="No matching section reports"
              description="Clear your search query to inspect all academic section metrics."
            />
          }
        />
      </Card>
    </div>
  );
}
