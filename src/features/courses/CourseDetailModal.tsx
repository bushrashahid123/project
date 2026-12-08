import { Calendar, MapPin, UserCheck, Users } from 'lucide-react';
import type { Course } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
}

export function CourseDetailModal({ course, onClose }: CourseDetailModalProps) {
  if (!course) return null;

  return (
    <Modal
      open={Boolean(course)}
      onClose={onClose}
      title={`${course.code} — ${course.title}`}
      subtitle={`${course.department} • Led by ${course.instructorName}`}
      footer={
        <Button variant="primary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={course.accent}>{course.code}</Badge>
          <Badge tone="neutral" soft>
            {course.enrolledCount}/{course.capacity} seats filled
          </Badge>
          <Badge tone="sand" soft>
            {course.attendanceRate}% attendance
          </Badge>
        </div>

        <p className="text-sm text-[#1E293B] leading-relaxed">{course.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center gap-2.5 text-xs">
            <Calendar className="w-4 h-4 text-[#1E293B] shrink-0" />
            <div>
              <p className="text-[#64748B]">Schedule</p>
              <p className="font-semibold text-[#1E293B]">{course.schedule}</p>
            </div>
          </div>

          <div className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center gap-2.5 text-xs">
            <MapPin className="w-4 h-4 text-[#1E293B] shrink-0" />
            <div>
              <p className="text-[#64748B]">Location</p>
              <p className="font-semibold text-[#1E293B]">{course.room}</p>
            </div>
          </div>

          <div className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center gap-2.5 text-xs">
            <Users className="w-4 h-4 text-[#1E293B] shrink-0" />
            <div>
              <p className="text-[#64748B]">Class Average</p>
              <p className="font-semibold text-[#1E293B]">{course.averageGrade}%</p>
            </div>
          </div>

          <div className="rounded-xl p-3 bg-[#F8FBFF] border border-[#E2E8F0] flex items-center gap-2.5 text-xs">
            <UserCheck className="w-4 h-4 text-[#1E293B] shrink-0" />
            <div>
              <p className="text-[#64748B]">Next Session</p>
              <p className="font-semibold text-[#1E293B]">{course.nextSession}</p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <ProgressBar value={course.progress} tone={course.accent} showLabel />
        </div>
      </div>
    </Modal>
  );
}
