import { useEffect, useState, type FormEvent } from 'react';
import type { Assignment } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface GradeAssignmentModalProps {
  assignment: Assignment | null;
  onClose: () => void;
  onPublish: (assignmentId: string, score: number) => void;
}

export function GradeAssignmentModal({
  assignment,
  onClose,
  onPublish,
}: GradeAssignmentModalProps) {
  const [score, setScore] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!assignment) return;
    const defaultScore =
      assignment.score ?? Math.round(assignment.pointsMax * 0.92);
    setScore(String(defaultScore));
    setError('');
  }, [assignment]);

  if (!assignment) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numeric = Number(score);
    if (score.trim() === '' || Number.isNaN(numeric)) {
      setError('Enter a numeric score.');
      return;
    }
    if (numeric < 0 || numeric > assignment.pointsMax) {
      setError(`Score must be between 0 and ${assignment.pointsMax}.`);
      return;
    }
    onPublish(assignment.id, Math.round(numeric));
    onClose();
  };

  return (
    <Modal
      open={Boolean(assignment)}
      onClose={onClose}
      title="Publish Assignment Grade"
      subtitle={`${assignment.courseCode} — ${assignment.title}`}
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="powder" soft>
            {assignment.submittedCount}/{assignment.totalStudents} submitted
          </Badge>
          <Badge tone="sand" soft>
            Max {assignment.pointsMax} pts
          </Badge>
        </div>

        <Input
          label={`Score (0 – ${assignment.pointsMax})`}
          type="number"
          min={0}
          max={assignment.pointsMax}
          value={score}
          onChange={(e) => {
            setScore(e.target.value);
            if (error) setError('');
          }}
          error={error}
        />

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Publish Score
          </Button>
        </div>
      </form>
    </Modal>
  );
}
