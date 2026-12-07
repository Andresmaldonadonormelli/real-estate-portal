/**
 * Color V2 primitives + semantic resolution — reference data for UI Lab Current catalogs.
 * Production values live in app/design-tokens.css; resolveSemantic mirrors those mappings.
 */

export type Mode = 'light' | 'dark';

export type Primitive = {
  path: string;
  value: string;
  group: 'neutral' | 'positive' | 'negative' | 'warning' | 'info' | 'category';
  note?: string;
};

export type SemanticToken = {
  path: string;
  /** Primitive path or raw value; mode-specific when object. */
  ref: string | { light: string; dark: string };
  group: string;
  note?: string;
};

export type TokenMapping = {
  existing: string;
  proposed: string | null;
  status: 'map' | 'consolidate' | 'retire' | 'alias';
  detail: string;
};

export type ContrastCheck = {
  name: string;
  mode: Mode;
  foreground: string;
  background: string;
  ratio: number;
  aaNormal: boolean;
  aaLarge: boolean;
};

/** User-specified neutral scale — cool gray, no green/purple cast. */
export const NEUTRAL = {
  white: '#FFFFFF',
  '50': '#FAFAFA',
  '100': '#F4F4F5',
  '200': '#E4E4E7',
  '300': '#D4D4D8',
  '400': '#A1A1AA',
  '500': '#71717A',
  '600': '#52525B',
  '700': '#3F3F46',
  '800': '#27272A',
  '850': '#202023',
  '900': '#18181B',
  '950': '#101012',
  '1000': '#09090B',
  black: '#000000',
} as const;

/** Financial / status primitives (user-specified cores + derived soft/border). */
export const STATUS = {
  positive: {
    '500': '#008542',
    '400': '#00B85C',
    softLight: '#E6F6EE',
    softDark: 'rgba(0, 184, 92, 0.16)',
    borderLight: '#8FD4B0',
    borderDark: 'rgba(0, 184, 92, 0.40)',
    onLight: '#FFFFFF',
    onDark: '#04140C',
  },
  negative: {
    '500': '#D92D20',
    '400': '#FF453A',
    softLight: '#FCEBEA',
    softDark: 'rgba(255, 69, 58, 0.16)',
    borderLight: '#F5B4AF',
    borderDark: 'rgba(255, 69, 58, 0.40)',
    onLight: '#FFFFFF',
    onDark: '#1A0504',
  },
  warning: {
    '500': '#92600A',
    '400': '#D99B16',
    softLight: '#F8F1E6',
    softDark: 'rgba(217, 155, 22, 0.16)',
    borderLight: '#E8C98A',
    borderDark: 'rgba(217, 155, 22, 0.40)',
    onLight: '#FFFFFF',
    onDark: '#1A1203',
  },
  info: {
    '500': '#2563EB',
    '400': '#60A5FA',
    softLight: '#E8F0FE',
    softDark: 'rgba(96, 165, 250, 0.16)',
    borderLight: '#A8C7F7',
    borderDark: 'rgba(96, 165, 250, 0.40)',
    onLight: '#FFFFFF',
    onDark: '#071225',
  },
} as const;

/**
 * One category family shared by ledger categories and charts.
 * Light = 600-ish for text/icons on white; dark = brighter for dark surfaces.
 */
export const CATEGORY = {
  maintenance: { light: '#C2410C', dark: '#FB923C' },
  management: { light: '#4F46E5', dark: '#A5B4FC' },
  mortgage: { light: '#1D4ED8', dark: '#93C5FD' },
  utilities: { light: '#0E7490', dark: '#67E8F9' },
  insurance: { light: '#3730A3', dark: '#C7D2FE' },
  taxes: { light: '#A16207', dark: '#FCD34D' },
  capex: { light: '#9D174D', dark: '#F9A8D4' },
  legal: { light: '#6D28D9', dark: '#DDD6FE' },
  review: { light: '#854D0E', dark: '#FACC15' },
  leasing: { light: '#047857', dark: '#6EE7B7' },
  uncategorized: { light: '#B45309', dark: '#FDBA74' },
  other: { light: '#52525B', dark: '#A1A1AA' },
} as const;

export function primitiveList(): Primitive[] {
  const rows: Primitive[] = [];
  for (const [step, value] of Object.entries(NEUTRAL)) {
    rows.push({ path: `primitive.neutral.${step}`, value, group: 'neutral' });
  }
  for (const [family, tones] of Object.entries(STATUS)) {
    rows.push({ path: `primitive.${family}.500`, value: tones['500'], group: family as Primitive['group'], note: 'Light-mode status core' });
    rows.push({ path: `primitive.${family}.400`, value: tones['400'], group: family as Primitive['group'], note: 'Dark-mode status core' });
    rows.push({ path: `primitive.${family}.soft.light`, value: tones.softLight, group: family as Primitive['group'] });
    rows.push({ path: `primitive.${family}.soft.dark`, value: tones.softDark, group: family as Primitive['group'] });
    rows.push({ path: `primitive.${family}.border.light`, value: tones.borderLight, group: family as Primitive['group'] });
    rows.push({ path: `primitive.${family}.border.dark`, value: tones.borderDark, group: family as Primitive['group'] });
    rows.push({ path: `primitive.${family}.on.light`, value: tones.onLight, group: family as Primitive['group'] });
    rows.push({ path: `primitive.${family}.on.dark`, value: tones.onDark, group: family as Primitive['group'] });
  }
  for (const [name, tones] of Object.entries(CATEGORY)) {
    rows.push({ path: `primitive.category.${name}.light`, value: tones.light, group: 'category' });
    rows.push({ path: `primitive.category.${name}.dark`, value: tones.dark, group: 'category' });
  }
  return rows;
}

/** Semantic roles — values are primitive paths. Brand aliases neutrals for later swap. */
export const SEMANTIC: SemanticToken[] = [
  // Background & surface
  { path: 'semantic.color.page', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.950' }, group: 'background-surface', note: 'White page in light; dark page is neutral.950 (#101012).' },
  { path: 'semantic.color.surface', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.900' }, group: 'background-surface' },
  { path: 'semantic.color.surface-subtle', ref: { light: 'primitive.neutral.50', dark: 'primitive.neutral.850' }, group: 'background-surface' },
  { path: 'semantic.color.surface-hover', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.800' }, group: 'background-surface' },
  { path: 'semantic.color.surface-raised', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.850' }, group: 'background-surface' },
  { path: 'semantic.color.input', ref: { light: 'primitive.neutral.50', dark: 'primitive.neutral.950' }, group: 'background-surface' },
  { path: 'semantic.color.media', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.900' }, group: 'background-surface' },
  { path: 'semantic.color.skeleton', ref: { light: 'primitive.neutral.200', dark: 'primitive.neutral.800' }, group: 'background-surface' },
  { path: 'semantic.color.skeleton-edge', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.700' }, group: 'background-surface' },
  { path: 'semantic.color.overlay', ref: { light: 'rgba(9, 9, 11, 0.48)', dark: 'rgba(0, 0, 0, 0.66)' }, group: 'background-surface', note: 'Literal alpha on near-black / black.' },

  // Text
  { path: 'semantic.color.text-primary', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'text' },
  { path: 'semantic.color.text-secondary', ref: { light: 'primitive.neutral.600', dark: 'primitive.neutral.400' }, group: 'text', note: '600/400 chosen for AA on page backgrounds.' },
  { path: 'semantic.color.text-muted', ref: { light: 'primitive.neutral.500', dark: 'primitive.neutral.400' }, group: 'text', note: 'Light uses 500 for AA on white; dark muted is #A1A1AA (neutral.400).' },
  { path: 'semantic.color.text-inverse', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.950' }, group: 'text' },
  { path: 'semantic.color.link', ref: { light: 'primitive.neutral.800', dark: 'primitive.neutral.200' }, group: 'text' },

  // Border
  { path: 'semantic.color.border', ref: { light: 'primitive.neutral.200', dark: 'primitive.neutral.800' }, group: 'border' },
  { path: 'semantic.color.border-strong', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'border' },

  // Interactive — black / white primary actions
  { path: 'semantic.color.hover', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.800' }, group: 'interactive' },
  { path: 'semantic.color.hover-control', ref: { light: 'primitive.neutral.50', dark: 'primitive.neutral.800' }, group: 'interactive' },
  { path: 'semantic.color.active', ref: { light: 'primitive.neutral.200', dark: 'primitive.neutral.700' }, group: 'interactive' },
  { path: 'semantic.color.active-text', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'interactive' },
  { path: 'semantic.color.action', ref: { light: 'primitive.neutral.black', dark: 'primitive.neutral.white' }, group: 'interactive', note: 'Primary button fill.' },
  { path: 'semantic.color.action-text', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.950' }, group: 'interactive' },
  { path: 'semantic.color.action-hover', ref: { light: 'primitive.neutral.800', dark: 'primitive.neutral.200' }, group: 'interactive' },
  { path: 'semantic.color.accent-soft', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.800' }, group: 'interactive' },
  { path: 'semantic.color.slider-thumb', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.50' }, group: 'interactive' },
  { path: 'semantic.color.slider-thumb-border', ref: { light: 'primitive.neutral.200', dark: 'primitive.neutral.700' }, group: 'interactive' },
  { path: 'semantic.color.slider-fill', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'interactive' },
  { path: 'semantic.color.slider-track', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'interactive' },
  { path: 'semantic.color.focus', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'interactive', note: 'Neutral focus until a brand accent exists.' },
  { path: 'semantic.color.unread', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'interactive', note: 'Was purple; now neutral action.' },

  // Brand → neutrals (placeholder for a future accent)
  { path: 'semantic.color.brand', ref: { light: 'primitive.neutral.black', dark: 'primitive.neutral.white' }, group: 'brand', note: 'Alias of action / neutral until a brand accent is chosen.' },
  { path: 'semantic.color.brand-strong', ref: { light: 'primitive.neutral.900', dark: 'primitive.neutral.100' }, group: 'brand' },
  { path: 'semantic.color.brand-soft', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.800' }, group: 'brand' },
  { path: 'semantic.color.brand-border', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'brand' },
  { path: 'semantic.color.brand-fill', ref: { light: 'primitive.neutral.400', dark: 'primitive.neutral.600' }, group: 'brand' },
  { path: 'semantic.color.on-brand', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.950' }, group: 'brand' },

  // Financial status
  { path: 'semantic.color.positive', ref: { light: 'primitive.positive.500', dark: 'primitive.positive.400' }, group: 'financial-status', note: 'Light positive is #008542.' },
  { path: 'semantic.color.on-positive', ref: { light: 'primitive.positive.on.light', dark: 'primitive.positive.on.dark' }, group: 'financial-status' },
  { path: 'semantic.color.positive-soft', ref: { light: 'primitive.positive.soft.light', dark: 'primitive.positive.soft.dark' }, group: 'financial-status' },
  { path: 'semantic.color.positive-border', ref: { light: 'primitive.positive.border.light', dark: 'primitive.positive.border.dark' }, group: 'financial-status' },
  { path: 'semantic.color.negative', ref: { light: 'primitive.negative.500', dark: 'primitive.negative.400' }, group: 'financial-status' },
  { path: 'semantic.color.on-negative', ref: { light: 'primitive.negative.on.light', dark: 'primitive.negative.on.dark' }, group: 'financial-status' },
  { path: 'semantic.color.negative-soft', ref: { light: 'primitive.negative.soft.light', dark: 'primitive.negative.soft.dark' }, group: 'financial-status' },
  { path: 'semantic.color.negative-border', ref: { light: 'primitive.negative.border.light', dark: 'primitive.negative.border.dark' }, group: 'financial-status' },
  { path: 'semantic.color.warning', ref: { light: 'primitive.warning.500', dark: 'primitive.warning.400' }, group: 'financial-status' },
  { path: 'semantic.color.warning-soft', ref: { light: 'primitive.warning.soft.light', dark: 'primitive.warning.soft.dark' }, group: 'financial-status' },
  { path: 'semantic.color.warning-border', ref: { light: 'primitive.warning.border.light', dark: 'primitive.warning.border.dark' }, group: 'financial-status' },
  { path: 'semantic.color.information', ref: { light: 'primitive.info.500', dark: 'primitive.info.400' }, group: 'financial-status', note: 'Functional blue — separate from brand.' },

  // Chart structure (neutrals + income/expense roles)
  { path: 'semantic.chart.income', ref: { light: 'primitive.positive.500', dark: 'primitive.positive.400' }, group: 'chart', note: 'Income uses positive family.' },
  { path: 'semantic.chart.expense', ref: { light: 'primitive.neutral.500', dark: 'primitive.neutral.400' }, group: 'chart' },
  { path: 'semantic.chart.expense-muted', ref: { light: 'primitive.neutral.400', dark: 'primitive.neutral.500' }, group: 'chart' },
  { path: 'semantic.chart.muted', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'chart' },
  { path: 'semantic.chart.quiet', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.850' }, group: 'chart' },
  { path: 'semantic.chart.comparison', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'chart' },
  { path: 'semantic.chart.grid', ref: { light: 'rgba(24, 24, 27, 0.08)', dark: 'rgba(255, 255, 255, 0.08)' }, group: 'chart' },
  { path: 'semantic.chart.zero', ref: { light: 'primitive.neutral.300', dark: 'primitive.neutral.700' }, group: 'chart' },
  { path: 'semantic.chart.guide', ref: { light: 'primitive.neutral.950', dark: 'primitive.neutral.50' }, group: 'chart' },
  { path: 'semantic.chart.axis', ref: { light: 'primitive.neutral.500', dark: 'primitive.neutral.400' }, group: 'chart' },
  { path: 'semantic.chart.tooltip-surface', ref: { light: 'primitive.neutral.white', dark: 'primitive.neutral.900' }, group: 'chart' },
  { path: 'semantic.chart.tooltip-border', ref: { light: 'primitive.neutral.200', dark: 'primitive.neutral.800' }, group: 'chart' },
  { path: 'semantic.chart.track', ref: { light: 'primitive.neutral.100', dark: 'primitive.neutral.800' }, group: 'chart' },

  // Shared category family (charts + ledger)
  ...Object.keys(CATEGORY).map((name) => ({
    path: `semantic.category.${name}`,
    ref: { light: `primitive.category.${name}.light`, dark: `primitive.category.${name}.dark` },
    group: 'category',
  })),
];

const PRIMITIVE_LOOKUP = Object.fromEntries(primitiveList().map((p) => [p.path, p.value]));

export function resolveRef(ref: string | { light: string; dark: string }, mode: Mode): string {
  const raw = typeof ref === 'string' ? ref : ref[mode];
  if (raw.startsWith('primitive.')) return PRIMITIVE_LOOKUP[raw] || raw;
  return raw;
}

export function resolveSemantic(path: string, mode: Mode): string {
  const token = SEMANTIC.find((item) => item.path === path);
  if (!token) return '#FF00FF';
  return resolveRef(token.ref, mode);
}

function luminance(hex: string): number {
  const cleaned = hex.replace('#', '');
  if (cleaned.length < 6) return 0;
  const r = parseInt(cleaned.slice(0, 2), 16) / 255;
  const g = parseInt(cleaned.slice(2, 4), 16) / 255;
  const b = parseInt(cleaned.slice(4, 6), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(fg: string, bg: string): number {
  if (!fg.startsWith('#') || !bg.startsWith('#')) return 0;
  const L1 = luminance(fg);
  const L2 = luminance(bg);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function contrastChecks(): ContrastCheck[] {
  const pairs: Array<{ name: string; fg: string; bg: string }> = [
    { name: 'Text primary on page', fg: 'semantic.color.text-primary', bg: 'semantic.color.page' },
    { name: 'Text secondary on page', fg: 'semantic.color.text-secondary', bg: 'semantic.color.page' },
    { name: 'Text muted on page', fg: 'semantic.color.text-muted', bg: 'semantic.color.page' },
    { name: 'Action text on action', fg: 'semantic.color.action-text', bg: 'semantic.color.action' },
    { name: 'On-positive on positive', fg: 'semantic.color.on-positive', bg: 'semantic.color.positive' },
    { name: 'On-negative on negative', fg: 'semantic.color.on-negative', bg: 'semantic.color.negative' },
    { name: 'Positive on page', fg: 'semantic.color.positive', bg: 'semantic.color.page' },
    { name: 'Negative on page', fg: 'semantic.color.negative', bg: 'semantic.color.page' },
    { name: 'Warning on page', fg: 'semantic.color.warning', bg: 'semantic.color.page' },
    { name: 'Category maintenance on page', fg: 'semantic.category.maintenance', bg: 'semantic.color.page' },
    { name: 'Category management on page', fg: 'semantic.category.management', bg: 'semantic.color.page' },
    { name: 'Category mortgage on page', fg: 'semantic.category.mortgage', bg: 'semantic.color.page' },
  ];

  const out: ContrastCheck[] = [];
  for (const mode of ['light', 'dark'] as const) {
    for (const pair of pairs) {
      const foreground = resolveSemantic(pair.fg, mode);
      const background = resolveSemantic(pair.bg, mode);
      const ratio = contrastRatio(foreground, background);
      out.push({
        name: pair.name,
        mode,
        foreground,
        background,
        ratio: Math.round(ratio * 100) / 100,
        aaNormal: ratio >= 4.5,
        aaLarge: ratio >= 3,
      });
    }
  }
  return out;
}

/** Every existing CSS color token → proposed V2 path. */
export const EXISTING_TO_V2: TokenMapping[] = [
  { existing: '--color-page', proposed: 'semantic.color.page', status: 'map', detail: 'Light becomes white; dark becomes neutral.950 (#101012).' },
  { existing: '--color-surface', proposed: 'semantic.color.surface', status: 'map', detail: '' },
  { existing: '--color-surface-subtle', proposed: 'semantic.color.surface-subtle', status: 'map', detail: '' },
  { existing: '--color-surface-hover', proposed: 'semantic.color.surface-hover', status: 'map', detail: '' },
  { existing: '--color-surface-raised', proposed: 'semantic.color.surface-raised', status: 'map', detail: '' },
  { existing: '--color-input', proposed: 'semantic.color.input', status: 'map', detail: '' },
  { existing: '--color-media', proposed: 'semantic.color.media', status: 'map', detail: 'Dark now uses surface instead of inherited white.' },
  { existing: '--color-skeleton', proposed: 'semantic.color.skeleton', status: 'map', detail: '' },
  { existing: '--color-skeleton-edge', proposed: 'semantic.color.skeleton-edge', status: 'map', detail: '' },
  { existing: '--color-overlay', proposed: 'semantic.color.overlay', status: 'map', detail: '' },
  { existing: '--color-text-primary', proposed: 'semantic.color.text-primary', status: 'map', detail: '' },
  { existing: '--color-text-secondary', proposed: 'semantic.color.text-secondary', status: 'map', detail: '' },
  { existing: '--color-text-muted', proposed: 'semantic.color.text-muted', status: 'map', detail: '' },
  { existing: '--color-text-inverse', proposed: 'semantic.color.text-inverse', status: 'map', detail: '' },
  { existing: '--color-link', proposed: 'semantic.color.link', status: 'map', detail: '' },
  { existing: '--color-border', proposed: 'semantic.color.border', status: 'map', detail: 'Solid neutral steps instead of green-tinted rgba.' },
  { existing: '--color-border-strong', proposed: 'semantic.color.border-strong', status: 'map', detail: '' },
  { existing: '--color-hover', proposed: 'semantic.color.hover', status: 'map', detail: '' },
  { existing: '--color-hover-control', proposed: 'semantic.color.hover-control', status: 'map', detail: '' },
  { existing: '--color-active', proposed: 'semantic.color.active', status: 'map', detail: '' },
  { existing: '--color-active-text', proposed: 'semantic.color.active-text', status: 'map', detail: '' },
  { existing: '--color-action', proposed: 'semantic.color.action', status: 'map', detail: 'True black / white primary buttons.' },
  { existing: '--color-action-text', proposed: 'semantic.color.action-text', status: 'map', detail: '' },
  { existing: '--color-action-hover', proposed: 'semantic.color.action-hover', status: 'map', detail: '' },
  { existing: '--color-accent-soft', proposed: 'semantic.color.accent-soft', status: 'map', detail: '' },
  { existing: '--color-slider-thumb', proposed: 'semantic.color.slider-thumb', status: 'map', detail: '' },
  { existing: '--color-slider-thumb-border', proposed: 'semantic.color.slider-thumb-border', status: 'map', detail: '' },
  { existing: '--color-slider-fill', proposed: 'semantic.color.slider-fill', status: 'map', detail: '' },
  { existing: '--color-slider-track', proposed: 'semantic.color.slider-track', status: 'map', detail: '' },
  { existing: '--color-focus', proposed: 'semantic.color.focus', status: 'map', detail: 'Was brand purple; now neutral.' },
  { existing: '--color-unread', proposed: 'semantic.color.unread', status: 'map', detail: 'Was purple; unused in product CSS — keep as neutral placeholder.' },
  { existing: '--color-brand', proposed: 'semantic.color.brand', status: 'map', detail: 'Neutral alias until a brand accent exists.' },
  { existing: '--color-brand-strong', proposed: 'semantic.color.brand-strong', status: 'map', detail: '' },
  { existing: '--color-brand-soft', proposed: 'semantic.color.brand-soft', status: 'map', detail: '' },
  { existing: '--color-brand-border', proposed: 'semantic.color.brand-border', status: 'map', detail: '' },
  { existing: '--color-brand-fill', proposed: 'semantic.color.brand-fill', status: 'map', detail: '' },
  { existing: '--color-on-brand', proposed: 'semantic.color.on-brand', status: 'map', detail: '' },
  { existing: '--color-positive', proposed: 'semantic.color.positive', status: 'map', detail: '' },
  { existing: '--color-on-positive', proposed: 'semantic.color.on-positive', status: 'map', detail: '' },
  { existing: '--color-positive-soft', proposed: 'semantic.color.positive-soft', status: 'map', detail: '' },
  { existing: '--color-positive-border', proposed: 'semantic.color.positive-border', status: 'map', detail: '' },
  { existing: '--color-negative', proposed: 'semantic.color.negative', status: 'map', detail: '' },
  { existing: '--color-on-negative', proposed: 'semantic.color.on-negative', status: 'map', detail: '' },
  { existing: '--color-negative-soft', proposed: 'semantic.color.negative-soft', status: 'map', detail: '' },
  { existing: '--color-negative-border', proposed: 'semantic.color.negative-border', status: 'map', detail: '' },
  { existing: '--color-warning', proposed: 'semantic.color.warning', status: 'map', detail: '' },
  { existing: '--color-warning-soft', proposed: 'semantic.color.warning-soft', status: 'map', detail: '' },
  { existing: '--color-warning-border', proposed: 'semantic.color.warning-border', status: 'map', detail: '' },
  { existing: '--color-information', proposed: 'semantic.color.information', status: 'map', detail: 'Functional blue; no longer mirrors brand purple in dark.' },
  { existing: '--chart-income', proposed: 'semantic.chart.income', status: 'consolidate', detail: 'Was purple; now positive green family.' },
  { existing: '--chart-expense', proposed: 'semantic.chart.expense', status: 'map', detail: '' },
  { existing: '--chart-expense-muted', proposed: 'semantic.chart.expense-muted', status: 'map', detail: '' },
  { existing: '--chart-muted', proposed: 'semantic.chart.muted', status: 'map', detail: '' },
  { existing: '--chart-quiet', proposed: 'semantic.chart.quiet', status: 'map', detail: '' },
  { existing: '--chart-comparison', proposed: 'semantic.chart.comparison', status: 'map', detail: '' },
  { existing: '--chart-grid', proposed: 'semantic.chart.grid', status: 'map', detail: '' },
  { existing: '--chart-zero', proposed: 'semantic.chart.zero', status: 'map', detail: '' },
  { existing: '--chart-guide', proposed: 'semantic.chart.guide', status: 'map', detail: '' },
  { existing: '--chart-axis', proposed: 'semantic.chart.axis', status: 'map', detail: '' },
  { existing: '--chart-tooltip-surface', proposed: 'semantic.chart.tooltip-surface', status: 'map', detail: '' },
  { existing: '--chart-tooltip-border', proposed: 'semantic.chart.tooltip-border', status: 'map', detail: '' },
  { existing: '--chart-category-neutral', proposed: 'semantic.category.other', status: 'consolidate', detail: 'Use shared other/neutral category.' },
  { existing: '--chart-series-track', proposed: 'semantic.chart.track', status: 'map', detail: '' },
  { existing: '--chart-series-maintenance', proposed: 'semantic.category.maintenance', status: 'consolidate', detail: 'Same family as --color-category-maintenance.' },
  { existing: '--chart-series-management', proposed: 'semantic.category.management', status: 'consolidate', detail: '' },
  { existing: '--chart-series-utilities', proposed: 'semantic.category.utilities', status: 'consolidate', detail: '' },
  { existing: '--chart-series-insurance', proposed: 'semantic.category.insurance', status: 'consolidate', detail: '' },
  { existing: '--chart-series-taxes', proposed: 'semantic.category.taxes', status: 'consolidate', detail: '' },
  { existing: '--chart-series-legal', proposed: 'semantic.category.legal', status: 'consolidate', detail: '' },
  { existing: '--chart-series-leasing', proposed: 'semantic.category.leasing', status: 'consolidate', detail: '' },
  { existing: '--chart-series-uncategorized', proposed: 'semantic.category.uncategorized', status: 'consolidate', detail: '' },
  { existing: '--chart-expense-maintenance', proposed: 'semantic.category.maintenance', status: 'consolidate', detail: 'Duplicate of series/category — retire separate hex.' },
  { existing: '--chart-expense-management', proposed: 'semantic.category.management', status: 'consolidate', detail: '' },
  { existing: '--chart-expense-utilities', proposed: 'semantic.category.utilities', status: 'consolidate', detail: '' },
  { existing: '--chart-expense-other', proposed: 'semantic.category.other', status: 'consolidate', detail: '' },
  { existing: '--chart-expense-uncategorized', proposed: 'semantic.category.uncategorized', status: 'consolidate', detail: '' },
  { existing: '--color-category-maintenance', proposed: 'semantic.category.maintenance', status: 'map', detail: '' },
  { existing: '--color-category-management', proposed: 'semantic.category.management', status: 'map', detail: '' },
  { existing: '--color-category-mortgage', proposed: 'semantic.category.mortgage', status: 'map', detail: '' },
  { existing: '--color-category-utilities', proposed: 'semantic.category.utilities', status: 'map', detail: '' },
  { existing: '--color-category-insurance', proposed: 'semantic.category.insurance', status: 'map', detail: '' },
  { existing: '--color-category-taxes', proposed: 'semantic.category.taxes', status: 'map', detail: '' },
  { existing: '--color-category-capex', proposed: 'semantic.category.capex', status: 'map', detail: '' },
  { existing: '--color-category-legal', proposed: 'semantic.category.legal', status: 'map', detail: '' },
  { existing: '--color-category-review', proposed: 'semantic.category.review', status: 'map', detail: '' },
  // Legacy aliases keep working as aliases of semantic
  { existing: '--theme-* / --bg-* / --text-* / --positive / --accent / …', proposed: 'same semantic paths', status: 'alias', detail: 'Legacy aliases continue to point at --color-* / --chart-* until cutover; then re-point to V2 semantic CSS variables.' },
  { existing: '--cash-flow-result', proposed: 'semantic.color.information', status: 'alias', detail: 'Currently aliases information.' },
  { existing: '--theme-noi', proposed: 'semantic.color.brand', status: 'alias', detail: 'Was brand purple; becomes neutral brand alias.' },
  { existing: 'Desktop --color-page #f4f4f4 override', proposed: null, status: 'retire', detail: 'Drop ≥768px page tint override; light page is always white.' },
];

export const HARDCODED_AND_UNUSED = [
  { kind: 'hardcoded' as const, where: 'components/property/property-workspace-foundations.css', detail: 'Dark improve-range thumbs use #f5f5f5 instead of slider-thumb token.' },
  { kind: 'hardcoded' as const, where: 'components/layout/app-foundations.css · workspace-common.css', detail: 'Modal/sheet overlays use raw rgba(0,0,0,.45–.52) instead of overlay token.' },
  { kind: 'hardcoded' as const, where: 'app/layout.tsx viewport themeColor', detail: '#ffffff / #000000 — should follow page/action neutrals after cutover.' },
  { kind: 'hardcoded' as const, where: 'components/transactions/TransactionDetailModal.tsx', detail: 'Chase mark SVG fill #117ACA (third-party mark; keep out of system).' },
  { kind: 'unused' as const, where: '--color-unread', detail: 'Defined in design-tokens; no product CSS/TS consumers outside token aliases.' },
  { kind: 'unused' as const, where: '--color-focus as unique value', detail: 'Only aliases brand today; no direct --color-focus reads found outside tokens.' },
  { kind: 'unused' as const, where: '--theme-noi', detail: 'Alias defined; no direct consumer found outside token file.' },
  { kind: 'redundant' as const, where: '--chart-series-* vs --chart-expense-* vs --color-category-*', detail: 'Near-duplicate hex families; V2 collapses to semantic.category.*.' },
];

/** Tokens Studio / DTCG-style export with Light/Dark modes + primitive aliases. */
export function buildV2FigmaExport() {
  const alias = (ref: string) => (ref.startsWith('primitive.') ? `{${ref}}` : ref);

  const primitiveTree = nestFlat(Object.fromEntries(
    primitiveList().map((p) => {
      const leaf = p.path.replace(/^primitive\./, '');
      return [leaf, { $type: 'color', $value: p.value, ...(p.note ? { $description: p.note } : {}) }];
    })
  ));

  const semanticLightTree = nestFlat(Object.fromEntries(SEMANTIC.map((t) => {
    const ref = typeof t.ref === 'string' ? t.ref : t.ref.light;
    return [t.path.replace(/^semantic\./, ''), { $type: 'color', $value: alias(ref), ...(t.note ? { $description: t.note } : {}) }];
  })));

  const semanticDarkTree = nestFlat(Object.fromEntries(SEMANTIC.map((t) => {
    const ref = typeof t.ref === 'string' ? t.ref : t.ref.dark;
    return [t.path.replace(/^semantic\./, ''), { $type: 'color', $value: alias(ref), ...(t.note ? { $description: t.note } : {}) }];
  })));

  return {
    $name: 'AM Properties Color V2 (proposed)',
    $description: 'Proposed only — not applied to the product. Import with Tokens Studio (or another Figma variables plugin that accepts DTCG tokens + $themes).',
    primitive: primitiveTree,
    'semantic/light': semanticLightTree,
    'semantic/dark': semanticDarkTree,
    $themes: [
      { id: 'light', name: 'Light', selectedTokenSets: { primitive: 'enabled', 'semantic/light': 'enabled', 'semantic/dark': 'disabled' } },
      { id: 'dark', name: 'Dark', selectedTokenSets: { primitive: 'enabled', 'semantic/light': 'disabled', 'semantic/dark': 'enabled' } },
    ],
    $metadata: {
      tokenSetOrder: ['primitive', 'semantic/light', 'semantic/dark'],
      modes: ['Light', 'Dark'],
      mapping: EXISTING_TO_V2,
      hardcodedAndUnused: HARDCODED_AND_UNUSED,
      contrast: contrastChecks(),
    },
    collections: {
      Primitives: {
        modes: ['Value'],
        variables: primitiveList().map((p) => ({
          name: p.path.replace(/^primitive\./, '').replace(/\./g, '/'),
          type: 'COLOR',
          valuesByMode: { Value: p.value },
          description: p.note,
        })),
      },
      Semantic: {
        modes: ['Light', 'Dark'],
        variables: SEMANTIC.map((t) => ({
          name: t.path.replace(/^semantic\./, '').replace(/\./g, '/'),
          type: 'COLOR',
          valuesByMode: {
            Light: resolveRef(t.ref, 'light'),
            Dark: resolveRef(t.ref, 'dark'),
          },
          aliasByMode: {
            Light: typeof t.ref === 'string' ? t.ref : t.ref.light,
            Dark: typeof t.ref === 'string' ? t.ref : t.ref.dark,
          },
          description: t.note,
        })),
      },
    },
  };
}

/**
 * Figma Starter / free-plan export: three separate single-mode collections.
 * Semantic / Light and Semantic / Dark both alias into Primitives (no multi-mode collection).
 */
export function buildV2FigmaFreeExport() {
  const primitiveAlias = (ref: string) => {
    if (!ref.startsWith('primitive.')) return ref;
    // Tokens Studio cross-set alias into the Primitives token set
    return `{Primitives.${ref.replace(/^primitive\./, '')}}`;
  };

  const primitivesVariables = primitiveList().map((p) => ({
    name: p.path.replace(/^primitive\./, '').replace(/\./g, '/'),
    type: 'COLOR' as const,
    valuesByMode: { Value: p.value },
    description: p.note,
  }));

  const semanticVariables = (mode: Mode) => SEMANTIC.map((t) => {
    const ref = typeof t.ref === 'string' ? t.ref : t.ref[mode];
    const resolved = resolveRef(t.ref, mode);
    return {
      name: t.path.replace(/^semantic\./, '').replace(/\./g, '/'),
      type: 'COLOR' as const,
      // Resolved hex for importers that don't follow aliases yet
      valuesByMode: { Value: resolved },
      // Alias target into the shared Primitives collection
      aliasByMode: {
        Value: ref.startsWith('primitive.')
          ? { collection: 'Primitives', name: ref.replace(/^primitive\./, '').replace(/\./g, '/') }
          : null,
      },
      // Tokens Studio style alias string
      $value: primitiveAlias(ref),
      description: t.note,
    };
  });

  const primitivesTree = nestFlat(Object.fromEntries(
    primitiveList().map((p) => {
      const leaf = p.path.replace(/^primitive\./, '');
      return [leaf, { $type: 'color', $value: p.value, ...(p.note ? { $description: p.note } : {}) }];
    })
  ));

  const semanticTree = (mode: Mode) => nestFlat(Object.fromEntries(SEMANTIC.map((t) => {
    const ref = typeof t.ref === 'string' ? t.ref : t.ref[mode];
    return [t.path.replace(/^semantic\./, ''), {
      $type: 'color',
      $value: primitiveAlias(ref),
      ...(t.note ? { $description: t.note } : {}),
    }];
  })));

  return {
    $name: 'AM Properties Color V2 — Figma Free / Starter',
    $description: 'Proposed only. Three single-mode collections for Figma plans without variable modes. Import Primitives first, then Semantic / Light and Semantic / Dark. Both semantic sets alias the same Primitives variables.',
    $instructions: [
      '1. Import or create collection “Primitives” (single mode: Value).',
      '2. Import “Semantic / Light” (single mode: Value) with aliases into Primitives.',
      '3. Import “Semantic / Dark” (single mode: Value) with aliases into the same Primitives.',
      '4. Switch appearance in Figma by swapping which semantic collection is applied — not by changing modes.',
    ],
    // DTCG / Tokens Studio token sets (no multi-mode $themes)
    Primitives: primitivesTree,
    'Semantic / Light': semanticTree('light'),
    'Semantic / Dark': semanticTree('dark'),
    $metadata: {
      plan: 'figma-free-starter',
      tokenSetOrder: ['Primitives', 'Semantic / Light', 'Semantic / Dark'],
      modesPerCollection: 1,
      corrections: {
        'semantic.color.page.dark': '#101012 (primitive.neutral.950)',
        'semantic.color.text-muted.dark': '#A1A1AA (primitive.neutral.400)',
        'semantic.color.positive.light': '#008542 (primitive.positive.500)',
      },
      contrast: contrastChecks(),
    },
    collections: [
      {
        name: 'Primitives',
        modes: ['Value'],
        variables: primitivesVariables,
      },
      {
        name: 'Semantic / Light',
        modes: ['Value'],
        variables: semanticVariables('light'),
      },
      {
        name: 'Semantic / Dark',
        modes: ['Value'],
        variables: semanticVariables('dark'),
      },
    ],
  };
}

function nestFlat(flat: Record<string, unknown>) {
  const root: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(flat)) {
    const parts = path.split('.');
    let cursor = root;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const part = parts[i];
      if (!cursor[part] || typeof cursor[part] !== 'object') cursor[part] = {};
      cursor = cursor[part] as Record<string, unknown>;
    }
    cursor[parts[parts.length - 1]] = value;
  }
  return root;
}
