import { useMemo, useState } from 'react';
import {
  SortableReturnsTable,
  type SortableSchemeRow,
} from '@/src/components/sections/solutions/SortableReturnsTable';
import { COMPANY } from '@/src/data/company';
import {
  PMS_AIF_SCHEME_DISCLAIMER,
  TOP_AIF_SCHEMES,
  TOP_PMS_SCHEMES,
  type AlternativeSchemeRow,
} from '@/src/data/pms-aif-schemes';
import { cn } from '@/src/lib/utils';

type SchemeTab = 'pms' | 'aif';

const PMS_COLUMNS = [
  { key: 'return1Y' as const, label: '1Y' },
  { key: 'return2Y' as const, label: '2Y' },
  { key: 'return3Y' as const, label: '3Y' },
  { key: 'return5Y' as const, label: '5Y' },
];

const AIF_COLUMNS = [
  { key: 'return1Y' as const, label: '1Y' },
  { key: 'return3Y' as const, label: '3Y' },
  { key: 'return5Y' as const, label: '5Y' },
];

function toSortableRows(rows: AlternativeSchemeRow[]): SortableSchemeRow[] {
  return rows.map((row) => ({
    id: row.id,
    name: row.manager,
    subtitle: row.name,
    return1Y: row.return1Y,
    return2Y: row.return2Y,
    return3Y: row.return3Y,
    return5Y: row.return5Y,
  }));
}

export function PmsAifHeroSchemesCard() {
  const [tab, setTab] = useState<SchemeTab>('pms');
  const pmsRows = useMemo(() => toSortableRows(TOP_PMS_SCHEMES), []);
  const aifRows = useMemo(() => toSortableRows(TOP_AIF_SCHEMES), []);

  const activeRows = tab === 'pms' ? pmsRows : aifRows;
  const columns = tab === 'pms' ? PMS_COLUMNS : AIF_COLUMNS;

  return (
    <div className="relative rounded-3xl border border-white/10 bg-[#1D1D1D] p-5 sm:p-7 text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#757575]">
          PMS / AIF Schemes
        </span>
        <span className="rounded-full border border-white/10 bg-[#262626] px-3 py-1 font-mono text-[11px] font-semibold text-white/90">
          APRN: {COMPANY.apmiRegistrationNo}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { id: 'pms' as const, label: 'PMS' },
            { id: 'aif' as const, label: 'AIF' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors',
              tab === item.id
                ? 'border-white bg-white text-black'
                : 'border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:text-white',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <SortableReturnsTable
          key={tab}
          rows={activeRows}
          columns={columns}
          variant="embedded"
          defaultSortKey="return5Y"
          defaultDirection="desc"
        />
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#757575]">
        {PMS_AIF_SCHEME_DISCLAIMER}
      </p>
    </div>
  );
}
