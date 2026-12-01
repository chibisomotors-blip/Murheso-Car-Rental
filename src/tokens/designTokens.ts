export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  role: string;
  contrastOnWhite?: string;
  contrastOnNavy?: string;
}

export const DESIGN_COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Murheso Deep Navy',
    token: '--color-murheso-navy',
    hex: '#0B1F3A',
    role: 'Primary brand authority, dark headers, sidebar shell, primary anchors',
    contrastOnWhite: '16.1:1 (AAA)',
  },
  {
    name: 'Elevated Fleet Navy',
    token: '--color-murheso-navy-elevated',
    hex: '#122D52',
    role: 'Interactive dark hover surfaces and secondary dark bands',
    contrastOnWhite: '13.2:1 (AAA)',
  },
  {
    name: 'Warm Savannah Ochre',
    token: '--color-murheso-accent',
    hex: '#B45309',
    role: 'Restrained 10% accent for primary CTAs, active indicators, key highlights',
    contrastOnWhite: '5.02:1 (AA)',
  },
  {
    name: 'Warm Gold Highlight',
    token: '--color-murheso-accent-bright',
    hex: '#E29D3E',
    role: 'High-legibility warm accent specifically calibrated for #0B1F3A dark surfaces',
    contrastOnNavy: '7.14:1 (AAA)',
  },
  {
    name: 'Canvas Off-White',
    token: '--color-canvas',
    hex: '#F8FAFC',
    role: '60% neutral page canvas across public and operations views',
  },
  {
    name: 'Pure Card Surface',
    token: '--color-surface',
    hex: '#FFFFFF',
    role: 'Elevated content cards, tables, and form containers with 1px hairline borders',
  },
  {
    name: 'Slate Ink Primary',
    token: '--color-ink-primary',
    hex: '#0F172A',
    role: 'Headings and high-emphasis body copy',
    contrastOnWhite: '17.4:1 (AAA)',
  },
  {
    name: 'Slate Ink Muted',
    token: '--color-ink-muted',
    hex: '#475569',
    role: 'Secondary descriptions, table captions, unboxed metadata',
    contrastOnWhite: '7.5:1 (AAA)',
  },
];

export const TYPOGRAPHY_SCALE = [
  {
    level: 'Hero Display',
    family: 'Plus Jakarta Sans',
    size: 'clamp(2.25rem, 4vw, 3.5rem)',
    weight: '700',
    lineHeight: '1.1',
    tracking: '-0.025em',
    usage: 'Public hero proposition and landing focal statements',
  },
  {
    level: 'Section Heading',
    family: 'Plus Jakarta Sans',
    size: '1.875rem (30px)',
    weight: '700',
    lineHeight: '1.2',
    tracking: '-0.02em',
    usage: 'Major page sections and operational workspace headers',
  },
  {
    level: 'Card / Module Title',
    family: 'Plus Jakarta Sans',
    size: '1.125rem (18px)',
    weight: '600',
    lineHeight: '1.35',
    tracking: '-0.01em',
    usage: 'Vehicle cards, dashboard panels, modal titles',
  },
  {
    level: 'Body Standard',
    family: 'DM Sans',
    size: '0.9375rem (15px)',
    weight: '400',
    lineHeight: '1.6',
    tracking: '0',
    usage: 'Service descriptions, portal copy, and guidance text',
  },
  {
    level: 'Data & Currency',
    family: 'IBM Plex Mono',
    size: '0.8125rem (13px)',
    weight: '500',
    lineHeight: '1.4',
    tracking: '0',
    usage: 'MWK rates, fleet registrations, dates, and KPI figures (tabular-nums)',
  },
];

export const SPACING_SCALE = [
  { token: 'space-1', px: '4px', rem: '0.25rem', usage: 'Tight inline icon-label gaps' },
  { token: 'space-2', px: '8px', rem: '0.5rem', usage: 'Compact table cell gaps and segmented tabs' },
  { token: 'space-4', px: '16px', rem: '1rem', usage: 'Minimum card padding and form field spacing' },
  { token: 'space-6', px: '24px', rem: '1.5rem', usage: 'Standard card interior padding and grid gutters' },
  { token: 'space-8', px: '32px', rem: '2rem', usage: 'Panel separation and top bar zone spacing' },
  { token: 'space-16', px: '64px', rem: '4rem', usage: 'Public website vertical section rhythm' },
];
