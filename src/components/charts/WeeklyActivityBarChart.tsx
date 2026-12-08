import { useState } from 'react';
import type { WeeklyMetricPoint } from '@/types';
import { cn } from '@/utils/cn';

interface WeeklyActivityBarChartProps {
  data: WeeklyMetricPoint[];
  primaryLabel: string;
  secondaryLabel: string;
  maxValue?: number;
  unit?: string;
}

export function WeeklyActivityBarChart({
  data,
  primaryLabel,
  secondaryLabel,
  maxValue,
  unit = 'hrs',
}: WeeklyActivityBarChartProps) {
  const [activeIndex, setActiveIndex] = useState<number>(Math.max(0, data.length - 1));

  const computedMax =
    maxValue ??
    Math.max(
      10,
      ...data.flatMap((d) => [d.primary, d.secondary])
    );

  const activePoint = data[activeIndex];

  return (
    <div className="w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs text-[#64748B]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#DCEEFF] border border-[#9AC9F9]" />
            <span>{primaryLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#E9E0FF] border border-[#C5AEFC]" />
            <span>{secondaryLabel}</span>
          </div>
        </div>
        {activePoint && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#F8FBFF] border border-[#E2E8F0] text-[11px] font-medium text-[#1E293B]">
            {activePoint.label}: {activePoint.primary} {unit} / {activePoint.secondary} {unit}
          </span>
        )}
      </div>

      <div
        className="grid gap-2 sm:gap-3 items-end h-44 pt-4 px-1 border-b border-[#E2E8F0]"
        style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}
      >
        {data.map((point, index) => {
          const primaryHeight = Math.max(8, Math.round((point.primary / computedMax) * 100));
          const secondaryHeight = Math.max(8, Math.round((point.secondary / computedMax) * 100));
          const isSelected = index === activeIndex;

          return (
            <button
              key={point.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              aria-label={`${point.label}: ${point.primary} ${unit} ${primaryLabel}, ${point.secondary} ${unit} ${secondaryLabel}`}
              className={cn(
                'flex flex-col items-center justify-end h-full gap-1.5 min-w-0 group rounded-t-lg transition-colors cursor-pointer px-0.5',
                isSelected && 'bg-[#EEF6FF]/60'
              )}
            >
              <div className="w-full flex items-end justify-center gap-1 flex-1 min-h-0">
                <div
                  className={cn(
                    'w-3 sm:w-4 rounded-t-md border transition-all duration-200',
                    isSelected
                      ? 'bg-[#C5E0FC] border-[#7DB8F5]'
                      : 'bg-[#DCEEFF] border-[#9AC9F9] group-hover:bg-[#CBE4FF]'
                  )}
                  style={{ height: `${primaryHeight}%` }}
                />
                <div
                  className={cn(
                    'w-3 sm:w-4 rounded-t-md border transition-all duration-200',
                    isSelected
                      ? 'bg-[#D7C6FF] border-[#B193FC]'
                      : 'bg-[#E9E0FF] border-[#C5AEFC] group-hover:bg-[#DDD0FF]'
                  )}
                  style={{ height: `${secondaryHeight}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="grid gap-2 sm:gap-3 pt-2"
        style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}
      >
        {data.map((point, index) => (
          <div key={point.label} className="text-center min-w-0">
            <span
              className={cn(
                'text-[11px] sm:text-xs block truncate',
                index === activeIndex
                  ? 'font-semibold text-[#1E293B]'
                  : 'font-medium text-[#64748B]'
              )}
            >
              {point.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
