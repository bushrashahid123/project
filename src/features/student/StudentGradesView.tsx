import { Award, TrendingUp } from 'lucide-react';
import type { GradeSummary } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { STUDENT_GRADES } from '@/services/mockData';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable, type TableColumn } from '@/components/ui/DataTable';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';

export function StudentGradesView() {
  const { searchQuery } = useClassTrack();
  const totalCredits = STUDENT_GRADES.reduce((acc, g) => acc + g.credits, 0);
  const weightedScore = Math.round(
    STUDENT_GRADES.reduce((acc, g) => acc + g.currentScore * g.credits, 0) / totalCredits
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredGrades = query
    ? STUDENT_GRADES.filter(
        (g) =>
          g.courseCode.toLowerCase().includes(query) ||
          g.courseTitle.toLowerCase().includes(query) ||
          g.letterGrade.toLowerCase().includes(query)
      )
    : STUDENT_GRADES;

  const columns: TableColumn<GradeSummary>[] = [
    {
      key: 'course',
      header: 'Course',
      render: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#1E293B] truncate">{row.courseTitle}</p>
          <p className="text-xs text-[#64748B]">{row.courseCode}</p>
        </div>
      ),
    },
    {
      key: 'credits',
      header: 'Credits',
      align: 'center',
      render: (row) => <span className="text-sm font-medium">{row.credits}</span>,
    },
    {
      key: 'completion',
      header: 'Completion',
      render: (row) => (
        <div className="w-32 max-w-full">
          <ProgressBar
            value={row.assignmentsCompleted}
            max={row.assignmentsTotal}
            tone="powder"
          />
          <span className="text-[11px] text-[#64748B] mt-1 block">
            {row.assignmentsCompleted}/{row.assignmentsTotal} graded
          </span>
        </div>
      ),
    },
    {
      key: 'trend',
      header: 'Trend',
      align: 'right',
      render: (row) => (
        <Badge tone={row.trend >= 0 ? 'powder' : 'peach'} soft>
          {row.trend >= 0 ? `+${row.trend}%` : `${row.trend}%`}
        </Badge>
      ),
    },
    {
      key: 'grade',
      header: 'Grade',
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-[#1E293B]">{row.currentScore}%</span>
          <Badge tone={row.currentScore >= 90 ? 'sand' : 'lavender'}>
            {row.letterGrade}
          </Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Weighted Term Average"
          value={`${weightedScore}%`}
          helper="Fall 2026 standing"
          delta="3.82 GPA"
          tone="powder"
          icon={<Award className="w-5 h-5" />}
        />
        <StatCard
          label="Credits Enrolled"
          value={totalCredits}
          helper="4 active courses"
          tone="lavender"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <StatCard
          label="Dean's List Standing"
          value="Eligible"
          helper="Min 90% threshold met"
          tone="sand"
          icon={<Award className="w-5 h-5" />}
        />
      </div>

      <Card>
        <CardHeader
          title="Gradebook Breakdown"
          subtitle="Live cumulative scores and weighted course credits"
        />
        <DataTable
          columns={columns}
          data={filteredGrades}
          rowKey={(row) => row.courseId}
          mobileTitle={(row) => `${row.courseCode} — ${row.courseTitle}`}
          emptyState={
            <EmptyState
              icon={<Award className="w-5 h-5" />}
              title="No matching grade records"
              description="Clear your search query to inspect all enrolled course grades."
            />
          }
        />
      </Card>
    </div>
  );
}
