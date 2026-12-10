import { COMPANY } from '@/src/data/company';

export type EquityFundTypeGroupId =
  | 'market-cap'
  | 'diversification'
  | 'index'
  | 'sector'
  | 'thematic'
  | 'others';

/** How to pull live schemes from mfnav.in for this category page. */
export type MfnavQuery = {
  /** One or more SEBI category slugs from mfnav. */
  categorySlugs: string[];
  /** Scheme name must include at least one of these (case-insensitive). */
  nameIncludesAny?: string[];
  /** Drop schemes whose name includes any of these. */
  nameExcludesAny?: string[];
  /** Drop ETF / ETF-FOF noise from index buckets when useful. */
  excludeEtfs?: boolean;
  /** Optional free-text search fallback (used for retirement). */
  searchQuery?: string;
};

export type EquityFundTypeDefinition = {
  slug: string;
  name: string;
  shortName: string;
  groupId: EquityFundTypeGroupId;
  description: string;
  mandate: string;
  advantages: string[];
  whoShouldInvest: string[];
  howItWorks: string[];
  faqs: { q: string; a: string }[];
  mfnav: MfnavQuery;
  horizonYears: string;
  riskNote: string;
};

export type EquityFundTypeGroup = {
  id: EquityFundTypeGroupId;
  label: string;
  types: EquityFundTypeDefinition[];
};

const EQUITY_TAXATION = [
  'Equity-oriented funds are taxed as equity for capital gains when the scheme meets the equity threshold under tax rules.',
  'Short-term capital gains (holding period under 12 months) are generally taxed at the prevailing STCG rate on equity.',
  'Long-term capital gains (holding period over 12 months) are generally taxed at the prevailing LTCG rate, with the annual exemption limit that applies in that financial year.',
  'Tax rules can change. Confirm the current position with a qualified tax adviser before you act.',
];

function baseFaqs(categoryLabel: string): { q: string; a: string }[] {
  return [
    {
      q: `How long should I stay invested in ${categoryLabel}?`,
      a: 'Equity categories usually need a multi-year horizon so short-term volatility has room to settle. Treat five years as a practical minimum unless your adviser says otherwise for your goal.',
    },
    {
      q: `Are ${categoryLabel} high risk?`,
      a: 'They invest in equities, so NAVs can fall in the short term. Risk differs by category — large caps are typically steadier than small caps or single-sector funds — but no equity fund is risk-free.',
    },
    {
      q: `Does past return guarantee future performance for ${categoryLabel}?`,
      a: 'No. Tables on this page show live NAV and historical return metrics for education. Past performance does not guarantee future returns.',
    },
    {
      q: `How can ${COMPANY.brandName} help with ${categoryLabel}?`,
      a: `${COMPANY.brandName} is an AMFI-registered mutual fund distributor (ARN-${COMPANY.amfiArn}). We discuss goals, risk capacity, costs and Regular-plan options before any scheme is considered.`,
    },
  ];
}

export const EQUITY_FUND_TYPE_GROUPS: EquityFundTypeGroup[] = [
  {
    id: 'market-cap',
    label: 'By Market Capitalization',
    types: [
      {
        slug: 'large-cap',
        name: 'Large Cap Funds',
        shortName: 'Large Cap',
        groupId: 'market-cap',
        description: 'Invests primarily in the top 100 companies by market capitalization.',
        mandate:
          'As per SEBI categorization, large-cap funds invest at least 80% of assets in equity and equity-related instruments of large-cap companies (ranked 1st–100th by market capitalization).',
        advantages: [
          'Exposure to established, widely followed Indian companies',
          'Typically lower volatility than mid- and small-cap categories',
          'Useful as a long-horizon core equity allocation',
        ],
        whoShouldInvest: [
          'Investors who want equity participation with relatively steadier behaviour',
          'Investors building a core portfolio sleeve for goals five or more years away',
          'Investors who prefer household-name businesses over niche themes',
        ],
        howItWorks: [
          'The fund stays largely inside the large-cap universe defined by SEBI’s market-cap ranking framework.',
          'The fund manager selects stocks and weights within that mandate, except where the scheme is an index fund.',
          'NAV moves with the prices of those holdings and with cash flows into or out of the scheme.',
        ],
        faqs: baseFaqs('Large Cap Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-large-cap-fund'],
          nameExcludesAny: ['us ', 'usa', 'overseas', 'international', 'nasdaq', 's&p', 'japan', 'europe'],
        },
        horizonYears: '5+ years',
        riskNote: 'Equity market risk applies; drawdowns can still be sharp in stress periods.',
      },
      {
        slug: 'mid-cap',
        name: 'Mid Cap Funds',
        shortName: 'Mid Cap',
        groupId: 'market-cap',
        description: 'Invests primarily in companies ranked 101st to 250th by market capitalization.',
        mandate:
          'Mid-cap funds invest at least 65% of assets in mid-cap stocks (companies ranked 101st–250th by market capitalization).',
        advantages: [
          'Access to growing businesses between large and small caps',
          'Potential for higher long-term growth than large caps, with higher volatility',
          'Diversifies a large-cap-heavy equity book',
        ],
        whoShouldInvest: [
          'Investors with a higher risk tolerance and a longer horizon',
          'Investors who already hold a large-cap core and want growth satellite exposure',
          'Investors who can stay invested through deeper drawdowns',
        ],
        howItWorks: [
          'Most of the portfolio must remain in the mid-cap universe.',
          'Liquidity and business risk can be higher than in large caps, so price swings are often larger.',
          'Suitability depends on horizon and capacity for loss, not recent category returns alone.',
        ],
        faqs: baseFaqs('Mid Cap Funds'),
        mfnav: { categorySlugs: ['equity-scheme-mid-cap-fund'] },
        horizonYears: '7+ years',
        riskNote: 'Higher volatility and liquidity risk than large-cap funds.',
      },
      {
        slug: 'small-cap',
        name: 'Small Cap Funds',
        shortName: 'Small Cap',
        groupId: 'market-cap',
        description: 'Invests primarily in companies ranked 251st and beyond by market capitalization.',
        mandate:
          'Small-cap funds invest at least 65% of assets in small-cap stocks (companies ranked 251st onwards by market capitalization).',
        advantages: [
          'Exposure to earlier-stage listed businesses',
          'Potential for higher long-term compounding — with sharper drawdowns',
          'Can complement a large/mid-cap core as a satellite',
        ],
        whoShouldInvest: [
          'Investors with high risk capacity and a long investment horizon',
          'Investors who can tolerate multi-year underperformance cycles',
          'Investors who already have a stable core before adding small-cap risk',
        ],
        howItWorks: [
          'The scheme must keep a majority of assets in the small-cap universe.',
          'Liquidity can thin out in stress, which can amplify NAV moves.',
          'Position sizing and review cadence matter more than chasing the hottest recent fund.',
        ],
        faqs: baseFaqs('Small Cap Funds'),
        mfnav: { categorySlugs: ['equity-scheme-small-cap-fund'] },
        horizonYears: '7–10+ years',
        riskNote: 'Among the most volatile mainstream equity categories.',
      },
      {
        slug: 'large-mid-cap',
        name: 'Large & Mid Cap Funds',
        shortName: 'Large & Mid Cap',
        groupId: 'market-cap',
        description: 'Invests across the top 250 companies by market capitalization.',
        mandate:
          'Large & mid-cap funds invest at least 35% of assets in large-cap stocks and at least 35% in mid-cap stocks.',
        advantages: [
          'Blends relative stability of large caps with mid-cap growth potential',
          'Single-scheme access to the top 250 market-cap universe',
          'Often used when an investor wants breadth without separate mid-cap sizing',
        ],
        whoShouldInvest: [
          'Investors seeking a balanced active equity sleeve across large and mid caps',
          'Investors who prefer one diversified mandate over multiple market-cap funds',
          'Investors with a medium-to-long equity horizon',
        ],
        howItWorks: [
          'SEBI floors force meaningful exposure to both large and mid caps.',
          'Managers still choose stocks and relative weights inside those floors.',
          'Risk sits between pure large-cap and pure mid-cap categories.',
        ],
        faqs: baseFaqs('Large & Mid Cap Funds'),
        mfnav: { categorySlugs: ['equity-scheme-large-mid-cap-fund'] },
        horizonYears: '5–7+ years',
        riskNote: 'More volatile than pure large-cap funds; less concentrated than pure mid-cap funds.',
      },
    ],
  },
  {
    id: 'diversification',
    label: 'By Diversification',
    types: [
      {
        slug: 'multi-cap',
        name: 'Multi Cap Funds',
        shortName: 'Multi Cap',
        groupId: 'diversification',
        description: 'Invests across large, mid, and small-cap stocks with category-defined floors.',
        mandate:
          'Multi-cap funds invest at least 75% in equities, with at least 25% each in large-cap, mid-cap and small-cap stocks.',
        advantages: [
          'Forced diversification across market-cap buckets',
          'One scheme for broad market participation',
          'Useful when you want structural small/mid exposure without a separate fund',
        ],
        whoShouldInvest: [
          'Investors who want all three market-cap sleeves inside one mandate',
          'Investors comfortable with small-cap volatility as a permanent part of the mix',
          'Investors with a long equity horizon',
        ],
        howItWorks: [
          'Category rules keep minimum exposure in each market-cap bucket.',
          'Managers rebalance as market-cap rankings and relative valuations change.',
          'Overall risk is a blend — not the same as a pure large-cap fund.',
        ],
        faqs: baseFaqs('Multi Cap Funds'),
        mfnav: { categorySlugs: ['equity-scheme-multi-cap-fund'] },
        horizonYears: '5–7+ years',
        riskNote: 'Includes mandatory small-cap exposure, so drawdowns can be meaningful.',
      },
      {
        slug: 'flexi-cap',
        name: 'Flexi Cap Funds',
        shortName: 'Flexi Cap',
        groupId: 'diversification',
        description: 'Invests across market caps with flexible allocation within the scheme mandate.',
        mandate:
          'Flexi-cap funds invest at least 65% of assets in equity and equity-related instruments across market capitalizations, with flexible allocation.',
        advantages: [
          'Manager can shift across large, mid and small caps within rules',
          'Often used as an all-weather active equity core',
          'Avoids rigid 25% floors of multi-cap while staying diversified',
        ],
        whoShouldInvest: [
          'Investors who want a single active equity core with flexible market-cap allocation',
          'Investors who prefer trusting the manager’s allocation calls inside SEBI rules',
          'Investors with a long-term wealth-creation goal',
        ],
        howItWorks: [
          'Unlike multi-cap, there is no fixed 25% floor in each market-cap bucket.',
          'Allocation can tilt toward large caps in stress or mid/small caps when the manager sees opportunity.',
          'Review the scheme’s actual market-cap mix — not only its category label.',
        ],
        faqs: baseFaqs('Flexi Cap Funds'),
        mfnav: { categorySlugs: ['equity-scheme-flexi-cap-fund'] },
        horizonYears: '5+ years',
        riskNote: 'Risk profile moves with the fund’s live market-cap mix.',
      },
      {
        slug: 'focused',
        name: 'Focused Funds',
        shortName: 'Focused',
        groupId: 'diversification',
        description: 'Holds a concentrated portfolio of stocks within regulatory limits.',
        mandate:
          'Focused funds invest in a maximum of 30 stocks, with at least 65% of assets in equity and equity-related instruments.',
        advantages: [
          'High-conviction portfolio construction',
          'Can outperform a diversified peer when key holdings work',
          'Transparent concentration — you know the book is intentionally narrow',
        ],
        whoShouldInvest: [
          'Investors who accept higher stock-specific risk for conviction-led investing',
          'Investors who already have diversified core holdings',
          'Investors comfortable with sharper relative performance swings',
        ],
        howItWorks: [
          'The portfolio is capped at 30 stocks, so each holding can matter more.',
          'Concentration can help or hurt more than a broad flexi/multi-cap fund.',
          'Suitability depends on whether concentration risk fits the rest of your portfolio.',
        ],
        faqs: baseFaqs('Focused Funds'),
        mfnav: { categorySlugs: ['equity-scheme-focused-fund'] },
        horizonYears: '5–7+ years',
        riskNote: 'Higher idiosyncratic risk because of the 30-stock cap.',
      },
      {
        slug: 'value-contra',
        name: 'Value & Contra Funds',
        shortName: 'Value & Contra',
        groupId: 'diversification',
        description: 'Seeks undervalued or out-of-favour stocks with long-term upside potential.',
        mandate:
          'Value funds follow a value strategy; contra funds follow a contrarian strategy. Both invest at least 65% in equity and equity-related instruments.',
        advantages: [
          'Process tilted toward cheaper or out-of-favour businesses',
          'Can diversify a growth-heavy equity book',
          'Historically cyclical — patience is part of the strategy',
        ],
        whoShouldInvest: [
          'Investors who can wait through long periods of style underperformance',
          'Investors seeking diversification away from pure growth/momentum styles',
          'Investors with a long equity horizon',
        ],
        howItWorks: [
          'Value strategies look for stocks the manager believes are priced below intrinsic worth.',
          'Contra strategies deliberately lean into unpopular sectors or stocks.',
          'This page lists live schemes from both SEBI value and contra categories.',
        ],
        faqs: baseFaqs('Value & Contra Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-value-fund', 'equity-scheme-contra-fund'],
        },
        horizonYears: '5–7+ years',
        riskNote: 'Style cycles can leave these funds lagging growth categories for years.',
      },
      {
        slug: 'international',
        name: 'International Equity Funds',
        shortName: 'International',
        groupId: 'diversification',
        description: 'Invests in overseas equities to diversify beyond Indian markets.',
        mandate:
          'International equity exposure is typically offered via overseas equity funds or fund-of-funds that invest in foreign markets, subject to scheme documents and regulatory limits.',
        advantages: [
          'Geographic diversification beyond India',
          'Access to sectors or companies less available domestically',
          'Currency movement becomes an additional return driver — up or down',
        ],
        whoShouldInvest: [
          'Investors who want a satellite overseas sleeve after India core allocation',
          'Investors who understand currency and country risk',
          'Investors with a long horizon and diversified domestic holdings',
        ],
        howItWorks: [
          'Schemes may hold overseas stocks directly or via feeder / FoF structures.',
          'Returns reflect foreign equity markets and INR currency moves.',
          'Costs, tracking, and taxation can differ from domestic equity funds — read the scheme document.',
        ],
        faqs: baseFaqs('International Equity Funds'),
        mfnav: {
          categorySlugs: [
            'equity-scheme-thematic-fund',
            'other-scheme-fofs-overseas-domestic',
          ],
          nameIncludesAny: [
            'international',
            'overseas',
            'world',
            'global',
            'nasdaq',
            's&p',
            'us ',
            'usa',
            'japan',
            'europe',
            'china',
          ],
          nameExcludesAny: ['arbitrage', 'gilt', 'silver', 'gold'],
        },
        horizonYears: '5+ years',
        riskNote: 'Adds market, country and currency risk on top of equity risk.',
      },
      {
        slug: 'equity-fof',
        name: 'Equity Fund of Funds',
        shortName: 'Equity FoF',
        groupId: 'diversification',
        description: 'Invests in a mix of equity mutual funds for layered diversification.',
        mandate:
          'Equity fund-of-funds invest primarily in units of other equity-oriented mutual fund schemes, as defined in the scheme information document.',
        advantages: [
          'Diversification across multiple underlying equity funds',
          'Useful when you want delegated multi-fund allocation',
          'Can simplify access to a strategy basket',
        ],
        whoShouldInvest: [
          'Investors comfortable with fund-of-fund layering and costs',
          'Investors who want a packaged multi-scheme equity approach',
          'Investors who will compare FoF expenses against buying underlying funds directly',
        ],
        howItWorks: [
          'Your money is allocated to other mutual fund schemes rather than mostly direct stocks.',
          'Performance depends on the underlying funds and the FoF’s allocation process.',
          'Watch total expense — you may pay at more than one layer.',
        ],
        faqs: baseFaqs('Equity Fund of Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-fofs-overseas-domestic'],
          nameIncludesAny: ['equity', 'nifty', 'sensex', 'flexi', 'multi', 'large', 'mid', 'small'],
          nameExcludesAny: ['gold', 'silver', 'debt', 'gilt', 'liquid', 'arbitrage', 'income'],
        },
        horizonYears: '5+ years',
        riskNote: 'Equity market risk plus possible double-layer costs.',
      },
    ],
  },
  {
    id: 'index',
    label: 'Index',
    types: [
      {
        slug: 'large-cap-index',
        name: 'Large Cap Index Funds',
        shortName: 'Large Cap Index',
        groupId: 'index',
        description: 'Passively tracks an index of India’s top companies by market capitalization.',
        mandate:
          'Large-cap index funds aim to replicate indices such as Nifty 50, Sensex or Nifty 100, subject to tracking error and scheme design.',
        advantages: [
          'Low-cost, rules-based exposure to large companies',
          'Transparent holdings tied to a published index',
          'Often used as a long-term core equity building block',
        ],
        whoShouldInvest: [
          'Investors who prefer passive over active stock selection for the large-cap sleeve',
          'Investors focused on cost and simplicity',
          'Investors building SIP-led long-term equity allocation',
        ],
        howItWorks: [
          'The fund buys the index constituents in roughly index weights.',
          'Returns should track the index closely, minus expenses and tracking difference.',
          'No active attempt to beat the benchmark beyond replication quality.',
        ],
        faqs: baseFaqs('Large Cap Index Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-index-funds-etfs'],
          nameIncludesAny: ['nifty 50', 'nifty50', 'sensex', 'nifty 100', 'nifty100'],
          nameExcludesAny: ['midcap', 'mid cap', 'smallcap', 'small cap', 'next 50'],
          excludeEtfs: true,
        },
        horizonYears: '5+ years',
        riskNote: 'Market risk remains; the fund will fall when the index falls.',
      },
      {
        slug: 'mid-cap-index',
        name: 'Mid Cap Index Funds',
        shortName: 'Mid Cap Index',
        groupId: 'index',
        description: 'Passively tracks a mid-cap market index.',
        mandate:
          'Mid-cap index funds aim to replicate mid-cap indices such as Nifty Midcap 150, subject to scheme documents.',
        advantages: [
          'Passive mid-cap exposure without active stock picking',
          'Rules-based diversification across the mid-cap index',
          'Typically lower cost than active mid-cap funds',
        ],
        whoShouldInvest: [
          'Investors who want mid-cap beta rather than active mid-cap selection',
          'Investors already comfortable with mid-cap volatility',
          'Investors using index funds for satellite growth exposure',
        ],
        howItWorks: [
          'The portfolio mirrors the chosen mid-cap index methodology.',
          'Volatility follows the mid-cap segment, not large-cap indices.',
          'Compare tracking difference and expenses across similar index funds.',
        ],
        faqs: baseFaqs('Mid Cap Index Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-index-funds-etfs'],
          nameIncludesAny: ['midcap', 'mid cap'],
          nameExcludesAny: ['large mid', 'largemid', 'small'],
          excludeEtfs: true,
        },
        horizonYears: '7+ years',
        riskNote: 'Mid-cap index risk is still high versus large-cap indices.',
      },
      {
        slug: 'small-cap-index',
        name: 'Small Cap Index Funds',
        shortName: 'Small Cap Index',
        groupId: 'index',
        description: 'Passively tracks a small-cap market index.',
        mandate:
          'Small-cap index funds aim to replicate small-cap indices such as Nifty Smallcap 50/250, subject to scheme documents.',
        advantages: [
          'Broad small-cap market exposure without stock picking',
          'Transparent, rules-based construction',
          'Useful satellite for investors who accept high volatility',
        ],
        whoShouldInvest: [
          'Investors with high risk tolerance seeking small-cap beta',
          'Investors who prefer index purity over active small-cap funds',
          'Investors with a long horizon and an already stable core',
        ],
        howItWorks: [
          'Holdings follow the small-cap index rules and rebalances.',
          'Liquidity and volatility characteristics of small caps still apply.',
          'Position size should reflect the risk of the segment.',
        ],
        faqs: baseFaqs('Small Cap Index Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-index-funds-etfs'],
          nameIncludesAny: ['smallcap', 'small cap'],
          excludeEtfs: true,
        },
        horizonYears: '7–10+ years',
        riskNote: 'High volatility and liquidity stress can appear in market sell-offs.',
      },
      {
        slug: 'multi-cap-index',
        name: 'Multi Cap Index Funds',
        shortName: 'Multi Cap Index',
        groupId: 'index',
        description: 'Passively tracks exposure across large, mid, and small-cap stocks.',
        mandate:
          'Multi-cap / multifactor index funds track indices spanning multiple market-cap segments (for example Nifty500 multicap-style indices), as per each scheme’s benchmark.',
        advantages: [
          'Passive breadth across market-cap segments',
          'One index vehicle for diversified market exposure',
          'Rules-based alternative to active multi-cap funds',
        ],
        whoShouldInvest: [
          'Investors who want broad-market passive equity',
          'Investors comparing active multi-cap fees versus index costs',
          'Investors building a diversified SIP core',
        ],
        howItWorks: [
          'The fund tracks an index that spans more than one market-cap sleeve.',
          'Exact mix depends on the stated benchmark — always check the SID.',
          'Returns will mirror that index, not an active manager’s calls.',
        ],
        faqs: baseFaqs('Multi Cap Index Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-index-funds-etfs'],
          nameIncludesAny: ['multicap', 'multi cap', 'nifty500', 'nifty 500'],
          excludeEtfs: true,
        },
        horizonYears: '5–7+ years',
        riskNote: 'Includes mid/small-cap index risk depending on the benchmark.',
      },
      {
        slug: 'large-mid-cap-index',
        name: 'Large & Mid Cap Index Funds',
        shortName: 'Large & Mid Cap Index',
        groupId: 'index',
        description: 'Passively tracks large and mid-cap market indices.',
        mandate:
          'These funds track large-and-mid indices such as Nifty LargeMidcap 250, subject to each scheme’s documents.',
        advantages: [
          'Passive blend of large and mid-cap index exposure',
          'Transparent alternative to active large & mid-cap funds',
          'Useful when you want both sleeves without active selection',
        ],
        whoShouldInvest: [
          'Investors seeking passive large+mid exposure in one fund',
          'Investors who want lower costs than active large & mid-cap peers',
          'Investors with a medium-to-long equity horizon',
        ],
        howItWorks: [
          'Replication follows the large-and-mid index methodology.',
          'Risk sits between pure large-cap and pure mid-cap index funds.',
          'Compare tracking difference across similar benchmarks.',
        ],
        faqs: baseFaqs('Large & Mid Cap Index Funds'),
        mfnav: {
          categorySlugs: ['other-scheme-index-funds-etfs'],
          nameIncludesAny: ['largemid', 'large mid', 'large & mid', 'largemidcap', 'large midcap'],
          excludeEtfs: true,
        },
        horizonYears: '5–7+ years',
        riskNote: 'More volatile than large-cap-only index funds.',
      },
      {
        slug: 'international-index',
        name: 'International Index Funds',
        shortName: 'International Index',
        groupId: 'index',
        description: 'Passively tracks overseas or global equity indices.',
        mandate:
          'International index funds / passive FoFs aim to track overseas benchmarks such as Nasdaq 100 or S&P 500, subject to scheme structure and regulations.',
        advantages: [
          'Passive access to global benchmarks',
          'Geographic diversification with transparent index rules',
          'Often lower cost than active international strategies',
        ],
        whoShouldInvest: [
          'Investors adding a passive overseas satellite',
          'Investors who accept currency and country risk',
          'Investors who prefer index tracking over active global stock picking',
        ],
        howItWorks: [
          'The fund or FoF replicates (or closely follows) a stated overseas index.',
          'INR returns include both index moves and currency translation.',
          'Structure may be a domestic index fund or an overseas equity FoF — check the SID.',
        ],
        faqs: baseFaqs('International Index Funds'),
        mfnav: {
          categorySlugs: [
            'other-scheme-index-funds-etfs',
            'other-scheme-fofs-overseas-domestic',
          ],
          nameIncludesAny: ['nasdaq', 's&p', 'sp 500', 's&p 500', 'world', 'global', 'us ', 'hang seng'],
          nameExcludesAny: ['gold', 'silver', 'debt', 'gilt'],
          excludeEtfs: true,
        },
        horizonYears: '5+ years',
        riskNote: 'Overseas market risk plus currency risk.',
      },
    ],
  },
  {
    id: 'sector',
    label: 'Sector',
    types: [
      {
        slug: 'sectoral-banking',
        name: 'Sectoral — Banking Funds',
        shortName: 'Sectoral — Banking',
        groupId: 'sector',
        description: 'Concentrates on banking and financial services stocks.',
        mandate:
          'Sectoral banking / financial services funds invest at least 80% of assets in the banking and financial services sector, as per scheme documents.',
        advantages: [
          'Focused exposure to banks and financial companies',
          'Direct way to express a view on credit/growth cycles',
          'Can complement a diversified equity core as a satellite',
        ],
        whoShouldInvest: [
          'Investors who already have a diversified core portfolio',
          'Investors with a clear, time-bound sector view',
          'Investors who can tolerate sector concentration risk',
        ],
        howItWorks: [
          'Most assets stay inside banking and related financial stocks.',
          'Performance is tightly linked to credit cycles, rates and regulation.',
          'Concentration risk is much higher than a flexi/multi-cap fund.',
        ],
        faqs: baseFaqs('Banking Sector Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund'],
          nameIncludesAny: ['bank', 'financial services', 'bfsi', 'financial'],
        },
        horizonYears: '5+ years',
        riskNote: 'High concentration risk — one sector can underperform for long stretches.',
      },
      {
        slug: 'sectoral-technology',
        name: 'Sectoral — Technology Funds',
        shortName: 'Sectoral — Technology',
        groupId: 'sector',
        description: 'Concentrates on technology and IT services stocks.',
        mandate:
          'Technology sector funds invest at least 80% of assets in technology / IT related equities, as defined in the scheme information document.',
        advantages: [
          'Focused exposure to IT and technology businesses',
          'Useful satellite for a technology cycle view',
          'Complements a diversified core rather than replacing it',
        ],
        whoShouldInvest: [
          'Investors with diversified core holdings seeking a tech satellite',
          'Investors who understand earnings and currency sensitivity in IT',
          'Investors with a long horizon and high risk tolerance',
        ],
        howItWorks: [
          'Portfolio concentration in technology names drives both upside and drawdowns.',
          'Global tech cycles and INR moves can matter as much as domestic flows.',
          'Keep position size modest relative to the total portfolio.',
        ],
        faqs: baseFaqs('Technology Sector Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund'],
          nameIncludesAny: ['technolog', 'digital', 'information technology', ' it '],
        },
        horizonYears: '5+ years',
        riskNote: 'Sector concentration can amplify losses when tech sells off.',
      },
      {
        slug: 'sectoral-infrastructure',
        name: 'Sectoral — Infrastructure Funds',
        shortName: 'Sectoral — Infrastructure',
        groupId: 'sector',
        description: 'Concentrates on infrastructure-linked companies.',
        mandate:
          'Infrastructure sector funds invest at least 80% of assets in infrastructure and related companies, as per scheme documents.',
        advantages: [
          'Focused exposure to infra, engineering and related businesses',
          'Way to express a view on capex and policy cycles',
          'Satellite sleeve around a diversified equity core',
        ],
        whoShouldInvest: [
          'Investors with a diversified core who want an infra satellite',
          'Investors comfortable with cyclical sector performance',
          'Investors with a multi-year horizon',
        ],
        howItWorks: [
          'Holdings cluster in infrastructure and allied industries.',
          'Policy, project awards and commodity costs can drive returns.',
          'Not a substitute for a diversified equity fund.',
        ],
        faqs: baseFaqs('Infrastructure Sector Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund'],
          nameIncludesAny: ['infra'],
        },
        horizonYears: '5–7+ years',
        riskNote: 'Cyclical and policy-sensitive; concentration risk is high.',
      },
      {
        slug: 'sectoral-pharma',
        name: 'Sectoral — Pharma Funds',
        shortName: 'Sectoral — Pharma',
        groupId: 'sector',
        description: 'Concentrates on pharmaceutical and healthcare stocks.',
        mandate:
          'Pharma / healthcare sector funds invest at least 80% of assets in pharmaceutical and healthcare companies, as per scheme documents.',
        advantages: [
          'Focused exposure to pharma and healthcare businesses',
          'Structural demand themes with sector-specific risks',
          'Satellite allocation for investors with a sector view',
        ],
        whoShouldInvest: [
          'Investors who already hold diversified equity funds',
          'Investors who understand regulatory and pricing risks in pharma',
          'Investors with a long horizon',
        ],
        howItWorks: [
          'Most assets stay in pharma, healthcare and related stocks.',
          'Drug approvals, pricing policy and US generics cycles can dominate returns.',
          'Keep sizing disciplined because of concentration.',
        ],
        faqs: baseFaqs('Pharma Sector Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund'],
          nameIncludesAny: ['pharma', 'health'],
        },
        horizonYears: '5+ years',
        riskNote: 'Regulatory and pricing shocks can hit the whole sector together.',
      },
      {
        slug: 'sectoral-auto-transport',
        name: 'Sectoral — Auto & Transportation Funds',
        shortName: 'Sectoral — Auto & Transportation',
        groupId: 'sector',
        description: 'Concentrates on auto, EV, and transportation companies.',
        mandate:
          'Auto and transportation sector funds invest at least 80% of assets in automobile, EV and logistics/transportation companies, as per scheme documents.',
        advantages: [
          'Focused exposure to auto, EV and logistics themes',
          'Expresses a view on mobility and freight cycles',
          'Works as a satellite, not a core holding',
        ],
        whoShouldInvest: [
          'Investors with diversified cores seeking a mobility satellite',
          'Investors comfortable with cyclical demand and commodity costs',
          'Investors with multi-year patience',
        ],
        howItWorks: [
          'Portfolios concentrate in auto OEMs, ancillaries, EV and logistics names.',
          'Fuel prices, rates and consumer demand can move the sector together.',
          'Concentration risk is the defining feature versus diversified equity funds.',
        ],
        faqs: baseFaqs('Auto & Transportation Sector Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund'],
          nameIncludesAny: ['auto', 'transport', 'logistic', 'mobility'],
        },
        horizonYears: '5+ years',
        riskNote: 'Cyclical sector risk with high concentration.',
      },
    ],
  },
  {
    id: 'thematic',
    label: 'Thematic',
    types: [
      {
        slug: 'dividend-yield',
        name: 'Dividend Yield Funds',
        shortName: 'Dividend Yield',
        groupId: 'thematic',
        description: 'Invests in companies with a history of dividend distribution.',
        mandate:
          'Dividend yield funds invest at least 65% of assets in equity and equity-related instruments of dividend-yielding companies.',
        advantages: [
          'Tilt toward companies with dividend-paying histories',
          'Can feel different from pure growth equity styles',
          'Useful diversifier inside a broader equity allocation',
        ],
        whoShouldInvest: [
          'Investors seeking an equity style tilted to dividend-paying companies',
          'Investors who understand dividends are not guaranteed',
          'Investors with a multi-year horizon',
        ],
        howItWorks: [
          'Managers select stocks based on dividend yield characteristics within SEBI rules.',
          'Total return still depends mainly on price moves plus any distributions.',
          'Dividend policies can change — yield is not a promise.',
        ],
        faqs: baseFaqs('Dividend Yield Funds'),
        mfnav: { categorySlugs: ['equity-scheme-dividend-yield-fund'] },
        horizonYears: '5+ years',
        riskNote: 'Still an equity fund — capital can fall even if yields look attractive.',
      },
      {
        slug: 'consumption',
        name: 'Consumption Theme Funds',
        shortName: 'Consumption',
        groupId: 'thematic',
        description: 'Invests in companies tied to domestic consumption themes.',
        mandate:
          'Consumption thematic funds invest primarily in companies benefiting from domestic consumption trends, typically with at least 80% in the theme as per SID.',
        advantages: [
          'Exposure to consumer demand and related businesses',
          'Theme-linked diversification away from pure market-cap funds',
          'Satellite for investors with a consumption cycle view',
        ],
        whoShouldInvest: [
          'Investors with a diversified core seeking a consumption satellite',
          'Investors who understand theme concentration risk',
          'Investors with a long horizon',
        ],
        howItWorks: [
          'Holdings cluster in consumer-facing and related companies.',
          'Rural/urban demand, inflation and discretionary spending drive outcomes.',
          'Theme funds can lag broad markets for long stretches.',
        ],
        faqs: baseFaqs('Consumption Theme Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-thematic-fund'],
          nameIncludesAny: ['consum'],
        },
        horizonYears: '5+ years',
        riskNote: 'Theme concentration can underperform broad equity indices for years.',
      },
      {
        slug: 'energy',
        name: 'Energy Theme Funds',
        shortName: 'Energy',
        groupId: 'thematic',
        description: 'Invests in energy and related sector companies.',
        mandate:
          'Energy thematic / sector funds concentrate in energy, power and related companies as defined in scheme documents.',
        advantages: [
          'Focused exposure to energy and power businesses',
          'Expresses a view on energy transition or commodity cycles',
          'Satellite allocation around a diversified core',
        ],
        whoShouldInvest: [
          'Investors with diversified holdings seeking an energy satellite',
          'Investors comfortable with commodity and policy cycles',
          'Investors with multi-year patience',
        ],
        howItWorks: [
          'Portfolios concentrate in energy, power and allied names.',
          'Oil, gas, renewables policy and power demand can dominate returns.',
          'Not a replacement for diversified equity funds.',
        ],
        faqs: baseFaqs('Energy Theme Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund', 'equity-scheme-thematic-fund'],
          nameIncludesAny: ['energy', 'power'],
        },
        horizonYears: '5+ years',
        riskNote: 'Commodity and policy shocks can move the whole theme together.',
      },
      {
        slug: 'psu',
        name: 'PSU Theme Funds',
        shortName: 'PSU',
        groupId: 'thematic',
        description: 'Invests in public sector undertaking stocks.',
        mandate:
          'PSU thematic funds invest primarily in public sector enterprises, typically with a high minimum theme allocation as per the SID.',
        advantages: [
          'Focused exposure to listed PSUs',
          'Way to express a view on public-sector reforms or cycles',
          'Satellite sleeve for diversified investors',
        ],
        whoShouldInvest: [
          'Investors with a diversified core seeking PSU satellite exposure',
          'Investors who accept policy and concentration risk',
          'Investors with a multi-year horizon',
        ],
        howItWorks: [
          'Most assets stay in PSU equities defined by the scheme.',
          'Government policy, divestment news and commodity cycles can drive returns.',
          'Category returns can swing hard — sizing matters.',
        ],
        faqs: baseFaqs('PSU Theme Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund', 'equity-scheme-thematic-fund'],
          nameIncludesAny: ['psu'],
        },
        horizonYears: '5+ years',
        riskNote: 'High concentration and policy sensitivity.',
      },
      {
        slug: 'manufacturing',
        name: 'Manufacturing Theme Funds',
        shortName: 'Manufacturing',
        groupId: 'thematic',
        description: 'Invests in India’s manufacturing-linked companies.',
        mandate:
          'Manufacturing thematic funds invest primarily in manufacturing and related companies as defined in scheme documents.',
        advantages: [
          'Exposure to India’s manufacturing and industrial themes',
          'Satellite for investors with a capex / Make-in-India view',
          'Complements a market-cap diversified core',
        ],
        whoShouldInvest: [
          'Investors with diversified cores seeking manufacturing exposure',
          'Investors comfortable with cyclical industrial earnings',
          'Investors with a long horizon',
        ],
        howItWorks: [
          'Holdings focus on manufacturing and allied businesses.',
          'Capex cycles, commodity costs and policy incentives influence outcomes.',
          'Theme risk remains even when the long-term story is intact.',
        ],
        faqs: baseFaqs('Manufacturing Theme Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-sectoral-fund', 'equity-scheme-thematic-fund'],
          nameIncludesAny: ['manufactur'],
        },
        horizonYears: '5–7+ years',
        riskNote: 'Cyclical theme concentration risk.',
      },
      {
        slug: 'esg',
        name: 'ESG Theme Funds',
        shortName: 'ESG',
        groupId: 'thematic',
        description: 'Invests with environmental, social, and governance screens.',
        mandate:
          'ESG thematic funds apply environmental, social and governance criteria within their equity universe, as detailed in each scheme’s SID.',
        advantages: [
          'Equity investing with explicit ESG screens or integration',
          'Aligns portfolio construction with sustainability preferences',
          'Still market-linked — ESG is not a return guarantee',
        ],
        whoShouldInvest: [
          'Investors who want ESG criteria inside their equity sleeve',
          'Investors who understand ESG definitions differ across fund houses',
          'Investors with a long equity horizon',
        ],
        howItWorks: [
          'Managers apply ESG integration, exclusions or scoring within equity selection.',
          'Methodologies differ — compare SID language, not just the ESG label.',
          'Market risk remains the primary driver of returns.',
        ],
        faqs: baseFaqs('ESG Theme Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-thematic-fund'],
          nameIncludesAny: ['esg'],
        },
        horizonYears: '5+ years',
        riskNote: 'ESG screens do not remove equity market risk.',
      },
      {
        slug: 'quant',
        name: 'Quant Funds',
        shortName: 'Quant',
        groupId: 'thematic',
        description: 'Uses rules-based or algorithmic approaches to select stocks.',
        mandate:
          'Quant funds use model-driven or rules-based processes to select and weight stocks within their stated equity universe.',
        advantages: [
          'Rules-based process with less discretionary stock picking',
          'Can diversify away from traditional active styles',
          'Transparent process language in many scheme documents',
        ],
        whoShouldInvest: [
          'Investors curious about model-driven equity strategies',
          'Investors who can evaluate process risk, not only past returns',
          'Investors with a diversified core already in place',
        ],
        howItWorks: [
          'Models score or rank stocks on factors defined by the fund house.',
          'Rebalances follow the model calendar rather than pure discretion.',
          'Model risk and factor crowding are real — past factor returns can fade.',
        ],
        faqs: baseFaqs('Quant Funds'),
        mfnav: {
          categorySlugs: ['equity-scheme-thematic-fund', 'equity-scheme-sectoral-fund'],
          nameIncludesAny: ['quant'],
        },
        horizonYears: '5+ years',
        riskNote: 'Model and factor risks can cause long relative underperformance.',
      },
    ],
  },
  {
    id: 'others',
    label: 'Others',
    types: [
      {
        slug: 'elss',
        name: 'ELSS Tax Saver Funds',
        shortName: 'ELSS',
        groupId: 'others',
        description: 'Equity-linked savings schemes with a lock-in, used for Section 80C tax planning.',
        mandate:
          'ELSS funds invest at least 80% of assets in equity and equity-related instruments and carry a statutory 3-year lock-in. Tax benefit under Section 80C is subject to prevailing tax law.',
        advantages: [
          'Equity participation with a statutory lock-in',
          'Eligible for Section 80C deduction within the overall limit, subject to law',
          'Forces a minimum holding period that can help ride short-term noise',
        ],
        whoShouldInvest: [
          'Investors using Section 80C who also want equity exposure',
          'Investors comfortable locking money for three years',
          'Investors who understand ELSS is still market-linked',
        ],
        howItWorks: [
          'Each SIP installment typically has its own 3-year lock-in.',
          'Portfolio remains equity-oriented under SEBI ELSS rules.',
          'Tax benefit and equity risk must both fit your plan — do not buy only for the deduction.',
        ],
        faqs: baseFaqs('ELSS Funds'),
        mfnav: { categorySlugs: ['equity-scheme-elss-tax-saver-fund'] },
        horizonYears: '3+ years (lock-in) / 5+ years preferred',
        riskNote: 'Lock-in does not protect NAV from falling.',
      },
      {
        slug: 'retirement-solutions',
        name: 'Retirement Solution Funds',
        shortName: 'Retirement Solutions',
        groupId: 'others',
        description: 'Long-horizon schemes aimed at retirement goals.',
        mandate:
          'Retirement / life-cycle funds are designed around long-horizon retirement goals. Asset mix and glide paths vary by scheme — always read the SID.',
        advantages: [
          'Goal-labelled structure for retirement planning conversations',
          'Often combines equity and other assets depending on the scheme',
          'Useful starting point for long-horizon goal funding discussions',
        ],
        whoShouldInvest: [
          'Investors saving specifically for retirement with a long runway',
          'Investors who want a labelled retirement product and will still check asset mix',
          'Investors who will review the glide path as they age',
        ],
        howItWorks: [
          'Some schemes use life-cycle / target-date style allocation; others stay equity-heavy.',
          'Lock-ins, tax treatment and asset mix differ — do not assume all “retirement” funds are identical.',
          'Map the scheme to your actual retirement date and risk capacity.',
        ],
        faqs: baseFaqs('Retirement Solution Funds'),
        mfnav: {
          categorySlugs: ['life-cycle-funds-life-cycle-fund'],
          searchQuery: 'retirement',
          nameIncludesAny: ['retire', 'pension'],
        },
        horizonYears: 'Until retirement +',
        riskNote: 'Label does not guarantee capital protection or retirement income.',
      },
    ],
  },
];

export const ALL_EQUITY_FUND_TYPES: EquityFundTypeDefinition[] =
  EQUITY_FUND_TYPE_GROUPS.flatMap((group) => group.types);

export function getEquityFundTypeBySlug(slug: string): EquityFundTypeDefinition | undefined {
  return ALL_EQUITY_FUND_TYPES.find((type) => type.slug === slug);
}

export function equityFundTypePath(slug: string): string {
  return `/solutions/mutual-funds/equity/${slug}`;
}

export const EQUITY_CATEGORY_DISCLAIMER = `Live NAV and scheme data via mfnav.in (AMFI-sourced). Return metrics shown with attribution to mfnav.in calculated figures where used. Past performance does not guarantee future returns. Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. ${COMPANY.brandName} distributes Regular plans as an AMFI-registered Mutual Fund Distributor (ARN-${COMPANY.amfiArn}). Direct plans usually have a lower expense ratio and are available from the AMC; we do not earn commission on Direct plans.`;

export const EQUITY_TAXATION_POINTS = EQUITY_TAXATION;
