import { useState, type FormEvent } from 'react';
import type { Assignment, Course } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface AssignmentFormModalProps {
  open: boolean;
  onClose: () => void;
  courses: Course[];
  onCreate: (input: {
    courseId: string;
    title: string;
    description: string;
    dueDate: string;
    pointsMax: number;
    priority: Assignment['priority'];
  }) => void;
}

export function AssignmentFormModal({
  open,
  onClose,
  courses,
  onCreate,
}: AssignmentFormModalProps) {
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-12');
  const [pointsMax, setPointsMax] = useState('100');
  const [priority, setPriority] = useState<Assignment['priority']>('normal');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('Please enter an assignment title.');
      return;
    }
    onCreate({
      courseId,
      title,
      description: description || 'Complete instructions posted in course syllabus.',
      dueDate,
      pointsMax: Math.max(10, Number(pointsMax) || 100),
      priority,
    });
    setTitle('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create New Assignment"
      subtitle="Publish coursework across desktop and mobile student feeds."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Course"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          options={courses.map((c) => ({
            value: c.id,
            label: `${c.code} — ${c.title}`,
          }))}
        />

        <Input
          label="Assignment Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="e.g., Responsive Grid Lab 04"
          error={error}
        />

        <Textarea
          label="Instructions"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline deliverables, rubric highlights, and submission format..."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <Input
            label="Max Points"
            type="number"
            min={10}
            max={500}
            value={pointsMax}
            onChange={(e) => setPointsMax(e.target.value)}
          />
          <Select
            label="Highlight"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Assignment['priority'])}
            options={[
              { value: 'normal', label: 'Standard' },
              { value: 'due-soon', label: 'Due Soon (Peach)' },
              { value: 'milestone', label: 'Milestone (Sand)' },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Publish Assignment
          </Button>
        </div>
      </form>
    </Modal>
  );
}
