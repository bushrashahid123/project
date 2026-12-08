import { useState } from 'react';
import { Calendar, CheckCircle2, ClipboardCheck } from 'lucide-react';
import type { Assignment, AssignmentStatus } from '@/types';
import { ASSIGNMENT_STATUS_TONE } from '@/utils/theme';
import { formatShortDate } from '@/utils/formatters';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs, type TabOption } from '@/components/ui/Tabs';
import { EmptyState } from '@/components/ui/EmptyState';
import { GradeAssignmentModal } from './GradeAssignmentModal';

interface AssignmentListProps {
  assignments: Assignment[];
  mode: 'student' | 'teacher';
  onSubmitAssignment?: (id: string) => void;
  onGradeAssignment?: (id: string, score: number) => void;
}

type FilterKey = 'all' | AssignmentStatus;

export function AssignmentList({
  assignments,
  mode,
  onSubmitAssignment,
  onGradeAssignment,
}: AssignmentListProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [gradingTarget, setGradingTarget] = useState<Assignment | null>(null);

  const tabs: TabOption<FilterKey>[] = [
    { id: 'all', label: 'All', count: assignments.length },
    {
      id: 'pending',
      label: 'In Progress',
      count: assignments.filter((a) => a.status === 'pending').length,
    },
    {
      id: 'submitted',
      label: 'Submitted',
      count: assignments.filter((a) => a.status === 'submitted').length,
    },
    {
      id: 'graded',
      label: 'Graded',
      count: assignments.filter((a) => a.status === 'graded').length,
    },
  ];

  const visible =
    filter === 'all' ? assignments : assignments.filter((a) => a.status === filter);

  return (
    <div className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs options={tabs} value={filter} onChange={setFilter} />
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<ClipboardCheck className="w-5 h-5" />}
          title="No assignments in this view"
          description="Try switching filters or clearing your search query to see other coursework."
        />
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {visible.map((item) => {
            const statusMeta = ASSIGNMENT_STATUS_TONE[item.status];
            return (
              <Card key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="powder" soft>
                      {item.courseCode}
                    </Badge>
                    <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
                    {item.priority === 'due-soon' && (
                      <Badge tone="peach" soft>
                        Due Soon
                      </Badge>
                    )}
                    {item.priority === 'milestone' && (
                      <Badge tone="sand" soft>
                        Milestone
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-semibold text-[#1E293B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Due {formatShortDate(item.dueDate)}
                    </span>
                    <span>{item.pointsMax} pts</span>
                    <span>
                      {item.submittedCount}/{item.totalStudents} submitted
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2E8F0]">
                  {item.score !== undefined ? (
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-[#64748B] block">Score</span>
                      <span className="text-base font-bold text-[#1E293B]">
                        {item.score}/{item.pointsMax}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#64748B]">
                      {mode === 'student' ? 'Ready for review' : 'Awaiting grading'}
                    </span>
                  )}

                  {mode === 'student' &&
                    (item.status === 'pending' || item.status === 'overdue') &&
                    onSubmitAssignment && (
                      <Button
                        size="sm"
                        variant="secondary"
                        leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                        onClick={() => onSubmitAssignment(item.id)}
                      >
                        Submit Work
                      </Button>
                    )}

                  {mode === 'teacher' &&
                    item.status !== 'graded' &&
                    onGradeAssignment && (
                      <Button
                        size="sm"
                        variant="lavender"
                        onClick={() => setGradingTarget(item)}
                      >
                        Publish Grade
                      </Button>
                    )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {onGradeAssignment && (
        <GradeAssignmentModal
          assignment={gradingTarget}
          onClose={() => setGradingTarget(null)}
          onPublish={onGradeAssignment}
        />
      )}
    </div>
  );
}
