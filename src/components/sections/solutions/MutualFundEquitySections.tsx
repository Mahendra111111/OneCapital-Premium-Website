import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollFade } from '@/src/components/motion/ScrollFade';
import { FundPerformanceTable } from '@/src/components/sections/solutions/FundPerformanceTable';
import { Button, Container } from '@/src/components/ui';
import {
  EQUITY_FUND_TYPE_GROUPS,
  equityFundTypePath,
} from '@/src/data/mutual-funds-page';
import {
  clearFundTableCache,
  loadTopEquityPerformers,
  peekFundTableCache,
  type EnrichedFundRow,
} from '@/src/lib/mfnav';
import { cn } from '@/src/lib/utils';

export function TypesOfEquityFundsSection() {
  const [activeGroupId, setActiveGroupId] = useState(EQUITY_FUND_TYPE_GROUPS[0]?.id ?? 'market-cap');
  const activeGroup =
    EQUITY_FUND_TYPE_GROUPS.find((group) => group.id === activeGroupId) ?? EQUITY_FUND_TYPE_GROUPS[0];

  return (
    <section
      id="types-of-equity-funds"
      className="relative border-b border-white/10 py-16 sm:py-20 lg:py-28"
      aria-labelledby="types-of-equity-funds-heading"
    >
      <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <ScrollFade>
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
              Equity Categories
            </span>
            <h2
              id="types-of-equity-funds-heading"
              className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white"
            >
              Types of Equity Funds
            </h2>
            <p className="mt-4 font-sans text-base font-normal text-[#B3B3B3] leading-relaxed">
              Equity funds invest primarily in stocks and are classified by market capitalization,
              diversification style, index tracking, sector focus, or theme. Category fit should
              follow your goals, horizon, and risk capacity — not recent returns alone.
            </p>
          </div>
        </ScrollFade>

        <ScrollFade delay={0.08} className="mt-10">
          <div
            role="tablist"
            aria-label="Equity fund type groups"
            className="flex flex-wrap gap-2 border-b border-white/10 pb-4"
          >
            {EQUITY_FUND_TYPE_GROUPS.map((group) => {
              const selected = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGroupId(group.id)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.12em] transition-colors',
                    selected
                      ? 'border-white bg-white text-black'
                      : 'border-white/15 bg-transparent text-white/70 hover:border-white/40 hover:text-white',
                  )}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </ScrollFade>

        {activeGroup ? (
          <div
            role="tabpanel"
            aria-label={activeGroup.label}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeGroup.types.map((fundType, index) => (
              <ScrollFade key={fundType.slug} delay={index * 0.04}>
                <Link
                  to={equityFundTypePath(fundType.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#1D1D1D] p-5 sm:p-6 transition-colors hover:border-white/20 hover:bg-[#262626]"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/10 text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-sans text-base font-semibold text-white">
                        {fundType.shortName}
                      </h3>
                      <p className="mt-2 text-sm font-normal leading-relaxed text-[#B3B3B3]">
                        {fundType.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-white/60 transition-colors group-hover:text-white">
                        View details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollFade>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

type TopLoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      rows: EnrichedFundRow[];
      asOf: string | null;
      fromCache: boolean;
      refreshing?: boolean;
    };

function initialTopState(): TopLoadState {
  const cached = peekFundTableCache('top-equity-5');
  if (!cached) return { status: 'loading' };
  return {
    status: 'ready',
    rows: cached.rows,
    asOf: cached.asOf,
    fromCache: true,
    refreshing: true,
  };
}

export function TopPerformingFundsSection() {
  const [loadState, setLoadState] = useState<TopLoadState>(initialTopState);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const force = reloadToken > 0;
    const cached = peekFundTableCache('top-equity-5');

    if (cached && !force) {
      setLoadState({
        status: 'ready',
        rows: cached.rows,
        asOf: cached.asOf,
        fromCache: true,
        refreshing: true,
      });
    } else if (!cached) {
      setLoadState({ status: 'loading' });
    }

    loadTopEquityPerformers(5, {
      force,
      onUpdate: (result) => {
        if (cancelled) return;
        setLoadState({
          status: 'ready',
          rows: result.rows,
          asOf: result.asOf,
          fromCache: false,
          refreshing: false,
        });
      },
    })
      .then((result) => {
        if (cancelled) return;
        setLoadState({
          status: 'ready',
          rows: result.rows,
          asOf: result.asOf,
          fromCache: result.fromCache,
          refreshing: result.fromCache,
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoadState((prev) => {
          if (prev.status === 'ready') return { ...prev, refreshing: false };
          return {
            status: 'error',
            message:
              error instanceof Error
                ? error.message
                : 'Unable to load live fund performance right now.',
          };
        });
      });

    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  return (
    <section
      id="top-performing-funds"
      className="relative border-b border-white/10 py-16 sm:py-20 lg:py-28"
      aria-labelledby="top-performing-funds-heading"
    >
      <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <ScrollFade>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
                Live Snapshot · mfnav.in
              </span>
              <h2
                id="top-performing-funds-heading"
                className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white"
              >
                Top 5 Best Performing Mutual Funds
              </h2>
              <p className="mt-4 font-sans text-base font-normal text-[#B3B3B3] leading-relaxed">
                Ranked by live 5-year CAGR across major equity categories. Use this as context for a
                conversation — not as a recommendation list.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  clearFundTableCache('top-equity-5');
                  setReloadToken((value) => value + 1);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <Button to="/contact" variant="secondary" size="md" arrow="right">
                Discuss Suitability
              </Button>
            </div>
          </div>
        </ScrollFade>

        <div className="mt-10">
          {loadState.status === 'loading' ? (
            <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-5 py-8 text-sm text-[#3A3A3A] shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
              <LoaderCircle className="h-5 w-5 animate-spin text-black" />
              Loading live top performers from mfnav.in…
            </div>
          ) : null}

          {loadState.status === 'error' ? (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-5 py-6 text-sm text-rose-100">
              {loadState.message}
              <button
                type="button"
                className="mt-3 block text-xs font-mono uppercase tracking-[0.14em] underline"
                onClick={() => setReloadToken((value) => value + 1)}
              >
                Try again
              </button>
            </div>
          ) : null}

          {loadState.status === 'ready' ? (
            <>
              <div className="mb-4 flex flex-wrap gap-3 text-xs font-mono uppercase tracking-[0.12em] text-[#757575]">
                <span>Top {loadState.rows.length} by 5Y CAGR</span>
                {loadState.asOf ? <span>NAV as of {loadState.asOf}</span> : null}
                {loadState.fromCache ? <span>Cached in this browser session</span> : null}
              </div>

              <FundPerformanceTable
                rows={loadState.rows}
                showNavColumns={false}
                maxRows={5}
              />

              {loadState.rows.length === 0 ? (
                <p className="mt-4 text-sm text-[#B3B3B3]">
                  No live performers available right now. Try refreshing in a moment.
                </p>
              ) : null}
            </>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
