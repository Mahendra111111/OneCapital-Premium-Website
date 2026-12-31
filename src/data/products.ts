import { COMPANY } from './company';
import { SOLUTION_PILLARS, getPillarPageHref } from './solutions-pillars';

export type ProductJourneyId = 'portfolio-management' | 'capital-strategy' | 'wealth-management';

export type ProductGroupId = 'portfolios' | 'listed-markets' | 'advice';

export type ProductGroup = {
  id: ProductGroupId;
  title: string;
};

export const PRODUCT_GROUPS: readonly ProductGroup[] = [
  { id: 'portfolios', title: 'Portfolios' },
  { id: 'listed-markets', title: 'Listed markets' },
  { id: 'advice', title: 'Advice' },
];

export type ProductChild = {
  name: string;
  /** Omit when Word lists a named child without a dedicated route. */
  path?: string;
};

export type ProductOffer = {
  id: string;
  path: string;
  /** Short label for menus. */
  navLabel: string;
  /** Visible product name in menus, breadcrumbs, and related rows. */
  title: string;
  /** Page heading when it is shorter than the product name. */
  headline?: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  opening: string;
  audience: string;
  features: string[];
  difference: string;
  journeyId: ProductJourneyId;
  group: ProductGroupId;
  /** When set, this offer is listed under that parent instead of as its own row. */
  parentId?: string;
  /** Copy source only. Omitted from menus, the catalogue, and related links. */
  unlisted?: boolean;
  /** Short eligibility or risk line shared by the hub and the product page. */
  eligibility: string;
  note?: string;
  /** Sequence shown on the product page when the offer needs a picture, not only a list. */
  diagram?: StrategyDiagram;
};

export type StrategyStep = {
  kicker: string;
  title: string;
};

export type StrategyDiagram = {
  kind: 'stack' | 'flow';
  steps: readonly StrategyStep[];
};

const brand = COMPANY.brandName;

export const PRODUCT_OFFERS: ProductOffer[] = [
  {
    id: 'mutual-funds',
    path: '/solutions/mutual-funds',
    navLabel: 'Mutual Funds',
    title: 'Mutual Funds',
    seoTitle: 'Mutual Funds Services - Mutual Fund Advisor | One Capital',
    seoDescription:
      'Explore mutual fund services with OneCapital. Discover mutual fund investment options and diversified investment solutions aligned with your financial goals.',
    keywords: [
      'Mutual Fund investment in India',
      'best platform for mutual fund investment',
      'mutual fund investment guide',
      'mutual fund investment advisor',
      'mutual fund advisor',
      'best mutual fund advisor',
      'best mutual fund advisor in India',
    ],
    opening:
      'Small steps. Big goals. A mutual fund pools money from many investors, and a professional manager invests it for you. You can start small through a monthly SIP or invest a lump sum.',
    audience: 'First-time investors and long-term goal planners.',
    features: [
      'Funds for growth, stability, tax saving and short-term parking',
      'Choices matched to your goal, time and comfort with risk',
      'Easy tracking and regular portfolio reviews',
      'Step-up SIP to grow your investment as your income grows',
    ],
    difference:
      'A mutual fund lets you start small and stay with a plan. Choices follow your goal, time horizon and comfort with risk, with regular reviews as those change.',
    journeyId: 'portfolio-management',
    group: 'portfolios',
    eligibility: 'Market-linked returns. Not guaranteed.',
    note: `Returns are market-linked and not guaranteed. Mutual fund investments are subject to market risk. Read all scheme-related documents carefully. ${brand} distributes Regular plans as an AMFI-registered Mutual Fund Distributor (ARN-${COMPANY.amfiArn}). Direct plans have a lower expense ratio and are available from the AMC; we do not earn commission on Direct plans.`,
  },
  {
    id: 'pms-aif',
    path: '/solutions/pms-aif',
    navLabel: 'PMS/AIF',
    title: 'PMS and AIF',
    seoTitle: `PMS & AIF Investment Advisory | ${brand}`,
    seoDescription:
      'Understand PMS and Alternative Investment Funds with One Capital. Explore ownership, minimum investments, risks, liquidity and suitability.',
    keywords: [
      'portfolio management services',
      'PMS India',
      'alternative investment funds',
      'AIF India',
      'PMS India',
      brand,
    ],
    opening:
      'Bigger wealth deserves a sharper plan. PMS is a portfolio managed for you, with shares held in your own account. An AIF is a pooled fund that uses specialised strategies beyond regular mutual funds.',
    audience: 'High net worth investors with a longer time horizon.',
    features: [
      'PMS starts from ₹50 lakh',
      'AIF generally starts from ₹1 crore',
      'We help you compare managers, strategies, fees and risk',
      'Ongoing review of how your money is doing',
    ],
    difference:
      'PMS and AIF are separate products. We compare managers, strategies, fees and risk, then review how the money is doing. Eligibility for one does not qualify an investor for the other.',
    journeyId: 'portfolio-management',
    group: 'portfolios',
    eligibility: 'PMS from ₹50 lakh. AIF generally from ₹1 crore.',
    note: 'Risk is higher, and some AIFs lock in your money for years.',
  },
  {
    id: 'pms',
    path: '/solutions/pms',
    navLabel: 'PMS',
    unlisted: true,
    title: 'Portfolio Management Services',
    seoTitle: `Portfolio Management Services | ${brand}`,
    seoDescription: `A professionally managed, more personalised portfolio for investors with larger capital. ${brand} builds it from research and a market outlook, not from popular stocks.`,
    keywords: [
      'portfolio management services',
      'PMS India',
      'custom equity portfolio',
      'PMS India',
      brand,
    ],
    opening:
      'PMS provides investors with a professionally managed and more personalised investment portfolio.',
    audience:
      'Primarily investors with larger investible capital who want a customised portfolio and active management.',
    features: [
      'Customized portfolios',
      'Research-driven stock selection',
      'Active portfolio management',
      'Portfolio monitoring',
      'Risk management',
      'Regular performance and portfolio reviews',
    ],
    difference:
      'Our portfolios are built around our research and market outlook rather than simply following popular stocks or recent performers.',
    journeyId: 'portfolio-management',
    group: 'portfolios',
    eligibility: 'Generally ₹50 lakh',
    note: `PMS is offered only where you meet the product eligibility, including the SEBI minimum that generally applies (₹50 lakh). ${brand} is an APMI registrant (APRN ${COMPANY.apmiRegistrationNo}). Past performance is not a guide to future returns.`,
  },
  {
    id: 'aif',
    path: '/solutions/aif',
    navLabel: 'AIF',
    unlisted: true,
    title: 'Alternative Investment Funds',
    seoTitle: `Alternative Investment Funds | ${brand}`,
    seoDescription: `Access to professionally managed strategies beyond traditional mutual funds, for eligible investors with higher capital and a longer horizon.`,
    keywords: [
      'alternative investment funds',
      'AIF India',
      'AIF eligibility',
      'alternatives beyond mutual funds',
      brand,
    ],
    opening:
      'AIF solutions provide access to professionally managed investment strategies beyond traditional mutual funds.',
    audience:
      'Primarily sophisticated and eligible investors with higher investible capital and a longer investment horizon.',
    features: [
      'Access to alternative investment strategies',
      'Research-driven investment selection',
      'Professional portfolio management',
      'Diversification beyond traditional investment products',
      'Opportunities based on specific investment themes and strategies',
    ],
    difference:
      'We focus on understanding the investment opportunity, underlying assets, risks and potential future drivers before considering an investment.',
    journeyId: 'portfolio-management',
    group: 'portfolios',
    eligibility: 'Generally ₹1 crore',
    note: 'AIFs are offered only where you meet the product eligibility, including the SEBI minimum that generally applies (₹1 crore for most AIFs). They are a satellite in the plan, not a replacement for the core portfolio. Past performance is not a guide to future returns.',
  },
  {
    id: 'equity',
    path: '/solutions/equity',
    navLabel: 'Direct Equity',
    title: 'Direct Equity',
    headline: 'Direct Equity',
    seoTitle: 'Equity Advisor - Equity Consultants | One Capital',
    seoDescription:
      'Discover equity advisory for expert market insights, strategic investment planning, and personalised portfolio guidance.',
    keywords: [
      'equity advisor',
      'best equity advisor in India',
      'equity advisor in India',
      'best equity advisor in India',
    ],
    opening:
      'Own the businesses you believe in. Buy shares of listed companies through your demat account. When the business grows, your wealth can grow with it.',
    audience: 'Investors who want direct control and can handle price swings.',
    features: [
      'Demat and trading account support',
      'Company study using business numbers and price charts',
      'Help in spreading money across sectors',
      'Portfolio check-up to spot weak holdings',
    ],
    difference:
      'Direct equity is ownership of listed businesses, held in your own demat account. We help you study the company, spread holdings across sectors, and review weak positions.',
    journeyId: 'portfolio-management',
    group: 'listed-markets',
    eligibility: 'Direct control. Price swings.',
    note: 'Share prices can fall sharply, and you can lose money.',
  },
  {
    id: 'equity-baskets',
    path: '/solutions/equity-baskets',
    navLabel: 'Equity Baskets',
    title: 'Equity Baskets',
    headline: 'Baskets',
    seoTitle: 'Equity Baskets and Stock Advisory Services | One Capital',
    seoDescription:
      'Equity baskets and stock advisory with strategic investment insights, portfolio guidance, and research-backed recommendations.',
    keywords: [
      'equity baskets services in india',
      'equity baskets in India',
      'equity baskets in india',
      'equity baskets advisor',
    ],
    opening:
      'Explore curated groups of listed stocks with research-led guidance aligned to your goals and risk profiles.',
    audience:
      'For investors comfortable with stock market volatility who want to consider a group of equities as part of a diversified portfolio.',
    features: [
      'Theme-based stock selection',
      'Research-led stock review',
      'Risk and suitability checks',
      'Concentration awareness',
      'Periodic basket assessments',
    ],
    difference:
      'A thoughtful basket begins with a clear purpose. Explore collections of listed companies through research, measured risk assessment and guidance that respects your financial goals.',
    journeyId: 'portfolio-management',
    group: 'listed-markets',
    parentId: 'equity',
    eligibility: 'Risk review first',
    note: 'Equity baskets carry market and stock-specific risks, including potential loss of capital.',
  },
  {
    id: 'options-baskets',
    path: '/solutions/options-baskets',
    navLabel: 'Options Baskets',
    title: 'Options Baskets',
    headline: 'Options Baskets',
    seoTitle: 'Options Baskets Services | One Capital',
    seoDescription:
      'Options baskets with research-backed strategies and portfolio solutions aligned with your financial goals and risk appetite.',
    keywords: [
      'options baskets services in india',
      'options baskets in India',
      'options baskets in india',
      'options baskets advisor',
    ],
    opening:
      'Planned trades, not guesswork. An options basket is a set of option positions placed together as one strategy. Each position has a role, such as earning, protecting or limiting loss.',
    audience: 'Experienced traders who understand derivatives.',
    features: [
      'Strategies for rising, falling or sideways markets',
      'Entry, exit and risk levels explained in advance',
      'Position size suited to your capital',
      'Simple explanation before you act',
    ],
    difference:
      'An options basket is one planned strategy, with each position given a job. Entry, exit and risk levels are explained before you act, and size is matched to capital.',
    journeyId: 'portfolio-management',
    group: 'listed-markets',
    eligibility: 'Experienced derivatives traders',
    note: 'Options are high risk. Most individual traders in futures and options lose money. Buyers may lose the full premium; certain sellers face losses beyond margin posted.',
  },
  {
    id: 'passive-income-strategy',
    path: '/solutions/passive-income-strategy',
    navLabel: 'Passive Income',
    title: 'Passive Income Strategy',
    headline: 'Passive Income',
    seoTitle: 'Passive Income Services | One Capital',
    seoDescription:
      'Explore passive income strategies and wealth-building approaches aligned with your financial goals.',
    keywords: [
      'passive income',
      'passive income ideas',
      'passive income ideas in india',
      'how to earn passive income',
      'how to create passive income in India',
      'passive income services',
    ],
    opening:
      'Let your money send you a pay cheque. We help you build a plan that aims to give regular cash flow, for retirement, school fees or monthly expenses.',
    audience: 'Retirees, families and anyone wanting a second income.',
    features: [
      'Systematic Withdrawal Plan (SWP) from mutual funds',
      'Bonds and other fixed-income options',
      'Payout frequency planned around your needs',
      'Balance between income today and growth for tomorrow',
    ],
    difference:
      'A passive income plan is built around the cash you need, and when you need it. SWP, bonds and other fixed-income options are set beside a balance between income today and growth for later.',
    journeyId: 'wealth-management',
    group: 'listed-markets',
    eligibility: 'Retirement, school fees, monthly expenses',
    note: 'Income is not assured in market-linked products, and capital can reduce. Past payouts do not predict future income.',
    diagram: {
      kind: 'stack',
      steps: [
        { kicker: 'NEED', title: 'Plan cash flow for the expense' },
        { kicker: 'SOURCE', title: 'Use SWP, bonds or fixed income' },
        { kicker: 'BALANCE', title: 'Keep income and later growth in view' },
      ],
    },
  },
  {
    id: 'nifty-50-hedging',
    path: '/solutions/nifty-50-hedging',
    navLabel: 'NIFTY Directional Strategy',
    title: 'NIFTY Directional Strategy',
    headline: 'NIFTY Directional Strategy',
    seoTitle: `NIFTY Directional Strategy | ${brand}`,
    seoDescription:
      'Understand the NIFTY Directional Strategy with One Capital. A rules-based view on the NIFTY 50, with trend study, a planned exit, and clear derivatives risk.',
    keywords: [
      'NIFTY directional strategy',
      'NIFTY 50 futures and options',
      'NIFTY directional trading',
      'index strategy',
      brand,
    ],
    opening:
      'Follow the trend, respect the risk. This strategy takes a view on where the NIFTY 50 index is heading, up or down, and acts on it using clear rules.',
    audience: 'Active traders comfortable with index derivatives.',
    features: [
      'Trend study using Point and Figure charts',
      'Signals based on price action, not market noise',
      'Exit level decided before entry',
      'Discipline over emotion in every trade',
    ],
    difference:
      'The NIFTY Directional Strategy takes a view on the NIFTY 50 and follows rules. The exit is decided before entry, and the trade stays with the rule when the view is tested.',
    journeyId: 'portfolio-management',
    group: 'listed-markets',
    eligibility: 'Index derivatives. Clear rules.',
    note: 'Market views can go wrong, and losses can be large. Derivatives are high risk. Options may expire worthless; futures can trigger margin calls and losses beyond initial funds.',
    diagram: {
      kind: 'flow',
      steps: [
        { kicker: 'STUDY', title: 'Read the NIFTY 50 trend' },
        { kicker: 'RULE', title: 'Set the exit before entry' },
        { kicker: 'ACT', title: 'Follow price, not noise' },
      ],
    },
  },
  {
    id: 'investment-advisory',
    path: '/solutions/investment-advisory',
    navLabel: 'Investment Advisory',
    title: 'Investment Advisory',
    headline: 'Investment Advisory',
    seoTitle: 'Investment Advisor | One Capital',
    seoDescription:
      'Investment advisory for expert financial guidance, personalised investment strategies, wealth creation, and portfolio management.',
    keywords: [
      'investment advisor',
      'best investment advisor in india',
      'investment advisor bangalore',
      'investment advisor in India',
    ],
    opening:
      'One conversation. A clearer money map. Not sure where to start? We study your income, goals, existing investments and comfort with risk, then help you decide the next step.',
    audience: 'Anyone who wants guidance instead of scattered tips.',
    features: [
      'Goal planning for home, education and retirement',
      'Review of your current portfolio',
      'Right mix of equity, debt and other assets',
      'Insurance and emergency fund check',
    ],
    difference:
      'Investment advisory starts with your income, goals, existing investments and comfort with risk. The next step is decided from that map, then reviewed as life changes.',
    journeyId: 'capital-strategy',
    group: 'advice',
    eligibility: 'Goals, risk and a regular review',
    note: 'Good plans need regular review as life changes.',
  },
];

export function getProductById(id: string): ProductOffer | undefined {
  return PRODUCT_OFFERS.find((product) => product.id === id);
}

export function getProductByPath(path: string): ProductOffer | undefined {
  return PRODUCT_OFFERS.find((product) => product.path === path);
}

export function getProductsForJourney(journeyId: ProductJourneyId): ProductOffer[] {
  return PRODUCT_OFFERS.filter((product) => product.journeyId === journeyId);
}

export function getProductsInGroup(groupId: ProductGroupId): ProductOffer[] {
  return PRODUCT_OFFERS.filter(
    (product) => product.group === groupId && !product.parentId && !product.unlisted,
  );
}

export function getTopLevelProducts(): ProductOffer[] {
  return PRODUCT_OFFERS.filter((product) => !product.parentId && !product.unlisted);
}

export function getProductChildren(id: string): ProductChild[] {
  if (id === 'investment-advisory') {
    return SOLUTION_PILLARS.map((pillar) => ({
      name: pillar.title,
      path: getPillarPageHref(pillar.id),
    }));
  }
  // Word: Options Basket → Inside children Index Options / Stock Options (no dedicated routes yet).
  if (id === 'options-baskets') {
    return [{ name: 'Index Options' }, { name: 'Stock Options' }];
  }
  return PRODUCT_OFFERS.filter((product) => product.parentId === id && !product.unlisted).map((product) => ({
    name: product.navLabel,
    path: product.path,
  }));
}

export type ProductTreeNode = {
  product: ProductOffer;
  children: ProductChild[];
};

export function getOfferTree(): ProductTreeNode[] {
  return getTopLevelProducts().map((product) => ({
    product,
    children: getProductChildren(product.id),
  }));
}

export function getRelatedProducts(id: string, count = 3): ProductOffer[] {
  const current = PRODUCT_OFFERS.find((product) => product.id === id);
  if (!current) return [];
  const anchorId = current.parentId ?? current.id;
  const tops = getTopLevelProducts();
  const index = tops.findIndex((product) => product.id === anchorId);
  if (index < 0) return [];
  const related: ProductOffer[] = [];
  for (let step = 1; related.length < count && step < tops.length; step += 1) {
    related.push(tops[(index + step) % tops.length]);
  }
  return related;
}
