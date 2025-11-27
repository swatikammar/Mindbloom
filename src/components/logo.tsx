import { Flower2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-lg font-bold font-headline text-sidebar-foreground',
        className
      )}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Flower2 className="h-5 w-5" />
      </div>
      <span className="duration-200 group-data-[collapsible=icon]:hidden">
        Mind Bloom
      </span>
    </div>
  );
}
