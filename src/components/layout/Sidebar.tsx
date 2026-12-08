import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ChevronsLeft,
  ChevronsRight,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Users,
} from 'lucide-react';
import type { NavItem, PortalSection, User, UserRole } from '@/types';
import { cn } from '@/utils/cn';
import { ROLE_META } from '@/utils/theme';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

interface SidebarProps {
  role: UserRole;
  user: User;
  navItems: NavItem[];
  activeSection: PortalSection;
  onSelectSection: (section: PortalSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const SECTION_ICONS: Record<PortalSection, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  courses: BookOpen,
  assignments: ClipboardList,
  grades: GraduationCap,
  attendance: CalendarCheck,
  announcements: Megaphone,
  users: Users,
  reports: BarChart3,
};

export function Sidebar({
  role,
  user,
  navItems,
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const roleInfo = ROLE_META[role];

  return (
    <aside
      aria-label="Primary sidebar navigation"
      className={cn(
        'hidden lg:flex flex-col shrink-0 bg-white border-r border-[#E2E8F0] transition-all duration-200 select-none sticky top-0 h-dvh',
        collapsed ? 'w-[78px]' : 'w-64'
      )}
    >
      {/* Brand header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FBFF]">
        <div className={cn('flex items-center gap-2.5 min-w-0', collapsed && 'justify-center w-full')}>
          <div className="w-9 h-9 rounded-xl bg-[#DCEEFF] border border-[#C5E0FC] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-[#1E293B]" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <span className="font-bold text-base tracking-tight text-[#1E293B] block leading-none">
                ClassTrack
              </span>
              <span className="text-[11px] font-medium text-[#64748B] block mt-1 truncate">
                {roleInfo.workspaceName}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = SECTION_ICONS[item.id];
          const isActive = item.id === activeSection;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              title={collapsed ? item.label : undefined}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'bg-[#DCEEFF] text-[#1E293B] border border-[#C5E0FC] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#EEF6FF] border border-transparent'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={cn(
                        'px-2 py-0.5 text-[11px] font-semibold rounded-full',
                        isActive
                          ? 'bg-white text-[#1E293B]'
                          : 'bg-[#E9E0FF] text-[#1E293B]'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Subtle sunset accent note & collapse control */}
      <div className="p-3 border-t border-[#E2E8F0] space-y-3 bg-[#F8FBFF]">
        {!collapsed && (
          <div className="rounded-xl p-3 bg-[#FDF0E6] border border-[#EEC0A0]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-semibold text-[#1E293B]">
                Fall Term 2026
              </span>
              <Badge tone="sand" className="text-[10px] px-2 py-0">
                Week 12
              </Badge>
            </div>
            <p className="text-[11px] text-[#64748B] leading-relaxed">
              Finals prep opens Dec 14. Keep attendance & milestones on track.
            </p>
          </div>
        )}

        <div className={cn('flex items-center gap-2.5', collapsed ? 'justify-center' : 'justify-between')}>
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar initials={user.avatarInitials} tone={roleInfo.badgeTone} size="sm" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1E293B] truncate">{user.name}</p>
                <p className="text-[11px] text-[#64748B] truncate">{user.termOrTitle}</p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-2 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-[#DCEEFF] transition-colors cursor-pointer shrink-0"
          >
            {collapsed ? (
              <ChevronsRight className="w-4 h-4" />
            ) : (
              <ChevronsLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
