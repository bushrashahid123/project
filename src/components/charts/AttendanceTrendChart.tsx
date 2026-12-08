import { useState } from 'react';
import type { WeeklyMetricPoint } from '@/types';

interface AttendanceTrendChartProps {
  data: WeeklyMetricPoint[];
  unit?: string;
}

export function AttendanceTrendChart({ data, unit = '%' }: AttendanceTrendChartProps) {
  const [activeIndex, setActiveIndex] = useState<number>(Math.max(0, data.length - 1));
  const width = 560;
  const height = 180;
  const padX = 28;
  const padY = 20;

  const minVal = 60;
  const maxVal = 100;

  const getCoords = (index: number, value: number) => {
    const x =
      data.length <= 1
        ? width / 2
        : padX + (index / (data.length - 1)) * (width - padX * 2);
    const normalized = Math.max(0, Math.min(1, (value - minVal) / (maxVal - minVal)));
    const y = height - padY - normalized * (height - padY * 2);
    return { x, y };
  };

  const points = data.map((d, idx) => getCoords(idx, d.primary));
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints =
    points.length > 0
      ? `${points[0].x},${height - padY} ${polylinePoints} ${points[points.length - 1].x},${height - padY}`
      : '';

  const activePoint = data[activeIndex];

  return (
    <div className="w-full min-w-0">
      {activePoint && (
        <div className="flex items-center justify-between gap-2 mb-2 text-xs">
          <span className="text-[#64748B]">Tap or hover a week marker</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EEF6FF] border border-[#C5E0FC] font-semibold text-[#1E293B]">
            {activePoint.label}: {activePoint.primary}
            {unit}
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Attendance and engagement trend chart"
      >
        <defs>
          <linearGradient id="ctPowderArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCEEFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {[70, 80, 90, 100].map((tick) => {
          const { y } = getCoords(0, tick);
          return (
            <g key={tick}>
              <line
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <text
                x={padX - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-[#64748B] text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {areaPoints && <polygon points={areaPoints} fill="url(#ctPowderArea)" />}

        {polylinePoints && (
          <polyline
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />
        )}

        {points.map((pt, idx) => {
          const selected = idx === activeIndex;
          return (
            <g
              key={data[idx].label}
              className="cursor-pointer"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={selected ? '6' : '4.5'}
                fill={selected ? '#F4D58D' : '#FFFFFF'}
                stroke="#1E293B"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={height - 3}
                textAnchor="middle"
                className={
                  selected
                    ? 'fill-[#1E293B] font-semibold text-[11px]'
                    : 'fill-[#64748B] text-[11px]'
                }
              >
                {data[idx].label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
