import { useClassTrack } from '@/hooks/useClassTrack';
import { AssignmentList } from '@/features/assignments/AssignmentList';

export function StudentAssignmentsView() {
  const { assignments, searchQuery, submitAssignment } = useClassTrack();

  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? assignments.filter(
        (a) =>
          a.title.toLowerCase().includes(query) ||
          a.courseCode.toLowerCase().includes(query) ||
          a.courseTitle.toLowerCase().includes(query)
      )
    : assignments;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-[#1E293B]">
          Coursework & Submissions
        </h2>
        <p className="text-xs sm:text-sm text-[#64748B]">
          Track upcoming deadlines, submit deliverables, and review published scores.
        </p>
      </div>

      <AssignmentList
        assignments={filtered}
        mode="student"
        onSubmitAssignment={submitAssignment}
      />
    </div>
  );
}
