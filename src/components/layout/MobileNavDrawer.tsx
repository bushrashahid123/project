import { useEffect } from 'react';
import { GraduationCap, LogOut, Search, X } from 'lucide-react';
import type { NavItem, PortalSection, User, UserRole } from '@/types';
import { cn } from '@/utils/cn';
import { ROLE_META } from '@/utils/theme';
import { Avatar } from '@/components/ui/Avatar';
import { SECTION_ICONS } from './Sidebar';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  role: UserRole;
  user: User;
  navItems: NavItem[];
  activeSection: PortalSection;
  onSelectSection: (section: PortalSection) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  role,
  user,
  navItems,
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  onLogout,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const roleInfo = ROLE_META[role];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E293B]/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className="relative w-[84vw] max-w-xs bg-white h-full border-r border-[#E2E8F0] shadow-[var(--ct-shadow-lg)] flex flex-col overflow-hidden">
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FBFF]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#DCEEFF] border border-[#C5E0FC] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-[#1E293B]" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-base text-[#1E293B] block leading-none">
                ClassTrack
              </span>
              <span className="text-[11px] text-[#64748B] block mt-1">
                {roleInfo.workspaceName}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-[#DCEEFF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Mobile Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses, tasks..."
              className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] text-sm text-[#1E293B] placeholder:text-[#64748B] focus:bg-white focus:border-[#1E293B] focus:outline-none"
            />
          </div>

          {/* Active Portal Role Badge */}
          <div className="rounded-xl p-3 bg-[#EEF6FF] border border-[#C5E0FC] flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Signed In As
              </p>
              <p className="text-xs font-semibold text-[#1E293B] mt-0.5">
                {roleInfo.workspaceName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="text-xs font-semibold text-[#1E293B] px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#FDF0E6] transition-colors cursor-pointer"
            >
              Switch Role
            </button>
          </div>

          {/* Navigation links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
              Workspace
            </p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = SECTION_ICONS[item.id];
                const isActive = item.id === activeSection;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(item.id);
                      onClose();
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[#DCEEFF] text-[#1E293B] border border-[#C5E0FC]'
                        : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#EEF6FF] border border-transparent'
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-white text-[#1E293B] border border-[#E2E8F0]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FBFF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar initials={user.avatarInitials} tone={roleInfo.badgeTone} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#1E293B] truncate">{user.name}</p>
              <p className="text-xs text-[#64748B] truncate">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            aria-label="Sign out"
            className="p-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FDF0E6] text-[#64748B] hover:text-[#1E293B] transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
