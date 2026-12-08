import type { AccentTone } from '@/types';
import { cn } from '@/utils/cn';
import { TONE_SURFACE_CLASSES } from '@/utils/theme';

interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: AccentTone;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  tone = 'powder',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const percentage = Math.max(0, Math.min(100, (value / max) * 100));
  const barColor = TONE_SURFACE_CLASSES[tone].bar;

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-[#64748B]">Progress</span>
          <span className="font-semibold text-[#1E293B]">{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className="h-2 w-full rounded-full bg-[#EEF6FF] border border-[#E2E8F0] overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}
