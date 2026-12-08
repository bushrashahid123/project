import { Bell, LogOut, Menu, Search } from 'lucide-react';
import type { PortalSection, User, UserRole } from '@/types';
import { ROLE_META } from '@/utils/theme';
import { Avatar } from '@/components/ui/Avatar';

interface HeaderProps {
  role: UserRole;
  user: User;
  activeSection: PortalSection;
  sectionLabel: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  unreadCount: number;
  onQuickAnnouncements: () => void;
  onLogout: () => void;
}

export function Header({
  role,
  user,
  sectionLabel,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  unreadCount,
  onQuickAnnouncements,
  onLogout,
}: HeaderProps) {
  const roleInfo = ROLE_META[role];

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-3 sm:px-6 flex items-center justify-between gap-3">
      {/* Left: Mobile menu + breadcrumb */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] text-[#1E293B] hover:bg-[#DCEEFF] transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-[#1E293B] truncate">
              {sectionLabel}
            </h1>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E9E0FF] text-[#1E293B] border border-[#D7C6FF]">
              {roleInfo.workspaceName}
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] truncate hidden sm:block">
            {roleInfo.subtitle} • {user.department}
          </p>
        </div>
      </div>

      {/* Center / Right: Search + Portal Switcher + Notifications */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Search on tablet/desktop */}
        <div className="relative hidden md:block w-52 lg:w-64">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses, tasks..."
            aria-label="Search workspace"
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] text-xs sm:text-sm text-[#1E293B] placeholder:text-[#64748B] focus:bg-white focus:border-[#1E293B] focus:outline-none transition-colors"
          />
        </div>

        {/* Active Role Badge */}
        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-medium bg-[#EEF6FF] text-[#1E293B] border border-[#C5E0FC]">
          {roleInfo.label} Portal
        </span>

        {/* Announcements bell */}
        <button
          type="button"
          onClick={onQuickAnnouncements}
          aria-label="View announcements"
          className="relative p-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#EEF6FF] text-[#1E293B] transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F6C7A7] border border-[#1E293B]/20 text-[10px] font-bold text-[#1E293B] flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User pill & Sign out */}
        <div className="hidden sm:flex items-center gap-2 pl-1">
          <Avatar initials={user.avatarInitials} tone={roleInfo.badgeTone} size="sm" />
          <button
            type="button"
            onClick={onLogout}
            aria-label="Sign out"
            title="Sign out"
            className="p-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FDF0E6] hover:border-[#EEC0A0] text-[#64748B] hover:text-[#1E293B] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
