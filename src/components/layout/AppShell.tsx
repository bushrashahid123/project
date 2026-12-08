import { useState, type ReactNode } from 'react';
import type { NavItem, PortalSection, User, UserRole } from '@/types';
import { cn } from '@/utils/cn';
import { Sidebar, SECTION_ICONS } from './Sidebar';
import { Header } from './Header';
import { MobileNavDrawer } from './MobileNavDrawer';

interface AppShellProps {
  role: UserRole;
  user: User;
  navItems: NavItem[];
  activeSection: PortalSection;
  onSelectSection: (section: PortalSection) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  unreadCount: number;
  toastMessage: string | null;
  onLogout: () => void;
  children: ReactNode;
}

export function AppShell({
  role,
  user,
  navItems,
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  sidebarCollapsed,
  onToggleSidebar,
  unreadCount,
  toastMessage,
  onLogout,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = navItems.find((item) => item.id === activeSection) ?? navItems[0];
  const mobileQuickItems = navItems.slice(0, 4);

  return (
    <div className="min-h-dvh flex bg-[#F8FBFF] text-[#1E293B] max-w-full overflow-x-clip">
      <Sidebar
        role={role}
        user={user}
        navItems={navItems}
        activeSection={activeSection}
        onSelectSection={onSelectSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={onToggleSidebar}
      />

      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        role={role}
        user={user}
        navItems={navItems}
        activeSection={activeSection}
        onSelectSection={onSelectSection}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onLogout={onLogout}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          role={role}
          user={user}
          activeSection={activeSection}
          sectionLabel={activeNav?.label ?? 'Overview'}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          unreadCount={unreadCount}
          onQuickAnnouncements={() => onSelectSection('announcements')}
          onLogout={onLogout}
        />

        {/* Main Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 lg:pb-8 min-w-0">
          {children}
        </main>
      </div>

      {/* Bottom quick nav on mobile */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {mobileQuickItems.map((item) => {
          const Icon = SECTION_ICONS[item.id];
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[11px] font-medium transition-colors cursor-pointer min-w-0',
                isActive
                  ? 'bg-[#DCEEFF] text-[#1E293B]'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Subtle status toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 max-w-xs sm:max-w-sm rounded-xl bg-[#1E293B] text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-[var(--ct-shadow-lg)] border border-white/10"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
