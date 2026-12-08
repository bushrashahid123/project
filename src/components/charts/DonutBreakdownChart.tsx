import { useState } from 'react';
import type { DistributionSegment } from '@/types';
import { cn } from '@/utils/cn';

interface DonutBreakdownChartProps {
  segments: DistributionSegment[];
  centerValue: string;
  centerLabel: string;
}

export function DonutBreakdownChart({
  segments,
  centerValue,
  centerLabel,
}: DonutBreakdownChartProps) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const total = Math.max(
    1,
    segments.reduce((acc, seg) => acc + seg.value, 0)
  );
  const size = 148;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const activeSegment = segments.find((s) => s.label === selectedLabel) ?? null;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 min-w-0">
      <div className="relative w-[148px] h-[148px] shrink-0">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#EEF6FF"
            strokeWidth={strokeWidth}
          />
          {segments.map((segment) => {
            const fraction = segment.value / total;
            const dashLength = fraction * circumference;
            const dashOffset = -cumulativeOffset;
            cumulativeOffset += dashLength;
            const isDimmed = selectedLabel !== null && selectedLabel !== segment.label;

            return (
              <circle
                key={segment.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={selectedLabel === segment.label ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                opacity={isDimmed ? 0.45 : 1}
                className="cursor-pointer transition-all duration-150"
                onClick={() =>
                  setSelectedLabel((prev) =>
                    prev === segment.label ? null : segment.label
                  )
                }
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
          <span className="text-xl font-bold text-[#1E293B] leading-tight">
            {activeSegment ? activeSegment.value : centerValue}
          </span>
          <span className="text-[11px] font-medium text-[#64748B] truncate max-w-full">
            {activeSegment ? activeSegment.label : centerLabel}
          </span>
        </div>
      </div>

      <div className="flex-1 w-full min-w-0 grid grid-cols-1 gap-2">
        {segments.map((segment) => {
          const pct = Math.round((segment.value / total) * 100);
          const isSelected = selectedLabel === segment.label;
          return (
            <button
              key={segment.label}
              type="button"
              onClick={() =>
                setSelectedLabel((prev) =>
                  prev === segment.label ? null : segment.label
                )
              }
              className={cn(
                'flex items-center justify-between gap-3 text-xs py-1.5 px-2.5 rounded-lg border transition-colors cursor-pointer text-left',
                isSelected
                  ? 'bg-[#EEF6FF] border-[#9AC9F9]'
                  : 'bg-[#F8FBFF] border-[#E2E8F0] hover:bg-[#EEF6FF]/60'
              )}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-[#1E293B]/15"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="text-[#1E293B] font-medium truncate">
                  {segment.label}
                </span>
              </div>
              <span className="font-semibold text-[#1E293B] shrink-0">
                {segment.value} ({pct}%)
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
