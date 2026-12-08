import type { AttendanceRecord, AttendanceState } from '@/types';
import { ATTENDANCE_STATE_TONE } from '@/utils/theme';
import { formatShortDate } from '@/utils/formatters';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/ui/Badge';
import { DataTable, type TableColumn } from '@/components/ui/DataTable';

interface AttendanceTrackerProps {
  records: AttendanceRecord[];
  editable?: boolean;
  onUpdateStatus?: (recordId: string, status: AttendanceState) => void;
}

const STATES: AttendanceState[] = ['present', 'late', 'absent', 'excused'];

export function AttendanceTracker({
  records,
  editable = false,
  onUpdateStatus,
}: AttendanceTrackerProps) {
  const columns: TableColumn<AttendanceRecord>[] = [
    {
      key: 'student',
      header: 'Student',
      render: (row) => (
        <div className="min-w-0">
          <p className="font-semibold text-[#1E293B] truncate">{row.studentName}</p>
          <p className="text-xs text-[#64748B] truncate">{row.note ?? 'On schedule'}</p>
        </div>
      ),
    },
    {
      key: 'course',
      header: 'Course',
      render: (row) => <Badge tone="powder" soft>{row.courseCode}</Badge>,
    },
    {
      key: 'date',
      header: 'Session Date',
      render: (row) => (
        <span className="text-xs sm:text-sm text-[#64748B]">
          {formatShortDate(row.date)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Attendance',
      align: 'right',
      render: (row) => {
        if (!editable || !onUpdateStatus) {
          const meta = ATTENDANCE_STATE_TONE[row.status];
          return <Badge tone={meta.tone}>{meta.label}</Badge>;
        }
        return (
          <div className="inline-flex flex-wrap justify-end gap-1">
            {STATES.map((state) => {
              const active = row.status === state;
              const meta = ATTENDANCE_STATE_TONE[state];
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => onUpdateStatus(row.id, state)}
                  className={cn(
                    'px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer',
                    active
                      ? 'bg-[#1E293B] text-white border-[#1E293B]'
                      : 'bg-[#F8FBFF] text-[#64748B] border-[#E2E8F0] hover:bg-[#DCEEFF] hover:text-[#1E293B]'
                  )}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={records}
      rowKey={(row) => row.id}
      mobileTitle={(row) => row.studentName}
    />
  );
}
