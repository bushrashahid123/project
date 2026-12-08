import { useState, type FormEvent } from 'react';
import { Users, UserPlus } from 'lucide-react';
import type { User, UserRole } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { ROLE_META } from '@/utils/theme';
import { formatFullDate } from '@/utils/formatters';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { DataTable, type TableColumn } from '@/components/ui/DataTable';
import { EmptyState } from '@/components/ui/EmptyState';
import { Tabs, type TabOption } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

type RoleFilter = 'all' | UserRole;

export function AdminUsersView() {
  const { users, searchQuery, createUser, toggleUserStatus } = useClassTrack();
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [inviteOpen, setInviteOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [department, setDepartment] = useState('Computer Science');
  const [termOrTitle, setTermOrTitle] = useState('Fall 2026 Cohort');
  const [error, setError] = useState('');

  const tabs: TabOption<RoleFilter>[] = [
    { id: 'all', label: 'All', count: users.length },
    {
      id: 'student',
      label: 'Students',
      count: users.filter((u) => u.role === 'student').length,
    },
    {
      id: 'teacher',
      label: 'Faculty',
      count: users.filter((u) => u.role === 'teacher').length,
    },
    {
      id: 'admin',
      label: 'Admins',
      count: users.filter((u) => u.role === 'admin').length,
    },
  ];

  const query = searchQuery.trim().toLowerCase();
  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesSearch =
      !query ||
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      u.department.toLowerCase().includes(query);
    return matchesRole && matchesSearch;
  });

  const handleInvite = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Name and institutional email are required.');
      return;
    }
    createUser({ name, email, role, department, termOrTitle });
    setName('');
    setEmail('');
    setError('');
    setInviteOpen(false);
  };

  const columns: TableColumn<User>[] = [
    {
      key: 'member',
      header: 'Member',
      render: (row) => {
        const meta = ROLE_META[row.role];
        return (
          <div className="flex items-center gap-3 min-w-0">
            <Avatar initials={row.avatarInitials} tone={meta.badgeTone} size="sm" />
            <div className="min-w-0">
              <p className="font-semibold text-[#1E293B] truncate">{row.name}</p>
              <p className="text-xs text-[#64748B] truncate">{row.email}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'role',
      header: 'Role',
      render: (row) => (
        <Badge tone={ROLE_META[row.role].badgeTone}>{ROLE_META[row.role].label}</Badge>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      render: (row) => <span className="text-sm text-[#1E293B]">{row.department}</span>,
    },
    {
      key: 'joined',
      header: 'Joined',
      render: (row) => (
        <span className="text-xs text-[#64748B]">{formatFullDate(row.joinedAt)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <Badge
            tone={
              row.status === 'active'
                ? 'powder'
                : row.status === 'invited'
                  ? 'sand'
                  : 'peach'
            }
            soft
          >
            {row.status}
          </Badge>
          <Button
            size="sm"
            variant="ghost"
            onClick={(ev) => {
              ev.stopPropagation();
              toggleUserStatus(row.id);
            }}
          >
            {row.status === 'active' ? 'Pause' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader
          title="Campus Directory & Roles"
          subtitle="Manage student, faculty, and admin access cleanly across portals"
          action={
            <Button
              variant="primary"
              size="sm"
              leftIcon={<UserPlus className="w-4 h-4" />}
              onClick={() => setInviteOpen(true)}
            >
              Invite Member
            </Button>
          }
        />

        <div className="mb-4">
          <Tabs options={tabs} value={roleFilter} onChange={setRoleFilter} />
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(row) => row.id}
          mobileTitle={(row) => row.name}
          emptyState={
            <EmptyState
              icon={<Users className="w-5 h-5" />}
              title="No matching members"
              description="Try another role tab or clear your search filter."
            />
          }
        />
      </Card>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Campus Member"
        subtitle="Send an onboarding invite to a student, teacher, or administrator."
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g., Maya Lin"
            error={error}
          />
          <Input
            label="Institutional Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="maya.lin@classtrack.edu"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select
              label="Portal Role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              options={[
                { value: 'student', label: 'Student' },
                { value: 'teacher', label: 'Teacher' },
                { value: 'admin', label: 'Admin' },
              ]}
            />
            <Input
              label="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </div>
          <Input
            label="Cohort or Title"
            value={termOrTitle}
            onChange={(e) => setTermOrTitle(e.target.value)}
          />
          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send Invitation
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
