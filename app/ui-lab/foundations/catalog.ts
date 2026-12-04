/**
 * Catalog of the existing design-token system in app/design-tokens.css.
 * Values are copied from the stylesheet — nothing new is invented here.
 */

export type ThemeMode = 'light' | 'dark';

export type ColorToken = {
  name: string;
  group: ColorGroup;
  light: string;
  dark: string;
  note?: string;
};

export type AliasToken = {
  name: string;
  resolvesTo: string;
};

export type MeasureToken = {
  name: string;
  value: string;
  note?: string;
};

export type TypeStyle = {
  name: string;
  size: string;
  line: string;
  weight?: string;
  sample: string;
};

export type Finding = {
  severity: 'info' | 'warning';
  title: string;
  detail: string;
};

export type ColorGroup =
  | 'background-surface'
  | 'text'
  | 'border'
  | 'interactive'
  | 'financial-status'
  | 'brand'
  | 'chart'
  | 'category'
  | 'misc';

export const COLOR_GROUP_LABELS: Record<ColorGroup, string> = {
  'background-surface': 'Background & surface',
  text: 'Text',
  border: 'Border',
  interactive: 'Interactive',
  'financial-status': 'Financial status',
  brand: 'Brand',
  chart: 'Chart',
  category: 'Category',
  misc: 'Other',
};

/** Semantic color tokens defined with literal values in design-tokens.css. */
export const SEMANTIC_COLORS: ColorToken[] = [
  // Background & surface
  { name: '--color-page', group: 'background-surface', light: '#f4f3f7', dark: '#0c0b10', note: 'Desktop light (≥768px) overrides :root to #f4f4f4 when not dark.' },
  { name: '--color-surface', group: 'background-surface', light: '#ffffff', dark: '#16141c' },
  { name: '--color-surface-subtle', group: 'background-surface', light: '#f3f3f5', dark: '#1e1e22' },
  { name: '--color-surface-hover', group: 'background-surface', light: '#ececee', dark: '#2a2a2e' },
  { name: '--color-surface-raised', group: 'background-surface', light: '#ffffff', dark: '#1c1c20' },
  { name: '--color-input', group: 'background-surface', light: '#f6f6f7', dark: '#141416' },
  { name: '--color-media', group: 'background-surface', light: '#ffffff', dark: '#ffffff', note: 'No dark override — inherits light value.' },
  { name: '--color-skeleton', group: 'background-surface', light: '#e8eaec', dark: '#1a1d1b' },
  { name: '--color-skeleton-edge', group: 'background-surface', light: '#f2f3f4', dark: '#252927' },
  { name: '--color-overlay', group: 'background-surface', light: 'rgba(9, 12, 10, 0.48)', dark: 'rgba(0, 0, 0, 0.66)' },

  // Text
  { name: '--color-text-primary', group: 'text', light: '#171918', dark: '#f4f5f3' },
  { name: '--color-text-secondary', group: 'text', light: '#68706c', dark: '#aeb5b1' },
  { name: '--color-text-muted', group: 'text', light: '#929995', dark: '#7f8782' },
  { name: '--color-text-inverse', group: 'text', light: '#ffffff', dark: '#101210' },
  { name: '--color-link', group: 'text', light: '#353633', dark: '#e6e6e1' },

  // Border
  { name: '--color-border', group: 'border', light: 'rgba(18, 22, 20, 0.10)', dark: 'rgba(255, 255, 255, 0.10)' },
  { name: '--color-border-strong', group: 'border', light: 'rgba(18, 22, 20, 0.18)', dark: 'rgba(255, 255, 255, 0.18)' },

  // Interactive
  { name: '--color-hover', group: 'interactive', light: 'var(--color-surface-hover)', dark: 'var(--color-surface-hover)', note: 'Alias of --color-surface-hover in both modes.' },
  { name: '--color-hover-control', group: 'interactive', light: '#f6f8fa', dark: '#2a2a2e' },
  { name: '--color-active', group: 'interactive', light: '#e6e6e9', dark: '#2a2a2e' },
  { name: '--color-active-text', group: 'interactive', light: '#171918', dark: '#f4f5f3' },
  { name: '--color-action', group: 'interactive', light: '#020202', dark: '#f3f4f2' },
  { name: '--color-action-text', group: 'interactive', light: '#ffffff', dark: '#101210' },
  { name: '--color-action-hover', group: 'interactive', light: '#242424', dark: '#dfe3df' },
  { name: '--color-accent-soft', group: 'interactive', light: '#f0f0ed', dark: 'rgba(255, 255, 255, 0.075)' },
  { name: '--color-slider-thumb', group: 'interactive', light: '#ffffff', dark: '#f7f7f7' },
  { name: '--color-slider-thumb-border', group: 'interactive', light: 'rgba(0, 0, 0, 0.06)', dark: 'rgba(255, 255, 255, 0.08)' },
  { name: '--color-slider-fill', group: 'interactive', light: '#111312', dark: '#f4f5f4' },
  { name: '--color-slider-track', group: 'interactive', light: '#cfd2d0', dark: '#343837' },
  { name: '--color-focus', group: 'interactive', light: 'var(--color-brand)', dark: 'var(--color-brand)', note: 'Alias of --color-brand; no separate dark literal.' },
  { name: '--color-unread', group: 'interactive', light: '#af69fa', dark: '#af69fa', note: 'No dark override — inherits light value.' },

  // Financial status
  { name: '--color-positive', group: 'financial-status', light: '#0e9a42', dark: '#3dce74' },
  { name: '--color-on-positive', group: 'financial-status', light: '#ffffff', dark: '#062412' },
  { name: '--color-positive-soft', group: 'financial-status', light: '#e7fbef', dark: 'rgba(61, 190, 106, 0.16)' },
  { name: '--color-positive-border', group: 'financial-status', light: '#9ee9b5', dark: 'rgba(61, 190, 106, 0.34)' },
  { name: '--color-negative', group: 'financial-status', light: '#ff6542', dark: '#ff7d64' },
  { name: '--color-on-negative', group: 'financial-status', light: '#ffffff', dark: '#ffffff', note: 'No dark override — inherits light value.' },
  { name: '--color-negative-soft', group: 'financial-status', light: '#ffece7', dark: 'rgba(255, 101, 66, 0.16)' },
  { name: '--color-negative-border', group: 'financial-status', light: '#ffc4b6', dark: 'rgba(255, 125, 100, 0.40)' },
  { name: '--color-warning', group: 'financial-status', light: '#9a7600', dark: '#eeba0b' },
  { name: '--color-warning-soft', group: 'financial-status', light: '#fbf5e0', dark: 'rgba(238, 186, 11, 0.14)' },
  { name: '--color-warning-border', group: 'financial-status', light: '#efd789', dark: 'rgba(238, 186, 11, 0.34)' },
  { name: '--color-information', group: 'financial-status', light: '#087cf0', dark: '#c4b0ff' },

  // Brand
  { name: '--color-brand', group: 'brand', light: '#6b4fd4', dark: '#c4b0ff' },
  { name: '--color-brand-strong', group: 'brand', light: '#5538c2', dark: '#d6c8ff' },
  { name: '--color-brand-soft', group: 'brand', light: '#efe9fc', dark: 'rgba(186, 161, 247, 0.16)' },
  { name: '--color-brand-border', group: 'brand', light: '#d5c7f7', dark: 'rgba(186, 161, 247, 0.34)' },
  { name: '--color-brand-fill', group: 'brand', light: '#baa1f7', dark: '#baa1f7', note: 'No dark override — inherits light value.' },
  { name: '--color-on-brand', group: 'brand', light: '#ffffff', dark: '#120c24' },

  // Chart
  { name: '--chart-income', group: 'chart', light: '#af69fa', dark: '#c084fc' },
  { name: '--chart-expense', group: 'chart', light: '#8d8796', dark: '#4d495c' },
  { name: '--chart-expense-muted', group: 'chart', light: '#8d8a94', dark: '#8a8596' },
  { name: '--chart-muted', group: 'chart', light: '#c9c6d1', dark: '#3a3742' },
  { name: '--chart-quiet', group: 'chart', light: '#f1f0f3', dark: '#1e1c26' },
  { name: '--chart-comparison', group: 'chart', light: 'var(--chart-muted)', dark: 'var(--chart-muted)' },
  { name: '--chart-grid', group: 'chart', light: 'rgba(23, 25, 24, 0.07)', dark: 'rgba(255, 255, 255, 0.08)' },
  { name: '--chart-zero', group: 'chart', light: 'var(--color-border-strong)', dark: 'var(--color-border-strong)' },
  { name: '--chart-guide', group: 'chart', light: 'var(--color-text-primary)', dark: 'var(--color-text-primary)' },
  { name: '--chart-axis', group: 'chart', light: 'var(--color-text-secondary)', dark: 'var(--color-text-secondary)' },
  { name: '--chart-tooltip-surface', group: 'chart', light: 'var(--color-page)', dark: 'var(--color-page)' },
  { name: '--chart-tooltip-border', group: 'chart', light: 'var(--color-border)', dark: 'var(--color-border)' },
  { name: '--chart-category-neutral', group: 'chart', light: '#7d8480', dark: '#8b928e' },
  { name: '--chart-series-uncategorized', group: 'chart', light: '#c9840a', dark: '#f0c14a' },
  { name: '--chart-series-track', group: 'chart', light: '#ececee', dark: '#2a2832' },
  { name: '--chart-series-maintenance', group: 'chart', light: '#d97706', dark: '#f0a04a' },
  { name: '--chart-series-management', group: 'chart', light: '#7a45d6', dark: '#c4a2ff' },
  { name: '--chart-series-utilities', group: 'chart', light: '#3b6fe0', dark: '#8eb0ff' },
  { name: '--chart-series-insurance', group: 'chart', light: '#3d56d6', dark: '#9aabff' },
  { name: '--chart-series-taxes', group: 'chart', light: '#c49214', dark: '#f0c15a' },
  { name: '--chart-series-legal', group: 'chart', light: '#c44b86', dark: '#f0a0c4' },
  { name: '--chart-series-leasing', group: 'chart', light: '#1f9a5c', dark: '#6dcea0' },
  { name: '--chart-expense-maintenance', group: 'chart', light: '#e07a12', dark: '#f0a04a' },
  { name: '--chart-expense-management', group: 'chart', light: '#7a45d6', dark: '#c4a2ff' },
  { name: '--chart-expense-utilities', group: 'chart', light: '#3b6fe0', dark: '#8eb0ff' },
  { name: '--chart-expense-other', group: 'chart', light: '#5e6872', dark: '#b7b4bf' },
  { name: '--chart-expense-uncategorized', group: 'chart', light: '#c9840a', dark: '#f0c14a' },

  // Category
  { name: '--color-category-maintenance', group: 'category', light: '#e27613', dark: '#ff9638' },
  { name: '--color-category-management', group: 'category', light: '#7c5bd6', dark: '#9c79ff' },
  { name: '--color-category-mortgage', group: 'category', light: '#3f7ee8', dark: '#69a0ff' },
  { name: '--color-category-utilities', group: 'category', light: '#1495af', dark: '#3ac1dc' },
  { name: '--color-category-insurance', group: 'category', light: '#5869d6', dark: '#8291ff' },
  { name: '--color-category-taxes', group: 'category', light: '#b98013', dark: '#f3b447' },
  { name: '--color-category-capex', group: 'category', light: '#bd4c9d', dark: '#ed74c8' },
  { name: '--color-category-legal', group: 'category', light: '#7659c7', dark: '#a382ff' },
  { name: '--color-category-review', group: 'category', light: '#b88700', dark: '#f4c84a' },
];

/**
 * Unique literal color values extracted from semantic token definitions.
 * The CSS file does not define a named primitive scale yet — these are the
 * raw values currently inlined into semantic tokens.
 */
export type PrimitiveSwatch = {
  id: string;
  light?: string;
  dark?: string;
  usedBy: string[];
};

function isLiteral(value: string) {
  return !value.startsWith('var(');
}

export function buildPrimitiveSwatches(tokens: ColorToken[] = SEMANTIC_COLORS): PrimitiveSwatch[] {
  const byValue = new Map<string, PrimitiveSwatch>();

  for (const token of tokens) {
    for (const mode of ['light', 'dark'] as const) {
      const value = token[mode];
      if (!isLiteral(value)) continue;
      const key = value.toLowerCase().replace(/\s+/g, '');
      const existing = byValue.get(key);
      if (existing) {
        if (!existing.usedBy.includes(token.name)) existing.usedBy.push(token.name);
        if (mode === 'light') existing.light = value;
        if (mode === 'dark') existing.dark = value;
      } else {
        byValue.set(key, {
          id: `raw/${key.replace(/[^a-z0-9]+/gi, '-')}`,
          light: mode === 'light' ? value : undefined,
          dark: mode === 'dark' ? value : undefined,
          usedBy: [token.name],
        });
      }
    }
  }

  return [...byValue.values()].sort((a, b) => (a.light || a.dark || '').localeCompare(b.light || b.dark || ''));
}

/** Legacy / product aliases that resolve to semantic tokens. */
export const ALIAS_COLORS: AliasToken[] = [
  { name: '--theme-page', resolvesTo: '--color-page' },
  { name: '--theme-sidebar', resolvesTo: '--color-page' },
  { name: '--theme-card', resolvesTo: '--color-surface' },
  { name: '--theme-surface', resolvesTo: '--color-surface' },
  { name: '--theme-surface-subtle', resolvesTo: '--color-surface-subtle' },
  { name: '--theme-surface-hover', resolvesTo: '--color-surface-hover' },
  { name: '--theme-elevated', resolvesTo: '--color-surface-raised' },
  { name: '--theme-input', resolvesTo: '--color-input' },
  { name: '--theme-text-primary', resolvesTo: '--color-text-primary' },
  { name: '--theme-text-secondary', resolvesTo: '--color-text-secondary' },
  { name: '--theme-text-muted', resolvesTo: '--color-text-muted' },
  { name: '--theme-text-inverse', resolvesTo: '--color-text-inverse' },
  { name: '--theme-border', resolvesTo: '--color-border' },
  { name: '--theme-border-strong', resolvesTo: '--color-border-strong' },
  { name: '--theme-overlay', resolvesTo: '--color-overlay' },
  { name: '--theme-action', resolvesTo: '--color-action' },
  { name: '--theme-action-text', resolvesTo: '--color-action-text' },
  { name: '--theme-action-hover', resolvesTo: '--color-action-hover' },
  { name: '--theme-nav-active', resolvesTo: '--color-active' },
  { name: '--theme-nav-active-text', resolvesTo: '--color-active-text' },
  { name: '--theme-focus', resolvesTo: '--color-focus' },
  { name: '--theme-brand', resolvesTo: '--color-brand' },
  { name: '--theme-brand-strong', resolvesTo: '--color-brand-strong' },
  { name: '--theme-brand-soft', resolvesTo: '--color-brand-soft' },
  { name: '--theme-brand-border', resolvesTo: '--color-brand-border' },
  { name: '--theme-brand-fill', resolvesTo: '--color-brand-fill' },
  { name: '--theme-on-brand', resolvesTo: '--color-on-brand' },
  { name: '--theme-income', resolvesTo: '--color-positive' },
  { name: '--theme-on-income', resolvesTo: '--color-on-positive' },
  { name: '--theme-income-soft', resolvesTo: '--color-positive-soft' },
  { name: '--theme-income-border', resolvesTo: '--color-positive-border' },
  { name: '--theme-expense', resolvesTo: '--color-negative' },
  { name: '--theme-expense-soft', resolvesTo: '--color-negative-soft' },
  { name: '--theme-expense-border', resolvesTo: '--color-negative-border' },
  { name: '--theme-warning', resolvesTo: '--color-warning' },
  { name: '--theme-warning-soft', resolvesTo: '--color-warning-soft' },
  { name: '--theme-warning-border', resolvesTo: '--color-warning-border' },
  { name: '--theme-noi', resolvesTo: '--color-brand' },
  { name: '--theme-unread', resolvesTo: '--color-unread' },
  { name: '--theme-control-hover', resolvesTo: '--color-hover-control' },
  { name: '--theme-status-on-positive', resolvesTo: '--color-on-positive' },
  { name: '--cash-flow-result', resolvesTo: '--color-information' },
  { name: '--bg-primary', resolvesTo: '--color-page' },
  { name: '--bg-secondary', resolvesTo: '--color-surface' },
  { name: '--bg-card', resolvesTo: '--color-surface-raised' },
  { name: '--card-bg', resolvesTo: '--color-surface' },
  { name: '--surface', resolvesTo: '--color-surface' },
  { name: '--surface-subtle', resolvesTo: '--color-surface-subtle' },
  { name: '--surface-hover', resolvesTo: '--color-hover' },
  { name: '--surface-elevated', resolvesTo: '--color-surface-raised' },
  { name: '--input-bg', resolvesTo: '--color-input' },
  { name: '--text-primary', resolvesTo: '--color-text-primary' },
  { name: '--text-secondary', resolvesTo: '--color-text-secondary' },
  { name: '--text-muted', resolvesTo: '--color-text-muted' },
  { name: '--text-tertiary', resolvesTo: '--color-text-muted' },
  { name: '--border-color', resolvesTo: '--color-border' },
  { name: '--border-strong', resolvesTo: '--color-border-strong' },
  { name: '--border-subtle', resolvesTo: '--color-border' },
  { name: '--overlay-color', resolvesTo: '--color-overlay' },
  { name: '--link', resolvesTo: '--color-link' },
  { name: '--positive', resolvesTo: '--color-positive' },
  { name: '--positive-soft', resolvesTo: '--color-positive-soft' },
  { name: '--positive-border', resolvesTo: '--color-positive-border' },
  { name: '--negative', resolvesTo: '--color-negative' },
  { name: '--negative-soft', resolvesTo: '--color-negative-soft' },
  { name: '--negative-border', resolvesTo: '--color-negative-border' },
  { name: '--danger', resolvesTo: '--color-negative' },
  { name: '--danger-soft', resolvesTo: '--color-negative-soft' },
  { name: '--warning', resolvesTo: '--color-warning' },
  { name: '--warning-soft', resolvesTo: '--color-warning-soft' },
  { name: '--warning-border', resolvesTo: '--color-warning-border' },
  { name: '--brand', resolvesTo: '--color-brand' },
  { name: '--brand-accent', resolvesTo: '--color-brand' },
  { name: '--brand-accent-soft', resolvesTo: '--color-brand-soft' },
  { name: '--brand-accent-border', resolvesTo: '--color-brand-border' },
  { name: '--brand-accent-fill', resolvesTo: '--color-brand-fill' },
  { name: '--accent', resolvesTo: '--color-action' },
  { name: '--accent-dark', resolvesTo: '--color-action' },
  { name: '--accent-contrast', resolvesTo: '--color-action-text' },
  { name: '--accent-soft', resolvesTo: '--color-accent-soft' },
  { name: '--action-hover', resolvesTo: '--color-action-hover' },
  { name: '--focus-ring', resolvesTo: '--color-focus' },
  { name: '--nav-active-bg', resolvesTo: '--color-active' },
  { name: '--nav-active-text', resolvesTo: '--color-active-text' },
  { name: '--control-hover', resolvesTo: '--color-hover-control' },
  { name: '--control-bg', resolvesTo: '--color-surface' },
  { name: '--control-border', resolvesTo: '--color-border' },
  { name: '--skeleton-bg', resolvesTo: '--color-skeleton' },
  { name: '--skeleton-edge', resolvesTo: '--color-skeleton-edge' },
  { name: '--range-fill-color', resolvesTo: '--color-slider-fill' },
  { name: '--range-track', resolvesTo: '--color-slider-track' },
  { name: '--category-rent', resolvesTo: '--color-positive' },
  { name: '--category-maintenance', resolvesTo: '--color-category-maintenance' },
  { name: '--category-management', resolvesTo: '--color-category-management' },
  { name: '--category-mortgage', resolvesTo: '--color-category-mortgage' },
  { name: '--category-utilities', resolvesTo: '--color-category-utilities' },
  { name: '--category-insurance', resolvesTo: '--color-category-insurance' },
  { name: '--category-taxes', resolvesTo: '--color-category-taxes' },
  { name: '--category-capex', resolvesTo: '--color-category-capex' },
  { name: '--category-legal', resolvesTo: '--color-category-legal' },
  { name: '--category-review', resolvesTo: '--color-category-review' },
  { name: '--category-neutral', resolvesTo: '--chart-category-neutral' },
];

export const TYPE_STYLES: TypeStyle[] = [
  { name: 'Display', size: '--type-display-size', line: '--type-display-line', weight: '--weight-semibold', sample: 'Display 56 / 44' },
  { name: 'Page title', size: '--type-page-title-size', line: '--type-page-title-line', weight: '--weight-semibold', sample: 'Page title' },
  { name: 'Section title', size: '--type-section-title-size', line: '--type-section-title-line', weight: '--weight-semibold', sample: 'Section title' },
  { name: 'Card title', size: '--type-card-title-size', line: '--type-card-title-line', weight: '--weight-semibold', sample: 'Card title' },
  { name: 'Body', size: '--type-body-size', line: '--type-body-line', weight: '--weight-regular', sample: 'Body copy for longer reading.' },
  { name: 'Small', size: '--type-small-size', line: '--type-small-line', weight: '--weight-regular', sample: 'Small supporting text.' },
  { name: 'Compact', size: '--type-compact-size', line: '--type-compact-line', weight: '--weight-regular', sample: 'Compact UI text.' },
  { name: 'Label', size: '--type-label-size', line: '--type-label-line', weight: '--weight-regular', sample: 'Label / caption' },
  { name: 'Control', size: '--type-control-size', line: '--type-control-line', weight: '--type-control-weight', sample: 'Control label' },
  { name: 'KPI', size: '--type-kpi-size', line: '--type-kpi-line', weight: '--type-kpi-weight', sample: '$12,450' },
];

export const TYPE_MEASURES: MeasureToken[] = [
  { name: '--font-family-primary', value: 'Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
  { name: '--weight-regular', value: '400' },
  { name: '--weight-medium', value: '500' },
  { name: '--weight-semibold', value: '600' },
  { name: '--weight-bold', value: '700' },
  { name: '--type-display-size', value: '56px', note: '44px below 768px' },
  { name: '--type-page-title-size', value: '36px', note: '32px below 768px' },
  { name: '--type-section-title-size', value: '24px', note: '22px below 768px' },
  { name: '--type-card-title-size', value: '18px' },
  { name: '--type-body-size', value: '16px' },
  { name: '--type-small-size', value: '14px' },
  { name: '--type-compact-size', value: '13px' },
  { name: '--type-label-size', value: '12px' },
  { name: '--type-control-size', value: '16px', note: '15px below 768px' },
  { name: '--type-kpi-size', value: 'var(--type-page-title-size)' },
  { name: '--type-table-header-size', value: 'var(--type-label-size)' },
  { name: '--type-caption-size', value: 'var(--type-label-size)' },
  { name: '--type-button-size', value: 'var(--type-control-size)' },
];

export const RADIUS_TOKENS: MeasureToken[] = [
  { name: '--radius-bar', value: '4px' },
  { name: '--radius-control-compact', value: '8px' },
  { name: '--radius-control', value: '12px' },
  { name: '--radius-module', value: '16px' },
  { name: '--radius-navigation', value: '18px' },
  { name: '--radius-card', value: '20px' },
  { name: '--radius-shell', value: '22px' },
  { name: '--radius-large', value: '24px' },
  { name: '--radius-sheet', value: 'var(--radius-large)' },
  { name: '--radius-pill', value: '999px' },
  { name: '--radius', value: 'var(--radius-control-compact)', note: 'Legacy alias' },
  { name: '--radius-lg', value: 'var(--radius-control)', note: 'Legacy alias' },
];

export const BORDER_TOKENS: MeasureToken[] = [
  { name: '--border-width', value: '1px' },
  { name: '--color-border', value: 'rgba(18, 22, 20, 0.10) / rgba(255, 255, 255, 0.10)' },
  { name: '--color-border-strong', value: 'rgba(18, 22, 20, 0.18) / rgba(255, 255, 255, 0.18)' },
];

export const SPACE_TOKENS: MeasureToken[] = [
  { name: '--space-1', value: '4px' },
  { name: '--space-2', value: '8px' },
  { name: '--space-3', value: '12px' },
  { name: '--space-4', value: '16px' },
  { name: '--space-5', value: '20px' },
  { name: '--space-6', value: '24px' },
  { name: '--space-8', value: '32px' },
  { name: '--space-10', value: '40px' },
];

export const SHADOW_TOKENS: ColorToken[] = [
  { name: '--shadow-card', group: 'misc', light: 'none', dark: '0 2px 14px rgba(0, 0, 0, 0.45)', note: 'Desktop light adds soft shadow ≥768px.' },
  { name: '--shadow-card-hover', group: 'misc', light: 'none', dark: '0 10px 28px rgba(0, 0, 0, 0.55)' },
  { name: '--shadow-overlay', group: 'misc', light: '0 16px 40px rgba(18, 22, 20, 0.12), 0 2px 8px rgba(18, 22, 20, 0.06)', dark: '0 18px 48px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.5)' },
  { name: '--shadow-popover', group: 'misc', light: '0 12px 32px rgba(18, 22, 20, 0.10), 0 2px 8px rgba(18, 22, 20, 0.05)', dark: '0 14px 36px rgba(0, 0, 0, 0.65), 0 2px 8px rgba(0, 0, 0, 0.45)' },
  { name: '--shadow-toast', group: 'misc', light: '0 14px 38px rgba(0, 0, 0, 0.16)', dark: '0 14px 38px rgba(0, 0, 0, 0.6)' },
  { name: '--shadow-slider', group: 'misc', light: '0 2px 7px rgba(0, 0, 0, 0.22)', dark: '0 2px 8px rgba(0, 0, 0, 0.5)' },
];

export const FINDINGS: Finding[] = [
  {
    severity: 'warning',
    title: 'No named primitive color scale',
    detail: 'app/design-tokens.css inlines hex/rgba into semantic tokens. There is no gray-100 / brand-500 layer to remap in Figma yet — export treats literals as extracted primitives.',
  },
  {
    severity: 'warning',
    title: 'Desktop light page color diverges',
    detail: '--color-page is #f4f3f7 by default, but ≥768px :root:not([data-theme="dark"]) sets #f4f4f4. Light panels and mobile keep the lavender-gray page tint.',
  },
  {
    severity: 'warning',
    title: 'Missing dark overrides',
    detail: '--color-brand-fill, --color-unread, --color-media, and --color-on-negative have no [data-theme="dark"] literals, so they keep the light values.',
  },
  {
    severity: 'warning',
    title: 'Near-duplicate category hues',
    detail: 'Maintenance / management / utilities appear as both --color-category-* and --chart-series-* / --chart-expense-* with slightly different hex values (e.g. #e27613 vs #e07a12 vs #d97706).',
  },
  {
    severity: 'info',
    title: 'Legacy alias layers',
    detail: '--theme-*, --bg-*, --text-*, --positive/--negative, and --accent all alias --color-* / --chart-*. Prefer semantic --color-* when refining in Figma.',
  },
  {
    severity: 'info',
    title: 'Hardcoded overlays outside tokens',
    detail: 'Modal/sheet backdrops still use raw rgba(0,0,0,.45–.52) in app-foundations.css and workspace-common.css instead of --color-overlay.',
  },
  {
    severity: 'info',
    title: 'Hardcoded slider thumb in Improve',
    detail: 'property-workspace-foundations.css sets dark range thumbs to #f5f5f5 instead of --color-slider-thumb.',
  },
  {
    severity: 'info',
    title: 'One-off type and radius sizes',
    detail: 'Several components use raw font-size (11px, 11.5px, 15px, 17px, 20px, 26px) or border-radius (3px, 6px, 15px, 28px) instead of type/radius tokens.',
  },
  {
    severity: 'info',
    title: 'Vacant badge semantics differ by surface',
    detail: 'Portfolio vacant uses negative; unit-page vacant uses warning. Documented in the Status badges lab section.',
  },
  {
    severity: 'info',
    title: 'Theme-color meta not tokenized',
    detail: 'app/layout.tsx viewport themeColor uses #ffffff / #000000, not --color-page / --color-surface.',
  },
];

export function buildFigmaExport() {
  const primitives = buildPrimitiveSwatches();
  return {
    meta: {
      name: 'AM Properties',
      source: 'app/design-tokens.css',
      note: 'Existing tokens only. Semantic --color-* is the source of truth; primitives are extracted literals for Figma import.',
      modes: ['light', 'dark'] as ThemeMode[],
      fontFamily: 'Inter',
    },
    collections: {
      'Color / Semantic': Object.fromEntries(
        SEMANTIC_COLORS.map((token) => [
          token.name.replace(/^--/, ''),
          {
            type: 'COLOR',
            group: token.group,
            valuesByMode: { light: token.light, dark: token.dark },
            note: token.note,
          },
        ])
      ),
      'Color / Extracted primitives': Object.fromEntries(
        primitives.map((swatch) => [
          swatch.id,
          {
            type: 'COLOR',
            valuesByMode: {
              ...(swatch.light ? { light: swatch.light } : {}),
              ...(swatch.dark ? { dark: swatch.dark } : {}),
            },
            usedBy: swatch.usedBy,
          },
        ])
      ),
      'Color / Aliases': Object.fromEntries(
        ALIAS_COLORS.map((alias) => [
          alias.name.replace(/^--/, ''),
          { type: 'ALIAS', resolvesTo: alias.resolvesTo.replace(/^--/, '') },
        ])
      ),
      Typography: Object.fromEntries(
        TYPE_MEASURES.map((token) => [
          token.name.replace(/^--/, ''),
          { type: token.name.includes('weight') || token.name.includes('family') ? 'STRING' : 'FLOAT', value: token.value, note: token.note },
        ])
      ),
      Radius: Object.fromEntries(
        RADIUS_TOKENS.map((token) => [
          token.name.replace(/^--/, ''),
          { type: 'FLOAT', value: token.value, note: token.note },
        ])
      ),
      Border: Object.fromEntries(
        BORDER_TOKENS.map((token) => [
          token.name.replace(/^--/, ''),
          { type: token.name.includes('color') ? 'COLOR' : 'FLOAT', value: token.value },
        ])
      ),
      Space: Object.fromEntries(
        SPACE_TOKENS.map((token) => [
          token.name.replace(/^--/, ''),
          { type: 'FLOAT', value: token.value },
        ])
      ),
      Shadow: Object.fromEntries(
        SHADOW_TOKENS.map((token) => [
          token.name.replace(/^--/, ''),
          { type: 'STRING', valuesByMode: { light: token.light, dark: token.dark }, note: token.note },
        ])
      ),
    },
    findings: FINDINGS,
  };
}
