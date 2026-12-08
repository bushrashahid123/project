import type { ReactNode } from 'react';
import { Card } from './Card';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Card className="text-center py-10 px-6 flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-[#EEF6FF] border border-[#C5E0FC] flex items-center justify-center text-[#1E293B] mb-3">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-[#1E293B]">{title}</h3>
      <p className="text-xs sm:text-sm text-[#64748B] mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}
