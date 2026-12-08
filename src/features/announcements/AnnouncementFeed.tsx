import { Megaphone, Pin, Plus } from 'lucide-react';
import type { Announcement } from '@/types';
import { formatShortDate } from '@/utils/formatters';
import { ROLE_META, TONE_SURFACE_CLASSES } from '@/utils/theme';
import { cn } from '@/utils/cn';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

interface AnnouncementFeedProps {
  announcements: Announcement[];
  canPublish?: boolean;
  onOpenNew?: () => void;
}

export function AnnouncementFeed({
  announcements,
  canPublish = false,
  onOpenNew,
}: AnnouncementFeedProps) {
  return (
    <div className="space-y-4 min-w-0">
      {canPublish && onOpenNew && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#1E293B]">
              Campus & Course Bulletins
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Verified announcements across Student, Faculty, and Admin portals.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={onOpenNew}
          >
            New Announcement
          </Button>
        </div>
      )}

      {announcements.length === 0 ? (
        <EmptyState
          icon={<Megaphone className="w-5 h-5" />}
          title="No announcements match"
          description="Try clearing your search filter to see recent campus notices."
        />
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {announcements.map((item) => {
            const tone = TONE_SURFACE_CLASSES[item.tone];
            const authorRoleLabel = ROLE_META[item.authorRole].label;
            return (
              <Card
                key={item.id}
                className={cn(
                  'relative overflow-hidden',
                  item.pinned && 'border-[#EACF8E] bg-[#FCF5E1]/40'
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'w-2.5 h-2.5 rounded-full border border-[#1E293B]/20',
                        tone.bg
                      )}
                    />
                    <Badge tone={item.tone} soft>
                      {item.courseCode ?? 'Campus-wide'}
                    </Badge>
                    <Badge tone="neutral" soft>
                      {authorRoleLabel}
                    </Badge>
                    {item.pinned && (
                      <Badge tone="sand">
                        <Pin className="w-3 h-3" />
                        Pinned
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-[#64748B]">
                    {formatShortDate(item.createdAt)}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-[#1E293B]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 leading-relaxed">
                  {item.body}
                </p>
                <p className="text-xs font-medium text-[#1E293B] mt-3">
                  Posted by {item.authorName}
                </p>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
