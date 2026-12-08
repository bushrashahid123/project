import type { ReactNode } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { UserRole } from '@/types';
import { cn } from '@/utils/cn';

interface RoleSelectionCardProps {
  role: UserRole;
  title: string;
  description: string;
  icon: ReactNode;
  selected: boolean;
  tone: 'powder' | 'lavender';
  onSelect: (role: UserRole) => void;
}

export function RoleSelectionCard({
  role,
  title,
  description,
  icon,
  selected,
  tone,
  onSelect,
}: RoleSelectionCardProps) {
  const selectedBg =
    tone === 'powder'
      ? 'bg-[#DCEEFF]/75 border-[#9AC9F9] ring-2 ring-[#DCEEFF]'
      : 'bg-[#E9E0FF]/75 border-[#C5AEFC] ring-2 ring-[#E9E0FF]';

  const iconContainerClass =
    tone === 'powder'
      ? selected
        ? 'bg-white border-[#9AC9F9] text-[#1E293B]'
        : 'bg-[#DCEEFF] border-[#C5E0FC] text-[#1E293B]'
      : selected
        ? 'bg-white border-[#C5AEFC] text-[#1E293B]'
        : 'bg-[#E9E0FF] border-[#D7C6FF] text-[#1E293B]';

  return (
    <button
      type="button"
      onClick={() => onSelect(role)}
      aria-pressed={selected}
      className={cn(
        'w-full text-left rounded-2xl border p-4 transition-all duration-150 cursor-pointer flex items-center gap-3.5 group',
        selected
          ? selectedBg
          : 'bg-white border-[#E2E8F0] hover:bg-[#F8FBFF] hover:border-[#CBD5E1]'
      )}
    >
      <div
        className={cn(
          'w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors',
          iconContainerClass
        )}
      >
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#1E293B]">{title}</span>
          {selected && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white text-[#1E293B] border border-[#E2E8F0]">
              <Check className="w-2.5 h-2.5" />
              Selected
            </span>
          )}
        </div>
        <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>

      <ChevronRight
        className={cn(
          'w-4 h-4 shrink-0 transition-transform',
          selected
            ? 'text-[#1E293B] translate-x-0.5'
            : 'text-[#64748B] group-hover:text-[#1E293B] group-hover:translate-x-0.5'
        )}
      />
    </button>
  );
}
