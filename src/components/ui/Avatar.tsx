import type { AccentTone } from '@/types';
import { cn } from '@/utils/cn';
import { TONE_SURFACE_CLASSES } from '@/utils/theme';

interface AvatarProps {
  initials: string;
  tone?: AccentTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-xs',
  lg: 'w-11 h-11 text-sm',
};

export function Avatar({ initials, tone = 'powder', size = 'md', className }: AvatarProps) {
  const toneStyles = TONE_SURFACE_CLASSES[tone];
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold border shrink-0 select-none',
        toneStyles.bg,
        toneStyles.border,
        'text-[#1E293B]',
        SIZE_CLASSES[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
