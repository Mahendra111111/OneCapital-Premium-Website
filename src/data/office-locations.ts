import { latLngToMapPercent } from '@/src/lib/india-map-geo';
import { COMPANY } from '@/src/data/company';

export type OfficeLocation = {
  id: string;
  city: string;
  region: string;
  lat: number;
  lng: number;
  /** Marker position on the dot map (% of container). */
  mapX: number;
  mapY: number;
  order: number;
  quote: string;
  headline: string;
};

type OfficeSeed = Omit<OfficeLocation, 'mapX' | 'mapY'> & {
  mapX?: number;
  mapY?: number;
};

function withMapPosition(office: OfficeSeed): OfficeLocation {
  const geo = latLngToMapPercent(office.lat, office.lng);
  return {
    ...office,
    mapX: office.mapX ?? geo.mapX,
    mapY: office.mapY ?? geo.mapY,
  };
}

/** OneCapital regional offices across Maharashtra. */
const OFFICE_SEEDS: OfficeSeed[] = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    region: 'Maharashtra',
    lat: 19.076,
    lng: 72.8777,
    mapX: 18,
    mapY: 60,
    order: 2,
    quote: 'Financial Capital Desk • Institutional & HNI Advisory',
    headline: 'Mumbai Desk',
  },
  {
    id: 'pune',
    city: COMPANY.hqCity,
    region: COMPANY.hqRegion,
    lat: 18.5515,
    lng: 73.947,
    mapX: 24.5,
    mapY: 62.5,
    order: 1,
    quote: 'World Trade Centre, Tower 1, Kharadi • Wealth Advisory & PMS',
    headline: 'Pune Office',
  },
  {
    id: 'kolhapur',
    city: 'Kolhapur',
    region: 'Maharashtra',
    lat: 16.6913,
    lng: 74.2449,
    mapX: 26.5,
    mapY: 70,
    order: 3,
    quote: 'Regional Office • Family Wealth & Capital Advisory',
    headline: 'Kolhapur Office',
  },
  {
    id: 'nashik',
    city: 'Nashik',
    region: 'Maharashtra',
    lat: 19.9975,
    lng: 73.7898,
    mapX: 26,
    mapY: 55,
    order: 4,
    quote: 'Regional Office • Strategic Portfolio Management',
    headline: 'Nashik Office',
  },
  {
    id: 'nagpur',
    city: 'Nagpur',
    region: 'Maharashtra',
    lat: 21.1458,
    lng: 79.0882,
    order: 5,
    quote: 'Regional Office • Vidarbha Wealth Advisory',
    headline: 'Nagpur Office',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] =
  OFFICE_SEEDS.map(withMapPosition);

export type PresenceStat = {
  id: string;
  value: string;
  label: string;
};

export const PRESENCE_STATS: PresenceStat[] = [
  {
    id: 'offices',
    value: String(OFFICE_LOCATIONS.length),
    label: 'Offices across Maharashtra',
  },
  {
    id: 'founded',
    value: String(COMPANY.foundedYear),
    label: 'Year we started',
  },
  {
    id: 'focus',
    value: String(COMPANY.focusAreas.length),
    label: 'Focus areas: advice, portfolios, wealth plans',
  },
  {
    id: 'services',
    value: `${COMPANY.serviceLines.length}+`,
    label: 'Ways we help you invest and plan',
  },
];
