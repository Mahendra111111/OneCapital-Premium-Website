import { useMemo, useState } from 'react';
import { SortCarets } from '@/src/components/sections/solutions/SortCarets';
import {
  SortableReturnsTable,
  type SortableSchemeRow,
} from '@/src/components/sections/solutions/SortableReturnsTable';
import { formatNav, formatPct, type EnrichedFundRow } from '@/src/lib/mfnav';
import { cn } from '@/src/lib/utils';

function displaySchemeName(name: string): string {
  return name
    .replace(/\s*[-–—]?\s*direct\s*plan\s*/gi, ' ')
    .replace(/\s*[-–—]?\s*direct\s*/gi, ' ')
    .replace(/\s*[-–—]?\s*growth\s*(option)?\s*/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*[-–—]\s*$/g, '')
    .trim();
}

type FundPerformanceTableProps = {
  rows: EnrichedFundRow[];
  /** Show NAV + 1D columns (category pages). Main snapshot can hide them. */
  showNavColumns?: boolean;
  maxRows?: number;
  className?: string;
};

type YearSortKey = 'cagr1y' | 'cagr3y' | 'cagr5y';

export function FundPerformanceTable({
  rows,
  showNavColumns = true,
  maxRows = 15,
  className,
}: FundPerformanceTableProps) {
  if (!showNavColumns) {
    const mapped: SortableSchemeRow[] = rows.map((row) => ({
      id: String(row.schemeCode),
      name: displaySchemeName(row.schemeName),
      subtitle: `${row.fundHouse}${row.subCategory ? ` · ${row.subCategory}` : ''}`,
      return1Y: row.cagr1y,
      return3Y: row.cagr3y,
      return5Y: row.cagr5y,
    }));

    return (
      <SortableReturnsTable
        rows={mapped}
        maxRows={maxRows}
        className={className}
        defaultSortKey="return5Y"
        defaultDirection="desc"
      />
    );
  }

  return (
    <FundTableWithNav
      rows={rows}
      maxRows={maxRows}
      className={className}
    />
  );
}

function FundTableWithNav({
  rows,
  maxRows,
  className,
}: {
  rows: EnrichedFundRow[];
  maxRows: number;
  className?: string;
}) {
  const [sortKey, setSortKey] = useState<YearSortKey>('cagr5y');
  const [direction, setDirection] = useState<'asc' | 'desc'>('desc');

  const sorted = useMemo(() => {
    const next = [...rows].sort((a, b) => {
      const left = a[sortKey];
      const right = b[sortKey];
      if (left == null && right == null) return 0;
      if (left == null) return 1;
      if (right == null) return -1;
      return direction === 'asc' ? left - right : right - left;
    });
    return next.slice(0, maxRows);
  }, [rows, sortKey, direction, maxRows]);

  const gridClass =
    'lg:grid-cols-[minmax(0,2.2fr)_repeat(5,minmax(4.5rem,0.65fr))]';

  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)]',
        className,
      )}
    >
      <div
        className={cn(
          'hidden border-b border-black/10 bg-[#F7F7F7] px-5 py-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5C5C5C] lg:grid lg:gap-x-4 lg:px-6',
          gridClass,
        )}
      >
        <span>Scheme</span>
        <span className="text-right">NAV</span>
        <span className="text-right">1D</span>
        <SortCarets
          label="1Y"
          active={sortKey === 'cagr1y'}
          direction={direction}
          theme="light"
          onAsc={() => {
            if (sortKey === 'cagr1y' && direction === 'asc') {
              setDirection('desc');
              return;
            }
            setSortKey('cagr1y');
            setDirection('asc');
          }}
          onDesc={() => {
            if (sortKey === 'cagr1y' && direction === 'desc') {
              setDirection('asc');
              return;
            }
            setSortKey('cagr1y');
            setDirection('desc');
          }}
        />
        <SortCarets
          label="3Y"
          active={sortKey === 'cagr3y'}
          direction={direction}
          theme="light"
          onAsc={() => {
            if (sortKey === 'cagr3y' && direction === 'asc') {
              setDirection('desc');
              return;
            }
            setSortKey('cagr3y');
            setDirection('asc');
          }}
          onDesc={() => {
            if (sortKey === 'cagr3y' && direction === 'desc') {
              setDirection('asc');
              return;
            }
            setSortKey('cagr3y');
            setDirection('desc');
          }}
        />
        <SortCarets
          label="5Y"
          active={sortKey === 'cagr5y'}
          direction={direction}
          theme="light"
          onAsc={() => {
            if (sortKey === 'cagr5y' && direction === 'asc') {
              setDirection('desc');
              return;
            }
            setSortKey('cagr5y');
            setDirection('asc');
          }}
          onDesc={() => {
            if (sortKey === 'cagr5y' && direction === 'desc') {
              setDirection('asc');
              return;
            }
            setSortKey('cagr5y');
            setDirection('desc');
          }}
        />
      </div>

      <ul className="divide-y divide-black/10">
        {sorted.map((row, index) => (
          <li
            key={row.schemeCode}
            className={cn(
              'grid gap-3 px-5 py-4 lg:grid lg:items-center lg:gap-x-4 lg:px-6',
              gridClass,
            )}
          >
            <div className="min-w-0 flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/10 bg-[#F0F0F0] font-mono text-[11px] text-[#5C5C5C]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-black">
                  {displaySchemeName(row.schemeName)}
                </p>
                <p className="mt-1 truncate text-xs text-[#6B6B6B]">
                  {row.fundHouse}
                  {row.subCategory ? ` · ${row.subCategory}` : ''}
                </p>
              </div>
            </div>

            <MetricCell label="NAV" value={formatNav(row.nav)} />
            <MetricCell label="1D" value={formatPct(row.dayChangePct)} tone={row.dayChangePct} />
            <MetricCell label="1Y" value={formatPct(row.cagr1y)} tone={row.cagr1y} />
            <MetricCell label="3Y" value={formatPct(row.cagr3y)} tone={row.cagr3y} />
            <MetricCell label="5Y" value={formatPct(row.cagr5y)} tone={row.cagr5y} emphasize />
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
}: {
  label: string;
  value: string;
  tone?: number | null;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between lg:block lg:text-right">
      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6B6B6B] lg:hidden">
        {label}
      </span>
      <span
        className={cn(
          'font-mono text-sm tabular-nums',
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
