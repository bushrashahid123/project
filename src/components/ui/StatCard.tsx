import type { ReactNode } from 'react';
import type { AccentTone } from '@/types';
import { cn } from '@/utils/cn';
import { TONE_SURFACE_CLASSES } from '@/utils/theme';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon: ReactNode;
  tone?: AccentTone;
  delta?: string;
  onClick?: () => void;
}

export function StatCard({
  label,
  value,
  helper,
  icon,
  tone = 'powder',
  delta,
  onClick,
}: StatCardProps) {
  const toneStyles = TONE_SURFACE_CLASSES[tone];

  return (
    <Card
      className={cn('flex flex-col justify-between gap-3', onClick && 'cursor-pointer')}
      interactive={Boolean(onClick)}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B] truncate">{label}</p>
          <p className="text-2xl font-bold text-[#1E293B] tracking-tight mt-1">
            {value}
          </p>
        </div>
        <div
          className={cn(
            'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0',
            toneStyles.iconBg,
            toneStyles.border
          )}
        >
          {icon}
        </div>
      </div>

      {(helper || delta) && (
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
          <span className="text-[#64748B] truncate">{helper}</span>
          {delta && (
            <span
              className={cn(
                'px-2 py-0.5 rounded-full font-medium text-[#1E293B] border shrink-0',
                toneStyles.softBg,
                toneStyles.border
              )}
            >
              {delta}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}
