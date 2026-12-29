/**
 * Verified public company facts for OneCapital.
 * Sources: office plaque (GST / CIN / registered address), LinkedIn
 * (onecapital-investment), 1capital.in brand voice, and compliance-confirmed
 * AMFI / APMI registration credentials.
 * Do not invent phone, street address, team names, or retention/performance
 * claims without an approved fact pack.
 */
export const COMPANY = {
  brandName: 'One Capital',
  /** Full legal form (CIN PTC = Private Limited). */
  legalName: 'One Capital Investment Private Limited',
  /** As printed on the registered-office plaque. */
  legalNameShort: 'One Capital Investment Pvt. Ltd.',
  domain: '1capital.in',
  foundedYear: 2025,
  hqCity: 'Pune',
  hqRegion: 'Maharashtra',
  hqCountry: 'India',
  hqPostalCode: '411014',
  /** Client-provided display HQ address. */
  hqStreet: 'World Trade Centre, Tower 1, West Kharadi',
  /** Registered-office plaque line (kept for compliance reference). */
  hqRegisteredStreet: 'Retail Shop No. 3, Tower A, WTC, Kharadi',
  /** E.164-friendly display phone (India). */
  phone: '+91 84848 95622',
  /** E.164 for tel: links. */
  phoneHref: 'tel:+918484895622',
  /** Regional offices (Pune HQ + Mumbai, Kolhapur, Nashik, Nagpur). */
  officeCount: 5,
  officeCitiesPhrase: 'Pune, Mumbai, Nashik, Kolhapur, and Nagpur',
  email: 'support@onecapital.in',
  /** Live-site footer positioning — aspirational brand voice, not a performance claim. */
  tagline: "Wealth isn't built by chance. It's built by strategy.",
  /** LinkedIn company about — shortened for UI. */
  shortAbout:
    'A wealth advisory firm helping high-net-worth investors, founders, and families protect and compound capital through bespoke PMS, AIFs, and strategic mutual fund advisory.',
  /** Live-site hero support line — product focus without invented returns. */
  heroSupport:
    'Research first. Strategy next. Investment last.',
  focusAreas: [
    'Investment advisory',
    'Portfolio management',
    'Long-term wealth planning',
  ] as const,
  serviceLines: [
    'Mutual funds',
    'Wealth planning',
    'Alternative assets',
    'Tax strategy',
    'Portfolio management',
  ] as const,
  websiteUrl: 'https://1capital.in/',
  linkedinUrl: 'https://www.linkedin.com/company/onecapital-investment/',
  instagramUrl: 'https://www.instagram.com/onecapitalpms/',

  /** GSTIN (Maharashtra) — from registered-office plaque. */
  gstin: '27AAECO6770E1ZB',
  /** Corporate Identification Number — from registered-office plaque. */
  cin: 'U64990PN2025PTC240251',

  /** AMFI Registered Mutual Fund Distributor */
  amfiArn: '330868',
  amfiValidity: '09/06/2028',

  /** APMI registration */
  apmiRegistrationNo: 'APRN07406',
  apmiValidity: '17/09/2028',
} as const;

export const COMPANY_LOCATION_LINES = [
  COMPANY.hqStreet,
  `${COMPANY.hqCity} ${COMPANY.hqPostalCode}`,
  `${COMPANY.hqRegion}, ${COMPANY.hqCountry}`,
] as const;
