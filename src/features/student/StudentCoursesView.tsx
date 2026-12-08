import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Course } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { CourseCard } from '@/features/courses/CourseCard';
import { CourseDetailModal } from '@/features/courses/CourseDetailModal';
import { EmptyState } from '@/components/ui/EmptyState';

export function StudentCoursesView() {
  const { courses, searchQuery } = useClassTrack();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? courses.filter(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.instructorName.toLowerCase().includes(query)
      )
    : courses;

  if (filtered.length === 0) {
    return (
      <EmptyState
        icon={<BookOpen className="w-5 h-5" />}
        title="No matching courses"
        description="Adjust your search query to view your enrolled courses."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-[#1E293B]">Enrolled Courses</h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Select any course card to view session details, syllabus progress, and seat info.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            mode="student"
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
