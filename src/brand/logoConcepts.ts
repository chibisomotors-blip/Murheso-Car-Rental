import type { BrandConceptId } from '../types/domain';

export interface BrandConceptSpec {
  id: BrandConceptId;
  label: string;
  name: string;
  tagline: string;
  positioning: string;
  rationale: string;
  bestFor: string;
  paletteNotes: string;
  typographyNotes: string;
}

export const BRAND_CONCEPTS: BrandConceptSpec[] = [
  {
    id: 'premium-mobility',
    label: 'Concept A',
    name: 'Premium Mobility',
    tagline: 'Sophisticated · Executive · Architectural',
    positioning: 'Proposed Executive Refresh (Not Yet Official)',
    rationale:
      'Constructs an elevated architectural M-monogram from two precision pillars and a sweeping central horizon arch. The warm ochre keystone nods to Malawi highland dawn light while avoiding literal car silhouettes.',
    bestFor: 'Diplomatic missions, executive airport transfers, and luxury 4x4 hospitality.',
    paletteNotes: 'Deep Navy (#0B1F3A) primary with Savannah Ochre (#B45309 / #E29D3E) focal apex.',
    typographyNotes: 'Plus Jakarta Sans SemiBold with generous +0.16em uppercase tracking.',
  },
  {
    id: 'modern-motion',
    label: 'Concept B',
    name: 'Modern Motion',
    tagline: 'Geometric · Kinetic · Digital-First',
    positioning: 'Proposed Digital Mobility Refresh (Not Yet Official)',
    rationale:
      'Forms a forward-leaning M from twin parallel road lanes and an angled directional apex. Built specifically to scale crisply inside booking interfaces, mobile dispatch tools, and vehicle liveries.',
    bestFor: 'Online self-drive booking, multi-modal city mobility, and courier/motorcycle dispatch.',
    paletteNotes: 'Deep Navy (#0B1F3A) paired with high-visibility Amber Gold (#D97706) velocity vector.',
    typographyNotes: 'Plus Jakarta Sans Bold with tight geometric alignment and crisp terminal cuts.',
  },
  {
    id: 'corporate-fleet',
    label: 'Concept C',
    name: 'Corporate Fleet',
    tagline: 'Structured · Institutional · Dependable',
    positioning: 'Proposed Institutional Refresh (Not Yet Official)',
    rationale:
      'Anchors a geometric M-emblem inside a chamfered hexagonal frame divided by twin highway channels. Communicates compliance, fleet readiness, and long-term reliability for enterprise contracts.',
    bestFor: 'NGO framework agreements, commercial truck logistics, and government tenders.',
    paletteNotes: 'Deep Navy (#0B1F3A) structural crest with restrained Ochre (#B45309) corner accent.',
    typographyNotes: 'Plus Jakarta Sans ExtraBold / Bold with authoritative industrial spacing.',
  },
];

export type LogoTheme = 'light' | 'dark' | 'mono-dark' | 'mono-light';
export type LogoLayout = 'horizontal' | 'stacked' | 'icon';

function getPaletteForTheme(theme: LogoTheme) {
  switch (theme) {
    case 'light':
      return { primary: '#0B1F3A', accent: '#B45309', text: '#0B1F3A', subtext: '#475569' };
    case 'dark':
      return { primary: '#FFFFFF', accent: '#E29D3E', text: '#FFFFFF', subtext: '#CBD5E1' };
    case 'mono-dark':
      return { primary: '#0F172A', accent: '#0F172A', text: '#0F172A', subtext: '#334155' };
    case 'mono-light':
      return { primary: '#FFFFFF', accent: '#FFFFFF', text: '#FFFFFF', subtext: '#E2E8F0' };
  }
}

export function getSymbolPathsSvg(concept: BrandConceptId, theme: LogoTheme): string {
  const { primary, accent } = getPaletteForTheme(theme);

  if (concept === 'premium-mobility') {
    return `
      <path d="M8 38V14.5C8 11.46 10.46 9 13.5 9C15.42 9 17.2 10 18.2 11.64L24 21.1L29.8 11.64C30.8 10 32.58 9 34.5 9C37.54 9 40 11.46 40 14.5V38H34.2V18.8L25.9 32.1C25.02 33.5 22.98 33.5 22.1 32.1L13.8 18.8V38H8Z" fill="${primary}" />
      <path d="M24 9L28.5 16.4H19.5L24 9Z" fill="${accent}" />
      <rect x="8" y="40.5" width="32" height="2.5" rx="1.25" fill="${accent}" />
    `;
  }

  if (concept === 'modern-motion') {
    return `
      <path d="M6 39L14.5 11H21.2L25.8 25.4L30.8 11H37.5L43 39H36.6L33.2 21.6L28.1 35.5H23.1L18.2 21.6L12.6 39H6Z" fill="${primary}" />
      <path d="M18 9H41L38.6 13.5H15.6L18 9Z" fill="${accent}" />
      <path d="M9.5 41.5H33.5L31.8 44H7.8L9.5 41.5Z" fill="${accent}" />
    `;
  }

  // corporate-fleet
  return `
    <path d="M10 6H38L44 12V36L38 42H10L4 36V12L10 6Z" fill="none" stroke="${primary}" stroke-width="3.2" />
    <path d="M12.5 34.5V14.5H18.2L24 24.4L29.8 14.5H35.5V34.5H30.2V22.8L25.4 30.8H22.6L17.8 22.8V34.5H12.5Z" fill="${primary}" />
    <rect x="20.5" y="9.5" width="7" height="3.2" rx="1" fill="${accent}" />
  `;
}

export function buildStandaloneSvgString(
  concept: BrandConceptId,
  layout: LogoLayout,
  theme: LogoTheme
): string {
  const { text, subtext } = getPaletteForTheme(theme);
  const symbol = getSymbolPathsSvg(concept, theme);

  if (layout === 'icon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="128" height="128" fill="none">${symbol}</svg>`;
  }

  if (layout === 'stacked') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 116" width="220" height="116" fill="none">
      <g transform="translate(86, 8)">${symbol}</g>
      <text x="110" y="82" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4.5" fill="${text}">MURHESO</text>
      <text x="110" y="100" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="9.5" font-weight="600" letter-spacing="2.8" fill="${subtext}">CAR RENTAL &amp; FLEET</text>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 54" width="250" height="54" fill="none">
    <g transform="translate(2, 3)">${symbol}</g>
    <text x="62" y="28" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="21" font-weight="700" letter-spacing="3.8" fill="${text}">MURHESO</text>
    <text x="63" y="42" font-family="DM Sans, Arial, sans-serif" font-size="9" font-weight="600" letter-spacing="2.4" fill="${subtext}">CAR RENTAL · MALAWI</text>
  </svg>`;
}

export function buildFaviconDataUri(concept: BrandConceptId): string {
  const symbol = getSymbolPathsSvg(concept, 'dark');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0B1F3A"/><g transform="translate(4,4) scale(0.83)">${symbol}</g></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
