import type { MfnavQuery } from '@/src/data/equity-fund-types';

const MFNAV_BASE = '/mfnav-api';

export type MfnavScheme = {
  scheme_code: number;
  scheme_name: string;
  fund_house: string;
  plan_type: string | null;
  option_type: string | null;
  isin: string | null;
  category: string;
  sub_category: string;
  latest_nav_date?: string | null;
  latest_nav?: number | null;
  latest_day_change_pct?: number | null;
  is_dormant?: boolean;
};

export type MfnavFundDetail = MfnavScheme & {
  latest_day_change_pct?: number | null;
  daily_metrics?: {
    as_of_date?: string;
    cagr_1y?: number;
    cagr_3y?: number;
    cagr_5y?: number;
    abs_return_1y?: number;
    abs_return_3y?: number;
    abs_return_5y?: number;
  } | null;
};

export type EnrichedFundRow = {
  schemeCode: number;
  schemeName: string;
  fundHouse: string;
  planType: string;
  category: string;
  subCategory: string;
  nav: number | null;
  navDate: string | null;
  dayChangePct: number | null;
  cagr1y: number | null;
  cagr3y: number | null;
  cagr5y: number | null;
  source: 'mfnav.in';
};

export type FundTableResult = {
  rows: EnrichedFundRow[];
  schemeCount: number;
  asOf: string | null;
  fromCache: boolean;
  highlights?: string[];
};

type Paginated<T> = {
  results: T[];
  total: number;
  page: number;
  page_size: number;
};

type CachePayload = {
  savedAt: number;
  schemeCount: number;
  rows: EnrichedFundRow[];
  asOf: string | null;
  highlights?: string[];
};

/** Stale-but-usable window — paint instantly, revalidate in background. */
const CACHE_STALE_MS = 24 * 60 * 60 * 1000;

const memoryCache = new Map<string, CachePayload>();
const inflight = new Map<string, Promise<FundTableResult>>();

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function mfnavFetch<T>(path: string, attempt = 1): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18_000);

  try {
    const response = await fetch(`${MFNAV_BASE}${path}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (response.status === 429 || response.status >= 500) {
      if (attempt < 3) {
        await sleep(350 * attempt * attempt);
        return mfnavFetch<T>(path, attempt + 1);
      }
      throw new Error(`mfnav request failed (${response.status}) for ${path}`);
    }
    if (!response.ok) {
      throw new Error(`mfnav request failed (${response.status}) for ${path}`);
    }
    return response.json() as Promise<T>;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const retriable =
      message.includes('Failed to fetch') ||
      message.includes('NetworkError') ||
      message.includes('fetch') ||
      message.includes('abort') ||
      message.includes('AbortError') ||
      message.includes('socket hang up') ||
      message.includes('ECONNRESET') ||
      message.includes('ETIMEDOUT');
    if (retriable && attempt < 3) {
      await sleep(400 * attempt * attempt);
      return mfnavFetch<T>(path, attempt + 1);
    }
    throw error instanceof Error ? error : new Error(message);
  } finally {
    clearTimeout(timeoutId);
  }
}

function includesAny(name: string, needles?: string[]): boolean {
  if (!needles?.length) return true;
  const lower = name.toLowerCase();
  return needles.some((needle) => lower.includes(needle.toLowerCase()));
}

function excludesAny(name: string, needles?: string[]): boolean {
  if (!needles?.length) return false;
  const lower = name.toLowerCase();
  return needles.some((needle) => lower.includes(needle.toLowerCase()));
}

function isGrowthPlan(scheme: MfnavScheme): boolean {
  const name = scheme.scheme_name.toLowerCase();
  if (name.includes('idcw') || name.includes('dividend')) return false;
  if (scheme.option_type?.toLowerCase() === 'growth') return true;
  return name.includes('growth');
}

function isDirectPlan(scheme: MfnavScheme): boolean {
  const name = scheme.scheme_name.toLowerCase();
  if (scheme.plan_type?.toLowerCase() === 'direct') return true;
  return name.includes('direct');
}

function cacheKey(slug: string): string {
  return `oc:mfnav:equity:${slug}:v2`;
}

function readPersisted(key: string): CachePayload | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as CachePayload;
  } catch {
    return null;
  }
}

function writePersisted(key: string, payload: CachePayload): void {
  memoryCache.set(key, payload);
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // quota — memory still works
  }
}

function ageMs(payload: CachePayload): number {
  return Date.now() - payload.savedAt;
}

function isUsable(payload: CachePayload): boolean {
  return ageMs(payload) < CACHE_STALE_MS && payload.rows.length > 0;
}

/** Sync peek for instant first paint (memory → localStorage). */
export function peekFundTableCache(slug: string): FundTableResult | null {
  const key = cacheKey(slug);
  const mem = memoryCache.get(key);
  if (mem && isUsable(mem)) {
    return {
      rows: mem.rows,
      schemeCount: mem.schemeCount,
      asOf: mem.asOf,
      fromCache: true,
      highlights: mem.highlights,
    };
  }
  const disk = readPersisted(key);
  if (disk && isUsable(disk)) {
    memoryCache.set(key, disk);
    return {
      rows: disk.rows,
      schemeCount: disk.schemeCount,
      asOf: disk.asOf,
      fromCache: true,
      highlights: disk.highlights,
    };
  }
  return null;
}

export function clearFundTableCache(slug: string): void {
  const key = cacheKey(slug);
  memoryCache.delete(key);
  inflight.delete(key);
  try {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
    sessionStorage.removeItem(key.replace(':v2', ':v1'));
  } catch {
    // ignore
  }
}

async function fetchAllCategoryFunds(
  slug: string,
  options: { maxPages?: number; pageSize?: number } = {},
): Promise<MfnavScheme[]> {
  const pageSize = options.pageSize ?? 100;
  const maxPages = options.maxPages ?? 1;
  let page = 1;
  const out: MfnavScheme[] = [];

  while (page <= maxPages) {
    const data = await mfnavFetch<Paginated<MfnavScheme>>(
      `/api/categories/${encodeURIComponent(slug)}/funds?page=${page}&page_size=${pageSize}&active_only=true`,
    );
    out.push(...data.results);
    if (out.length >= data.total || data.results.length === 0) break;
    page += 1;
  }

  return out;
}

async function fetchSearchFunds(query: string): Promise<MfnavScheme[]> {
  const data = await mfnavFetch<Paginated<MfnavScheme>>(
    `/api/funds/search?q=${encodeURIComponent(query)}&page=1&page_size=100`,
  );
  return data.results;
}

export async function listSchemesForQuery(
  query: MfnavQuery,
  options: { maxPages?: number; pageSize?: number } = {},
): Promise<MfnavScheme[]> {
  const buckets = await Promise.all(
    query.categorySlugs.map(async (slug) => {
      try {
        return await fetchAllCategoryFunds(slug, options);
      } catch {
        return [] as MfnavScheme[];
      }
    }),
  );
  let schemes = buckets.flat();

  if (query.searchQuery) {
    try {
      const searched = await fetchSearchFunds(query.searchQuery);
      schemes = [...schemes, ...searched];
    } catch {
      // keep category results if search fails
    }
  }

  const byCode = new Map<number, MfnavScheme>();
  for (const scheme of schemes) {
    byCode.set(scheme.scheme_code, scheme);
  }

  return [...byCode.values()].filter((scheme) => {
    if (!isGrowthPlan(scheme)) return false;
    if (!isDirectPlan(scheme)) return false;
    if (query.excludeEtfs) {
      const lower = scheme.scheme_name.toLowerCase();
      if (lower.includes(' etf') || lower.startsWith('etf') || lower.includes(' etf ')) {
        return false;
      }
    }
    if (!includesAny(scheme.scheme_name, query.nameIncludesAny)) return false;
    if (excludesAny(scheme.scheme_name, query.nameExcludesAny)) return false;
    return true;
  });
}

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  mapper: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      results[current] = await mapper(items[current]!);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

function toPct(value: number | null | undefined): number | null {
  if (value == null || Number.isNaN(value)) return null;
  return value * 100;
}

function schemeToRow(scheme: MfnavScheme): EnrichedFundRow {
  return {
    schemeCode: scheme.scheme_code,
    schemeName: scheme.scheme_name,
    fundHouse: scheme.fund_house,
    planType: scheme.plan_type ?? 'Direct',
    category: scheme.category,
    subCategory: scheme.sub_category,
    nav: scheme.latest_nav ?? null,
    navDate: scheme.latest_nav_date ?? null,
    dayChangePct: scheme.latest_day_change_pct ?? null,
    cagr1y: null,
    cagr3y: null,
    cagr5y: null,
    source: 'mfnav.in',
  };
}

function rankRows(details: EnrichedFundRow[]): EnrichedFundRow[] {
  return [...details].sort((a, b) => {
    const rank = (row: EnrichedFundRow) => {
      if (row.cagr5y != null) return { tier: 0, value: row.cagr5y };
      if (row.cagr3y != null) return { tier: 1, value: row.cagr3y };
      if (row.cagr1y != null) return { tier: 2, value: row.cagr1y };
      return { tier: 3, value: -999 };
    };
    const left = rank(a);
    const right = rank(b);
    if (left.tier !== right.tier) return left.tier - right.tier;
    return right.value - left.value;
  });
}

export async function enrichSchemesWithMetrics(
  schemes: MfnavScheme[],
  limit = 12,
): Promise<EnrichedFundRow[]> {
  const sample = schemes.slice(0, limit);

  const details = await mapPool(sample, 4, async (scheme) => {
    try {
      const detail = await mfnavFetch<MfnavFundDetail>(`/api/funds/${scheme.scheme_code}`);
      const metrics = detail.daily_metrics ?? {};
      return {
        schemeCode: scheme.scheme_code,
        schemeName: detail.scheme_name ?? scheme.scheme_name,
        fundHouse: detail.fund_house ?? scheme.fund_house,
        planType: detail.plan_type ?? scheme.plan_type ?? 'Direct',
        category: detail.category ?? scheme.category,
        subCategory: detail.sub_category ?? scheme.sub_category,
        nav: detail.latest_nav ?? scheme.latest_nav ?? null,
        navDate: detail.latest_nav_date ?? scheme.latest_nav_date ?? null,
        dayChangePct:
          detail.latest_day_change_pct != null
            ? detail.latest_day_change_pct
            : scheme.latest_day_change_pct ?? null,
        cagr1y: toPct(metrics.cagr_1y),
        cagr3y: toPct(metrics.cagr_3y),
        cagr5y: toPct(metrics.cagr_5y),
        source: 'mfnav.in' as const,
      } satisfies EnrichedFundRow;
    } catch {
      return schemeToRow(scheme);
    }
  });

  return rankRows(details);
}

const TOP_EQUITY_CATEGORY_SLUGS = [
  'equity-scheme-large-cap-fund',
  'equity-scheme-mid-cap-fund',
  'equity-scheme-small-cap-fund',
  'equity-scheme-flexi-cap-fund',
] as const;

function buildHighlights(rows: EnrichedFundRow[]): string[] {
  if (!rows.length) return [];

  const best = (picker: (row: EnrichedFundRow) => number | null) => {
    let winner: EnrichedFundRow | null = null;
    let bestValue = -Infinity;
    for (const row of rows) {
      const value = picker(row);
      if (value == null) continue;
      if (value > bestValue) {
        bestValue = value;
        winner = row;
      }
    }
    return winner && Number.isFinite(bestValue)
      ? { row: winner, value: bestValue }
      : null;
  };

  const shortName = (name: string) =>
    name
      .replace(/\s*[-–—]?\s*direct\s*plan\s*/gi, ' ')
      .replace(/\s*[-–—]?\s*direct\s*/gi, ' ')
      .replace(/\s*[-–—]?\s*growth\s*(option)?\s*/gi, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();

  const lines: string[] = [];
  const y5 = best((row) => row.cagr5y);
  const y3 = best((row) => row.cagr3y);
  const y1 = best((row) => row.cagr1y);
  if (y5) {
    lines.push(
      `Highest 5-year return: ${shortName(y5.row.schemeName)} — ${y5.value.toFixed(2)}%`,
    );
  }
  if (y3) {
    lines.push(
      `Highest 3-year return: ${shortName(y3.row.schemeName)} — ${y3.value.toFixed(2)}%`,
    );
  }
  if (y1) {
    lines.push(
      `Highest 1-year return: ${shortName(y1.row.schemeName)} — ${y1.value.toFixed(2)}%`,
    );
  }
  return lines;
}

async function fetchTopEquityPerformersFresh(limit: number): Promise<FundTableResult> {
  const perCategory = await Promise.all(
    TOP_EQUITY_CATEGORY_SLUGS.map(async (slug) => {
      const schemes = await listSchemesForQuery(
        {
          categorySlugs: [slug],
          nameExcludesAny: ['us ', 'usa', 'overseas', 'international', 'nasdaq', 's&p', 'japan'],
        },
        { maxPages: 1, pageSize: 60 },
      );
      return schemes.slice(0, 6);
    }),
  );

  const byCode = new Map<number, MfnavScheme>();
  for (const scheme of perCategory.flat()) {
    byCode.set(scheme.scheme_code, scheme);
  }

  const sample = [...byCode.values()];
  const ranked = await enrichSchemesWithMetrics(sample, Math.min(sample.length, 16));
  const rows = ranked.filter((row) => row.cagr5y != null).slice(0, limit);
  const asOf = rows.find((row) => row.navDate)?.navDate ?? null;
  const highlights = buildHighlights(rows);

  return {
    rows,
    schemeCount: sample.length,
    asOf,
    fromCache: false,
    highlights,
  };
}

async function fetchEquityCategoryFresh(
  query: MfnavQuery,
): Promise<Omit<FundTableResult, 'fromCache' | 'highlights'>> {
  const schemes = await listSchemesForQuery(query, { maxPages: 1, pageSize: 100 });
  if (!schemes.length) {
    throw new Error(
      'No live schemes could be loaded right now. Please refresh in a moment.',
    );
  }

  const rows = await enrichSchemesWithMetrics(schemes, 10);
  const asOf = rows.find((row) => row.navDate)?.navDate ?? null;
  return { rows, schemeCount: schemes.length, asOf };
}

type LoadOptions = {
  /** Skip cache and force a live network pull. */
  force?: boolean;
  /** Called when a fresh network result replaces a painted cache. */
  onUpdate?: (result: FundTableResult) => void;
};

/**
 * Instant paint from memory/localStorage (live data from a prior fetch), then
 * revalidate in the background. Never uses a hand-authored static JSON dump.
 */
export async function loadTopEquityPerformers(
  limit = 5,
  options: LoadOptions = {},
): Promise<FundTableResult> {
  const cacheId = `top-equity-${limit}`;
  const key = cacheKey(cacheId);
  const cached = peekFundTableCache(cacheId);

  if (cached && !options.force) {
    // Paint instantly from live cache; refresh in background.
    void revalidateTop(limit, key, options.onUpdate);
    return cached;
  }

  return revalidateTop(limit, key, options.onUpdate);
}

async function revalidateTop(
  limit: number,
  key: string,
  onUpdate?: (result: FundTableResult) => void,
): Promise<FundTableResult> {
  const existing = inflight.get(key);
  if (existing) return existing;

  const promise = (async () => {
    const fresh = await fetchTopEquityPerformersFresh(limit);
    writePersisted(key, {
      savedAt: Date.now(),
      schemeCount: fresh.schemeCount,
      rows: fresh.rows,
      asOf: fresh.asOf,
      highlights: fresh.highlights,
    });
    const result: FundTableResult = { ...fresh, fromCache: false };
    onUpdate?.(result);
    return result;
  })().finally(() => {
    inflight.delete(key);
  });

  inflight.set(key, promise);
  return promise;
}

export async function loadEquityCategoryFundTable(
  pageSlug: string,
  query: MfnavQuery,
  options: LoadOptions = {},
): Promise<FundTableResult> {
  const key = cacheKey(pageSlug);
  const cached = peekFundTableCache(pageSlug);

  if (cached && !options.force) {
    void revalidateCategory(pageSlug, query, key, options.onUpdate);
    return cached;
  }

  return revalidateCategory(pageSlug, query, key, options.onUpdate);
}

async function revalidateCategory(
  pageSlug: string,
  query: MfnavQuery,
  key: string,
  onUpdate?: (result: FundTableResult) => void,
): Promise<FundTableResult> {
  const existing = inflight.get(key);
  if (existing) return existing;

  const promise = (async () => {
    const fresh = await fetchEquityCategoryFresh(query);
    writePersisted(key, {
      savedAt: Date.now(),
      schemeCount: fresh.schemeCount,
      rows: fresh.rows,
      asOf: fresh.asOf,
    });
    const result: FundTableResult = { ...fresh, fromCache: false };
    onUpdate?.(result);
    return result;
  })().finally(() => {
    inflight.delete(key);
  });

  inflight.set(key, promise);
  return promise;
}

/** Warm popular tables in the background after the hub mounts. */
export function prefetchMutualFundTables(
  categories: Array<{ slug: string; query: MfnavQuery }>,
): void {
  if (typeof window === 'undefined') return;

  const run = () => {
    void loadTopEquityPerformers(5).catch(() => undefined);
    for (const item of categories.slice(0, 4)) {
      if (peekFundTableCache(item.slug)) continue;
      void loadEquityCategoryFundTable(item.slug, item.query).catch(() => undefined);
    }
  };

  const scheduleIdle = window.requestIdleCallback?.bind(window);
  if (typeof scheduleIdle === 'function') {
    scheduleIdle(run, { timeout: 2500 });
  } else {
    setTimeout(run, 600);
  }
}

export function formatNav(value: number | null): string {
  if (value == null) return '—';
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })}`;
}

export function formatPct(value: number | null, digits = 2): string {
  if (value == null) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}%`;
}
