import { COMPANY } from '@/src/data/company';
import {
  EQUITY_FUND_TYPE_GROUPS,
  equityFundTypePath,
  type EquityFundTypeDefinition,
  type EquityFundTypeGroup,
} from '@/src/data/equity-fund-types';

export {
  EQUITY_FUND_TYPE_GROUPS,
  equityFundTypePath,
  type EquityFundTypeDefinition,
  type EquityFundTypeGroup,
};

export const TOP_PERFORMING_DISCLAIMER = `Live NAV and return metrics via mfnav.in (AMFI-sourced NAVs; CAGR figures attributed to mfnav.in). Past performance does not guarantee future returns. Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. ${COMPANY.brandName} distributes Regular plans as an AMFI-registered Mutual Fund Distributor (ARN-${COMPANY.amfiArn}). Direct plans usually have a lower expense ratio and are available from the AMC; we do not earn commission on Direct plans.`;
