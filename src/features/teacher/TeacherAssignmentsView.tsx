import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useClassTrack } from '@/hooks/useClassTrack';
import { Button } from '@/components/ui/Button';
import { AssignmentList } from '@/features/assignments/AssignmentList';
import { AssignmentFormModal } from '@/features/assignments/AssignmentFormModal';

export function TeacherAssignmentsView() {
  const {
    currentUser,
    courses,
    assignments,
    searchQuery,
    createAssignment,
    gradeAssignment,
  } = useClassTrack();
  const [modalOpen, setModalOpen] = useState(false);

  const teacherCourses = courses.filter((c) => c.instructorId === currentUser.id);
  const teacherCourseIds = new Set(teacherCourses.map((c) => c.id));
  const scopedAssignments = assignments.filter((a) =>
    teacherCourseIds.has(a.courseId)
  );

  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? scopedAssignments.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.courseCode.toLowerCase().includes(query)
      )
    : scopedAssignments;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#1E293B]">
            Assignments & Grading
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Create deliverables and publish student grades across all sections.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setModalOpen(true)}
        >
          New Assignment
        </Button>
      </div>

      <AssignmentList
        assignments={filtered}
        mode="teacher"
        onGradeAssignment={gradeAssignment}
      />

      <AssignmentFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        courses={teacherCourses}
        onCreate={createAssignment}
      />
    </div>
  );
}
