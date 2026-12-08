import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  hideOnMobile?: boolean;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  emptyState?: ReactNode;
  mobileTitle?: (row: T) => ReactNode;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  emptyState,
  mobileTitle,
  onRowClick,
}: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="w-full min-w-0">
      {/* Desktop & Tablet Table */}
      <div className="hidden md:block w-full overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FBFF]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#64748B] whitespace-nowrap',
                    col.align === 'right' && 'text-right',
                    col.align === 'center' && 'text-center'
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {data.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'transition-colors hover:bg-[#EEF6FF]/50',
                  onRowClick && 'cursor-pointer'
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      'px-4 py-3.5 text-sm text-[#1E293B] align-middle',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center'
                    )}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (zero horizontal overflow) */}
      <div className="flex flex-col gap-3 md:hidden">
        {data.map((row) => (
          <div
            key={rowKey(row)}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
            className={cn(
              'rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[var(--ct-shadow-sm)] space-y-2.5',
              onRowClick && 'cursor-pointer active:bg-[#EEF6FF]'
            )}
          >
            {mobileTitle && (
              <div className="pb-2 border-b border-[#E2E8F0] font-semibold text-sm text-[#1E293B]">
                {mobileTitle(row)}
              </div>
            )}
            <div className="grid grid-cols-1 gap-2">
              {columns.map((col) => (
                <div
                  key={col.key}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="font-medium text-[#64748B] shrink-0">
                    {col.header}
                  </span>
                  <div className="text-right text-[#1E293B] min-w-0 truncate">
                    {col.render(row)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
