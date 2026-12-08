import { useState, type FormEvent } from 'react';
import type { AccentTone, Announcement } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface AnnouncementFormModalProps {
  open: boolean;
  onClose: () => void;
  onPublish: (input: {
    title: string;
    body: string;
    audience: Announcement['audience'];
    courseCode?: string;
    tone: AccentTone;
  }) => void;
}

export function AnnouncementFormModal({
  open,
  onClose,
  onPublish,
}: AnnouncementFormModalProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState<Announcement['audience']>('all');
  const [courseCode, setCourseCode] = useState('');
  const [tone, setTone] = useState<AccentTone>('powder');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError('Please provide both a headline and message body.');
      return;
    }
    onPublish({
      title,
      body,
      audience,
      courseCode: courseCode.trim() || undefined,
      tone,
    });
    setTitle('');
    setBody('');
    setCourseCode('');
    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Publish Announcement"
      subtitle="Share updates calmly across student, faculty, or campus feeds."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Headline"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="e.g., Library Extended Hours for Finals"
          error={error}
        />

        <Textarea
          label="Message"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a clear, concise update..."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value as Announcement['audience'])}
            options={[
              { value: 'all', label: 'Everyone' },
              { value: 'student', label: 'Students Only' },
              { value: 'teacher', label: 'Faculty Only' },
            ]}
          />
          <Input
            label="Course Code (Optional)"
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            placeholder="e.g., CS 301"
          />
          <Select
            label="Accent Tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as AccentTone)}
            options={[
              { value: 'powder', label: 'Powder Blue' },
              { value: 'lavender', label: 'Soft Lavender' },
              { value: 'peach', label: 'Warm Peach' },
              { value: 'sand', label: 'Sand Yellow' },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Publish Notice
          </Button>
        </div>
      </form>
    </Modal>
  );
}
