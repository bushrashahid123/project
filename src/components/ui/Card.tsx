import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { AccentTone } from '@/types';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  surface?: 'white' | 'powder' | 'lavender' | 'peach' | 'sand';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const SURFACE_CLASSES: Record<NonNullable<CardProps['surface']>, string> = {
  white: 'bg-white border-[#E2E8F0]',
  powder: 'bg-[#EEF6FF] border-[#C5E0FC]',
  lavender: 'bg-[#F5F0FF] border-[#D7C6FF]',
  peach: 'bg-[#FDF0E6] border-[#EEC0A0]',
  sand: 'bg-[#FCF5E1] border-[#EACF8E]',
};

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

export function Card({
  surface = 'white',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border shadow-[var(--ct-shadow-sm)] min-w-0',
        SURFACE_CLASSES[surface],
        PADDING_CLASSES[padding],
        interactive && 'transition-all duration-150 hover:shadow-[var(--ct-shadow-md)] hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  accent?: AccentTone;
  className?: string;
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-3 mb-4', className)}>
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold text-[#1E293B] tracking-tight truncate">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 line-clamp-2">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
