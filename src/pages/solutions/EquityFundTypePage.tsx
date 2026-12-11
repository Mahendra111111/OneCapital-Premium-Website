import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  RefreshCw,
} from 'lucide-react';
import { MutualFundCalculatorEmbed } from '@/src/components/calculators/MutualFundCalculatorEmbed';
import { ScrollFade } from '@/src/components/motion/ScrollFade';
import { FundPerformanceTable } from '@/src/components/sections/solutions/FundPerformanceTable';
import { SolutionsBreadcrumb } from '@/src/components/sections/solutions/shared/SolutionsBreadcrumb';
import { Button, Container, DisplayHeading } from '@/src/components/ui';
import {
  ALL_EQUITY_FUND_TYPES,
  EQUITY_CATEGORY_DISCLAIMER,
  EQUITY_TAXATION_POINTS,
  equityFundTypePath,
  getEquityFundTypeBySlug,
} from '@/src/data/equity-fund-types';
import { COMPANY } from '@/src/data/company';
import { usePageSeo } from '@/src/hooks/usePageSeo';
import {
  clearFundTableCache,
  formatPct,
  loadEquityCategoryFundTable,
  peekFundTableCache,
  type EnrichedFundRow,
} from '@/src/lib/mfnav';
import { buildServiceJsonLd } from '@/src/lib/seo';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      rows: EnrichedFundRow[];
      schemeCount: number;
      asOf: string | null;
      fromCache: boolean;
      refreshing?: boolean;
    };

function initialCategoryState(slug: string): LoadState {
  const cached = peekFundTableCache(slug);
  if (!cached) return { status: 'loading' };
  return {
    status: 'ready',
    rows: cached.rows,
    schemeCount: cached.schemeCount,
    asOf: cached.asOf,
    fromCache: true,
    refreshing: true,
  };
}

export default function EquityFundTypePage() {
  const { slug = '' } = useParams();
  const fundType = getEquityFundTypeBySlug(slug);
  const [loadState, setLoadState] = useState<LoadState>(() =>
    fundType ? initialCategoryState(fundType.slug) : { status: 'loading' },
  );
  const [reloadToken, setReloadToken] = useState(0);

  usePageSeo({
    title: fundType
      ? `${fundType.name} | Mutual Funds | ${COMPANY.brandName}`
      : `Equity Fund Category | ${COMPANY.brandName}`,
    description: fundType
      ? `${fundType.description} Live NAVs via mfnav.in. ${COMPANY.brandName} helps you assess suitability before investing.`
      : 'Explore equity mutual fund categories with live NAV data.',
    path: fundType ? equityFundTypePath(fundType.slug) : '/solutions/mutual-funds',
    keywords: fundType
      ? [fundType.name, fundType.shortName, 'mutual funds', 'equity funds', COMPANY.brandName]
      : undefined,
    image: '/images/solutions/solutions-hub.jpg',
    type: 'product',
    jsonLd: fundType
      ? buildServiceJsonLd({
          name: fundType.name,
          description: fundType.description,
          path: equityFundTypePath(fundType.slug),
          serviceType: 'Mutual Fund Category',
        })
      : undefined,
  });

  useEffect(() => {
    if (!fundType) return;
    let cancelled = false;
    const force = reloadToken > 0;
    const cached = peekFundTableCache(fundType.slug);

    if (cached && !force) {
      setLoadState({
        status: 'ready',
        rows: cached.rows,
        schemeCount: cached.schemeCount,
        asOf: cached.asOf,
        fromCache: true,
        refreshing: true,
      });
    } else if (!cached) {
      setLoadState({ status: 'loading' });
    }

    loadEquityCategoryFundTable(fundType.slug, fundType.mfnav, {
      force,
      onUpdate: (result) => {
        if (cancelled) return;
        setLoadState({
          status: 'ready',
          rows: result.rows,
          schemeCount: result.schemeCount,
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
          schemeCount: result.schemeCount,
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
                : 'Unable to load live fund data right now.',
          };
        });
      });

    return () => {
      cancelled = true;
    };
  }, [fundType, reloadToken]);

  const related = useMemo(() => {
    if (!fundType) return [];
    return ALL_EQUITY_FUND_TYPES.filter(
      (item) => item.groupId === fundType.groupId && item.slug !== fundType.slug,
    ).slice(0, 6);
  }, [fundType]);

  if (!fundType) {
    return <Navigate to="/solutions/mutual-funds" replace />;
  }

  const average5y =
    loadState.status === 'ready'
      ? average(loadState.rows.map((row) => row.cagr5y).filter((value): value is number => value != null))
      : null;

  return (
    <div className="flex w-full flex-col bg-black text-white selection:bg-black selection:text-white">
      <header className="relative border-b border-white/10 pt-[max(7.5rem,env(safe-area-inset-top))]">
        <Container className="mx-auto w-full max-w-[1400px] px-6 pb-14 sm:px-8 lg:px-12 lg:pb-20">
          <ScrollFade>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SolutionsBreadcrumb
                current={fundType.shortName}
                parents={[
                  { label: 'Mutual Funds', to: '/solutions/mutual-funds' },
                  { label: 'Equity Types', to: '/solutions/mutual-funds#types-of-equity-funds' },
                ]}
              />
              <Link
                to="/solutions/mutual-funds#types-of-equity-funds"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-white/90 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Equity Types</span>
              </Link>
            </div>

            <div className="mt-10 max-w-4xl">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
                Equity Mutual Funds
              </span>
              <DisplayHeading className="mt-3 text-white text-balance tracking-tight">
                {fundType.name}
              </DisplayHeading>
              <p className="mt-6 text-base sm:text-lg font-light text-white/80 leading-relaxed max-w-3xl">
                {fundType.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <StatChip
                  label="Live schemes"
                  value={
                    loadState.status === 'ready' ? String(loadState.schemeCount) : '…'
                  }
                />
                <StatChip
                  label="Horizon"
                  value={fundType.horizonYears}
                />
                <StatChip
                  label="Avg 5Y CAGR*"
                  value={average5y == null ? '—' : formatPct(average5y)}
                />
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary" size="md" arrow="right">
                  Discuss Suitability
                </Button>
                <Button to="#live-funds" variant="secondary" size="md">
                  View Live Funds
                </Button>
              </div>
            </div>
          </ScrollFade>
        </Container>
      </header>

      <main className="relative w-full bg-black text-white">
        <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <ScrollFade className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  What are {fundType.shortName} Funds?
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#B3B3B3]">{fundType.mandate}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#757575]">{fundType.riskNote}</p>
              </ScrollFade>
              <ScrollFade className="lg:col-span-5" delay={0.08}>
                <div className="rounded-3xl border border-white/10 bg-[#1D1D1D] p-6 sm:p-7">
                  <h3 className="text-lg font-semibold text-white">Advantages</h3>
                  <ul className="mt-5 space-y-3">
                    {fundType.advantages.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#B3B3B3]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollFade>
            </div>
          </Container>
        </section>

        <section
          id="live-funds"
          className="scroll-mt-28 border-b border-white/10 py-14 sm:py-16 lg:py-24"
        >
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <ScrollFade>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-3xl">
                  <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
                    Live Data · mfnav.in
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Top Schemes in {fundType.shortName}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                    Direct Growth plans with live NAV from mfnav.in. Return columns use mfnav
                    calculated CAGR metrics where available, sorted by 5-year CAGR. This is
                    education — not a recommendation list.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearFundTableCache(fundType.slug);
                    setReloadToken((value) => value + 1);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
              </div>
            </ScrollFade>

            <div className="mt-8">
              {loadState.status === 'loading' ? (
                <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-5 py-8 text-sm text-[#3A3A3A] shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                  <LoaderCircle className="h-5 w-5 animate-spin text-black" />
                  Loading live schemes from mfnav.in…
                </div>
              ) : null}

              {loadState.status === 'error' ? (
                <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 px-5 py-6 sm:px-6">
                  <p className="text-sm font-medium text-rose-100">
                    Live data is temporarily unavailable
                  </p>
                  <p className="mt-2 text-sm text-rose-100/80">
                    {loadState.message.includes('Failed to fetch')
                      ? 'The market data feed timed out or was rate-limited. Wait a few seconds and try again.'
                      : loadState.message}
                  </p>
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-200/40 px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-rose-50 transition-colors hover:bg-rose-100 hover:text-black"
                    onClick={() => {
                      clearFundTableCache(fundType.slug);
                      setReloadToken((value) => value + 1);
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Try again
                  </button>
                </div>
              ) : null}

              {loadState.status === 'ready' ? (
                <>
                  <div className="mb-4 flex flex-wrap gap-3 text-xs font-mono uppercase tracking-[0.12em] text-[#757575]">
                    <span>
                      Showing {Math.min(loadState.rows.length, 15)} of {loadState.schemeCount} matched
                      Direct Growth schemes
                    </span>
                    {loadState.asOf ? <span>NAV as of {loadState.asOf}</span> : null}
                    {loadState.fromCache ? <span>Cached in this browser session</span> : null}
                  </div>

                  <FundPerformanceTable
                    rows={loadState.rows}
                    showNavColumns
                    maxRows={15}
                  />

                  {loadState.rows.length === 0 ? (
                    <p className="mt-4 text-sm text-[#B3B3B3]">
                      No active Direct Growth schemes matched this filter right now. Try refreshing
                      later or talk to us for a suitability discussion.
                    </p>
                  ) : null}
                </>
              ) : null}

              <p className="mt-6 text-xs leading-relaxed text-[#757575]">
                {EQUITY_CATEGORY_DISCLAIMER} *Average 5Y uses currently loaded rows with available
                CAGR data only.
              </p>
            </div>
          </Container>
        </section>

        <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
              <ScrollFade>
                <InfoCard title="How these funds work" items={fundType.howItWorks} />
              </ScrollFade>
              <ScrollFade delay={0.08}>
                <InfoCard title="Who should invest" items={fundType.whoShouldInvest} />
              </ScrollFade>
            </div>
          </Container>
        </section>

        <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <ScrollFade>
              <InfoCard title="Taxation snapshot" items={[...EQUITY_TAXATION_POINTS]} />
            </ScrollFade>
          </Container>
        </section>

        <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <ScrollFade>
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
                  FAQ
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-sm text-[#B3B3B3]">
                  Clear answers on horizon, risk, performance and how {COMPANY.brandName} can help.
                </p>
              </div>
            </ScrollFade>
            <div className="mt-8 grid gap-4">
              {fundType.faqs.map((faq, index) => (
                <ScrollFade key={faq.q} delay={index * 0.04}>
                  <details className="group overflow-hidden rounded-3xl border border-white/10 bg-[#1D1D1D] shadow-[0_8px_28px_rgba(0,0,0,0.28)] transition-colors open:border-white/20 open:bg-[#222]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-6 sm:py-6">
                      <span className="pr-2 text-left text-sm sm:text-base font-semibold text-white leading-snug">
                        {faq.q}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-transform duration-300 group-open:rotate-180 group-open:border-white/30 group-open:bg-white group-open:text-black">
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </summary>
                    <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                      <p className="text-sm leading-relaxed text-[#B3B3B3]">{faq.a}</p>
                    </div>
                  </details>
                </ScrollFade>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
          <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
            <ScrollFade>
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] font-medium text-[#757575]">
                  Calculator
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  Plan a contribution
                </h2>
                <p className="mt-4 text-sm text-[#B3B3B3]">
                  Illustrative outcomes only — not a forecast of any scheme on this page.
                </p>
              </div>
            </ScrollFade>
            <MutualFundCalculatorEmbed />
          </Container>
        </section>

        {related.length > 0 ? (
          <section className="border-b border-white/10 py-14 sm:py-16 lg:py-24">
            <Container className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
              <ScrollFade>
                <h2 className="text-2xl font-semibold text-white">Related equity types</h2>
              </ScrollFade>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={equityFundTypePath(item.slug)}
                    className="rounded-2xl border border-white/10 bg-[#1D1D1D] p-5 transition-colors hover:border-white/25 hover:bg-[#262626]"
                  >
                    <p className="font-semibold text-white">{item.shortName}</p>
                    <p className="mt-2 text-sm text-[#B3B3B3] line-clamp-2">{item.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-white/70">
                      Open <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        ) : null}
      </main>
    </div>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#1D1D1D] px-4 py-3 min-w-[8.5rem]">
      <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#757575]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="h-full rounded-3xl border border-white/10 bg-[#1D1D1D] p-6 sm:p-7 shadow-[0_8px_28px_rgba(0,0,0,0.28)]">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#262626] text-white">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
      </div>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#B3B3B3]">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function average(values: number[]): number | null {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
