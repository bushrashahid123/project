import { Clock, MapPin, Users } from 'lucide-react';
import type { Course } from '@/types';
import { TONE_SURFACE_CLASSES } from '@/utils/theme';
import { cn } from '@/utils/cn';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface CourseCardProps {
  course: Course;
  mode: 'student' | 'teacher' | 'admin';
  onInspect: (course: Course) => void;
}

export function CourseCard({ course, mode, onInspect }: CourseCardProps) {
  const tone = TONE_SURFACE_CLASSES[course.accent];

  return (
    <Card
      interactive
      className="flex flex-col justify-between gap-4 cursor-pointer"
      onClick={() => onInspect(course)}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <Badge tone={course.accent}>{course.code}</Badge>
          <span className="text-xs font-medium text-[#64748B] truncate">
            {course.department}
          </span>
        </div>

        <h3 className="text-base font-semibold text-[#1E293B] leading-snug line-clamp-2">
          {course.title}
        </h3>
        <p className="text-xs text-[#64748B] mt-1 truncate">
          {course.instructorName}
        </p>

        <div className="mt-4 space-y-1.5 text-xs text-[#64748B]">
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#1E293B]/70" />
            <span className="truncate">{course.schedule}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#1E293B]/70" />
            <span className="truncate">{course.room}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <Users className="w-3.5 h-3.5 shrink-0 text-[#1E293B]/70" />
            <span className="truncate">
              {course.enrolledCount}/{course.capacity} enrolled
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
        <ProgressBar value={course.progress} tone={course.accent} showLabel />
        <div
          className={cn(
            'rounded-xl px-3 py-2 text-xs flex items-center justify-between gap-2 border',
            tone.softBg,
            tone.border
          )}
        >
          <span className="text-[#64748B] truncate">
            {mode === 'student' ? 'Next session' : 'Class average'}
          </span>
          <span className="font-semibold text-[#1E293B] shrink-0">
            {mode === 'student' ? course.nextSession : `${course.averageGrade}%`}
          </span>
        </div>
      </div>
    </Card>
  );
}
