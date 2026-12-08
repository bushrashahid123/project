import type { ReactNode } from 'react';
import type { AccentTone } from '@/types';
import { cn } from '@/utils/cn';
import { TONE_SURFACE_CLASSES } from '@/utils/theme';

interface BadgeProps {
  children: ReactNode;
  tone?: AccentTone;
  soft?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'powder', soft = false, className }: BadgeProps) {
  const toneStyles = TONE_SURFACE_CLASSES[tone];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium border text-[#1E293B] whitespace-nowrap',
        soft ? toneStyles.softBg : toneStyles.bg,
        toneStyles.border,
        className
      )}
    >
      {children}
    </span>
  );
}
