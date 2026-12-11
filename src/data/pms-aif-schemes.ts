import { COMPANY } from '@/src/data/company';

/** Scheme rows from client Word brief — do not invent additional returns. */
export type AlternativeSchemeRow = {
  id: string;
  name: string;
  manager: string;
  category: string;
  return1Y: number | null;
  return2Y: number | null;
  return3Y: number | null;
  return5Y: number | null;
};

export const TOP_AIF_SCHEMES: AlternativeSchemeRow[] = [
  {
    id: 'abakkus-emerging-opportunities',
    name: 'Emerging Opportunities Fund',
    manager: 'Abakkus Asset Manager Pvt. Ltd.',
    category: 'AIF',
    return1Y: 10.35,
    return2Y: null,
    return3Y: 12.72,
    return5Y: 14.16,
  },
  {
    id: 'nuvama-enhanced-dynamic-growth',
    name: 'Enhanced Dynamic Growth Equity',
    manager: 'Nuvama Asset Management Ltd.',
    category: 'AIF',
    return1Y: -2.42,
    return2Y: null,
    return3Y: 13.05,
    return5Y: 13.86,
  },
  {
    id: 'alchemy-leaders-of-tomorrow',
    name: 'Leaders of Tomorrow',
    manager: 'Alchemy Capital Management',
    category: 'AIF',
    return1Y: 18.12,
    return2Y: null,
    return3Y: 17.26,
    return5Y: 14.93,
  },
];

export const TOP_PMS_SCHEMES: AlternativeSchemeRow[] = [
  {
    id: 'stallion-core-fund',
    name: 'Core Fund',
    manager: 'Stallion Asset Management Pvt. Ltd.',
    category: 'PMS',
    return1Y: 18.39,
    return2Y: null,
    return3Y: 33.41,
    return5Y: 23.79,
  },
  {
    id: 'carnelian-shift-strategy',
    name: 'Shift Strategy',
    manager: 'Carnelian Asset Management Pvt. Ltd.',
    category: 'PMS',
    return1Y: 9.4,
    return2Y: null,
    return3Y: 17.9,
    return5Y: 19.3,
  },
  {
    id: 'axis-kaizen-portfolio',
    name: 'Axis Kaizen Portfolio',
    manager: 'Axis Asset Management Company Pvt. Ltd.',
    category: 'PMS',
    return1Y: 33.92,
    return2Y: 7.28,
    return3Y: 23.73,
    return5Y: null,
  },
];

export const PMS_AIF_SCHEME_DISCLAIMER = `Returns are based on the figures provided. Past performance does not guarantee future returns. PMS and AIF investments are subject to market risks and may involve limited liquidity. ${COMPANY.brandName} is an APMI registrant (${COMPANY.apmiRegistrationNo}). Suitability depends on your goals, risk capacity and product terms.`;
