import { useMemo, useState } from 'react';
import { SortCarets } from '@/src/components/sections/solutions/SortCarets';
import { cn } from '@/src/lib/utils';
import { formatPct } from '@/src/lib/mfnav';

export type SortableReturnKey = 'return1Y' | 'return2Y' | 'return3Y' | 'return5Y';

export type SortableSchemeRow = {
  id: string;
  name: string;
  subtitle?: string;
  return1Y: number | null;
  return2Y?: number | null;
  return3Y: number | null;
  return5Y: number | null;
};

type YearColumn = {
  key: SortableReturnKey;
  label: string;
};

type SortableReturnsTableProps = {
  rows: SortableSchemeRow[];
  columns?: YearColumn[];
  maxRows?: number;
  className?: string;
  defaultSortKey?: SortableReturnKey;
  defaultDirection?: 'asc' | 'desc';
  /** Nested inside a parent card — lighter inner chrome. */
  variant?: 'default' | 'embedded';
};

const DEFAULT_COLUMNS: YearColumn[] = [
  { key: 'return1Y', label: '1Y' },
  { key: 'return3Y', label: '3Y' },
  { key: 'return5Y', label: '5Y' },
];

function valueFor(row: SortableSchemeRow, key: SortableReturnKey): number | null {
  switch (key) {
    case 'return1Y':
      return row.return1Y;
    case 'return2Y':
      return row.return2Y ?? null;
    case 'return3Y':
      return row.return3Y;
    case 'return5Y':
      return row.return5Y;
    default: {
      const _exhaustive: never = key;
      return _exhaustive;
    }
  }
}

export function SortableReturnsTable({
  rows,
  columns = DEFAULT_COLUMNS,
  maxRows,
  className,
  defaultSortKey = 'return5Y',
  defaultDirection = 'desc',
  variant = 'default',
}: SortableReturnsTableProps) {
  const [sortKey, setSortKey] = useState<SortableReturnKey>(defaultSortKey);
  const [direction, setDirection] = useState<'asc' | 'desc'>(defaultDirection);

  const sorted = useMemo(() => {
    const next = [...rows].sort((a, b) => {
      const left = valueFor(a, sortKey);
      const right = valueFor(b, sortKey);
      if (left == null && right == null) return 0;
      if (left == null) return 1;
      if (right == null) return -1;
      return direction === 'asc' ? left - right : right - left;
    });
    return typeof maxRows === 'number' ? next.slice(0, maxRows) : next;
  }, [rows, sortKey, direction, maxRows]);

  const embedded = variant === 'embedded';
  const gridClass =
    columns.length === 4
      ? 'sm:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(3.25rem,0.55fr))]'
      : 'sm:grid-cols-[minmax(0,1.8fr)_repeat(3,minmax(3.5rem,0.6fr))]';

  return (
    <div
      className={cn(
        embedded
          ? 'overflow-hidden rounded-2xl border border-black/10 bg-white'
          : 'overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)]',
        className,
      )}
    >
      <div
        className={cn(
          'hidden border-b border-black/10 bg-[#F7F7F7] text-[10px] font-mono uppercase tracking-[0.14em] text-[#5C5C5C] sm:grid sm:gap-x-2',
          embedded ? 'px-3 py-2.5' : 'px-5 py-3.5 sm:px-6 sm:gap-x-4 text-[11px]',
          gridClass,
        )}
      >
        <span>Scheme</span>
        {columns.map((column) => (
          <SortCarets
            key={column.key}
            label={column.label}
            active={sortKey === column.key}
            direction={direction}
            theme="light"
            onAsc={() => {
              if (sortKey === column.key && direction === 'asc') {
                setDirection('desc');
                return;
              }
              setSortKey(column.key);
              setDirection('asc');
            }}
            onDesc={() => {
              if (sortKey === column.key && direction === 'desc') {
                setDirection('asc');
                return;
              }
              setSortKey(column.key);
              setDirection('desc');
            }}
          />
        ))}
      </div>

      <ul className="divide-y divide-black/10">
        {sorted.map((row, index) => (
          <li
            key={row.id}
            className={cn(
              'grid gap-2 sm:grid sm:items-center',
              embedded ? 'px-3 py-3 sm:gap-x-2' : 'px-5 py-4 sm:gap-x-4 sm:px-6 gap-3',
              gridClass,
            )}
          >
            <div className="min-w-0 flex items-start gap-2.5">
              <span
                className={cn(
                  'mt-0.5 flex shrink-0 items-center justify-center rounded-full border border-black/10 bg-[#F0F0F0] font-mono text-[#5C5C5C]',
                  embedded ? 'h-6 w-6 text-[10px]' : 'h-7 w-7 text-[11px]',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p
                  className={cn(
                    'font-semibold leading-snug text-black',
                    embedded ? 'text-xs' : 'text-sm',
                  )}
                >
                  {row.name}
                </p>
                {row.subtitle ? (
                  <p className="mt-0.5 truncate text-[11px] text-[#6B6B6B]">{row.subtitle}</p>
                ) : null}
              </div>
            </div>

            {columns.map((column) => {
              const value = valueFor(row, column.key);
              return (
                <MetricCell
                  key={column.key}
                  label={column.label}
                  value={formatPct(value)}
                  tone={value}
                  emphasize={column.key === 'return5Y'}
                  compact={embedded}
                />
              );
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricCell({
  label,
  value,
  tone,
  emphasize = false,
  compact = false,
}: {
  label: string;
  value: string;
  tone?: number | null;
  emphasize?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center justify-between sm:block sm:text-right">
      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6B6B6B] sm:hidden">
        {label}
      </span>
      <span
        className={cn(
          'font-mono tabular-nums',
          compact ? 'text-xs' : 'text-sm',
          emphasize ? 'font-semibold text-black' : 'text-[#1A1A1A]',
          tone != null && tone > 0 && 'text-emerald-700',
          tone != null && tone < 0 && 'text-rose-700',
        )}
      >
        {value}
      </span>
    </div>
  );
}
