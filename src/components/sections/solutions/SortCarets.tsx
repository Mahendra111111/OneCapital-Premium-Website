import { cn } from '@/src/lib/utils';

type SortCaretsProps = {
  label: string;
  active: boolean;
  direction: 'asc' | 'desc';
  onAsc: () => void;
  onDesc: () => void;
  className?: string;
};

/** Small filled triangles for year-column sort (not stroke arrows). */
export function SortCarets({
  label,
  active,
  direction,
  onAsc,
  onDesc,
  className,
}: SortCaretsProps) {
  return (
    <div className={cn('flex items-center justify-end gap-1', className)}>
      <span className={cn(active && 'text-white')}>{label}</span>
      <span className="inline-flex flex-col items-center gap-[2px]">
        <button
          type="button"
          aria-label={`Sort ${label} ascending`}
          onClick={onAsc}
          className="flex h-2.5 w-2.5 items-center justify-center"
        >
          <span
            className={cn(
              'h-0 w-0 border-x-[3.5px] border-b-[4.5px] border-x-transparent transition-colors',
              active && direction === 'asc'
                ? 'border-b-white'
                : 'border-b-[#757575] hover:border-b-white/80',
            )}
          />
        </button>
        <button
          type="button"
          aria-label={`Sort ${label} descending`}
          onClick={onDesc}
          className="flex h-2.5 w-2.5 items-center justify-center"
        >
          <span
            className={cn(
              'h-0 w-0 border-x-[3.5px] border-t-[4.5px] border-x-transparent transition-colors',
              active && direction === 'desc'
                ? 'border-t-white'
                : 'border-t-[#757575] hover:border-t-white/80',
            )}
          />
        </button>
      </span>
    </div>
  );
}
