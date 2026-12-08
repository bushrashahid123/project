import { cn } from '@/utils/cn';

export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  className,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EEF6FF] border border-[#E2E8F0] max-w-full',
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer inline-flex items-center gap-1.5',
              active
                ? 'bg-white text-[#1E293B] shadow-xs border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#1E293B]'
            )}
          >
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span
                className={cn(
                  'px-1.5 py-0.2 rounded-full text-[11px] font-semibold',
                  active ? 'bg-[#DCEEFF] text-[#1E293B]' : 'bg-white/70 text-[#64748B]'
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
