import { cn } from '@/src/lib/utils';
import { formatNav, formatPct, type EnrichedFundRow } from '@/src/lib/mfnav';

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

export function FundPerformanceTable({
  rows,
  showNavColumns = true,
  maxRows = 15,
  className,
}: FundPerformanceTableProps) {
  const visible = rows.slice(0, maxRows);
  const gridClass = showNavColumns
    ? 'lg:grid-cols-[minmax(0,2.2fr)_repeat(5,minmax(4.5rem,0.65fr))]'
    : 'sm:grid-cols-[minmax(0,2.2fr)_repeat(3,minmax(5rem,0.7fr))]';

  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border border-white/10 bg-[#1D1D1D] shadow-[0_4px_24px_rgba(0,0,0,0.35)]',
        className,
      )}
    >
      <div
        className={cn(
          'hidden border-b border-white/10 px-5 py-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#757575] lg:grid lg:gap-x-4 lg:px-6',
          gridClass,
          !showNavColumns && 'sm:grid',
        )}
      >
        <span>Scheme</span>
        {showNavColumns ? (
          <>
            <span className="text-right">NAV</span>
            <span className="text-right">1D</span>
          </>
        ) : null}
        <span className="text-right">1Y</span>
        <span className="text-right">3Y</span>
        <span className="text-right">5Y</span>
      </div>

      <ul className="divide-y divide-white/10">
        {visible.map((row, index) => (
          <li
            key={row.schemeCode}
            className={cn(
              'grid gap-3 px-5 py-4 lg:items-center lg:gap-x-4 lg:px-6',
              gridClass,
              !showNavColumns && 'sm:grid sm:items-center',
            )}
          >
            <div className="min-w-0 flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#262626] font-mono text-[11px] text-white/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-white">
                  {displaySchemeName(row.schemeName)}
                </p>
                <p className="mt-1 truncate text-xs text-[#757575]">
                  {row.fundHouse}
                  {row.subCategory ? ` · ${row.subCategory}` : ''}
                </p>
              </div>
            </div>

            {showNavColumns ? (
              <>
                <MetricCell label="NAV" value={formatNav(row.nav)} stackUntil="lg" />
                <MetricCell
                  label="1D"
                  value={formatPct(row.dayChangePct)}
                  tone={row.dayChangePct}
                  stackUntil="lg"
                />
              </>
            ) : null}
            <MetricCell
              label="1Y"
              value={formatPct(row.cagr1y)}
              tone={row.cagr1y}
              stackUntil={showNavColumns ? 'lg' : 'sm'}
            />
            <MetricCell
              label="3Y"
              value={formatPct(row.cagr3y)}
              tone={row.cagr3y}
              stackUntil={showNavColumns ? 'lg' : 'sm'}
            />
            <MetricCell
              label="5Y"
              value={formatPct(row.cagr5y)}
              tone={row.cagr5y}
              emphasize
              stackUntil={showNavColumns ? 'lg' : 'sm'}
            />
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
  stackUntil = 'lg',
}: {
  label: string;
  value: string;
  tone?: number | null;
  emphasize?: boolean;
  stackUntil?: 'sm' | 'lg';
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between',
        stackUntil === 'sm' ? 'sm:block sm:text-right' : 'lg:block lg:text-right',
      )}
    >
      <span
        className={cn(
          'text-[10px] font-mono uppercase tracking-[0.14em] text-[#757575]',
          stackUntil === 'sm' ? 'sm:hidden' : 'lg:hidden',
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'font-mono text-sm tabular-nums',
          emphasize ? 'font-semibold text-white' : 'text-white/85',
          tone != null && tone > 0 && 'text-emerald-400/90',
          tone != null && tone < 0 && 'text-rose-400/90',
        )}
      >
        {value}
      </span>
    </div>
  );
}
