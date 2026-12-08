import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { CourseCard } from '@/features/courses/CourseCard';
import { CourseDetailModal } from '@/features/courses/CourseDetailModal';
import { EmptyState } from '@/components/ui/EmptyState';

export function TeacherClassesView() {
  const { currentUser, courses, searchQuery } = useClassTrack();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const teacherCourses = courses.filter((c) => c.instructorId === currentUser.id);
  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? teacherCourses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.room.toLowerCase().includes(query) ||
          c.department.toLowerCase().includes(query)
      )
    : teacherCourses;

  if (filtered.length === 0) {
    return (
      <EmptyState
        icon={<BookOpen className="w-5 h-5" />}
        title="No matching classes"
        description="Clear your search filter to inspect all assigned teaching sections."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-[#1E293B]">Teaching Sections</h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Monitor class averages, syllabus progress, and enrollment capacity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            mode="teacher"
            onInspect={setSelectedCourse}
          />
        ))}
      </div>

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
