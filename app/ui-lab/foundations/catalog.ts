/**
 * Catalog of the production design-token system in app/design-tokens.css (Color / Typography / Layout V2 applied).
 * Values mirror the stylesheet — V1 snapshots live under foundations/archive/.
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

/** Named role in the existing type scale — values copied from design-tokens.css only. */
export type TypeScaleRole = {
  role: string;
  sizeToken: string;
  lineToken: string;
  weightToken: string;
  size: string;
  line: string;
  weight: string;
  mobileSize?: string;
  kind: 'literal' | 'alias';
  aliasesTo?: string;
  note?: string;
  sample: string;
};

export type TypeTokenRow = {
  name: string;
  value: string;
  resolvesTo?: string;
  mobileValue?: string;
  group: 'family' | 'tracking' | 'size' | 'line' | 'weight' | 'composite' | 'alias';
  note?: string;
};

export type HardcodedTypeSize = {
  value: string;
  count: number;
  examples: string[];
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

/** Semantic color tokens — production Color V2 values from app/design-tokens.css. */
export const SEMANTIC_COLORS: ColorToken[] = [
  {
    "name": "--color-page",
    "group": "background-surface",
    "light": "#FFFFFF",
    "dark": "#101012"
  },
  {
    "name": "--color-surface",
    "group": "background-surface",
    "light": "#FFFFFF",
    "dark": "#18181B"
  },
  {
    "name": "--color-surface-subtle",
    "group": "background-surface",
    "light": "#FAFAFA",
    "dark": "#202023"
  },
  {
    "name": "--color-surface-hover",
    "group": "background-surface",
    "light": "#F4F4F5",
    "dark": "#27272A"
  },
  {
    "name": "--color-surface-raised",
    "group": "background-surface",
    "light": "#FFFFFF",
    "dark": "#202023"
  },
  {
    "name": "--color-input",
    "group": "background-surface",
    "light": "#FAFAFA",
    "dark": "#101012"
  },
  {
    "name": "--color-media",
    "group": "background-surface",
    "light": "#FFFFFF",
    "dark": "#18181B",
    "note": "Dark uses surface (neutral.900), not inherited white."
  },
  {
    "name": "--color-skeleton",
    "group": "background-surface",
    "light": "#E4E4E7",
    "dark": "#27272A"
  },
  {
    "name": "--color-skeleton-edge",
    "group": "background-surface",
    "light": "#F4F4F5",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-overlay",
    "group": "background-surface",
    "light": "rgba(9, 9, 11, 0.48)",
    "dark": "rgba(0, 0, 0, 0.66)"
  },
  {
    "name": "--color-text-primary",
    "group": "text",
    "light": "#101012",
    "dark": "#FAFAFA"
  },
  {
    "name": "--color-text-secondary",
    "group": "text",
    "light": "#52525B",
    "dark": "#A1A1AA"
  },
  {
    "name": "--color-text-muted",
    "group": "text",
    "light": "#71717A",
    "dark": "#A1A1AA"
  },
  {
    "name": "--color-text-inverse",
    "group": "text",
    "light": "#FFFFFF",
    "dark": "#101012"
  },
  {
    "name": "--color-link",
    "group": "text",
    "light": "#27272A",
    "dark": "#E4E4E7"
  },
  {
    "name": "--color-border",
    "group": "border",
    "light": "#E4E4E7",
    "dark": "#27272A"
  },
  {
    "name": "--color-border-strong",
    "group": "border",
    "light": "#D4D4D8",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-hover",
    "group": "interactive",
    "light": "var(--color-surface-hover)",
    "dark": "var(--color-surface-hover)",
    "note": "Alias of --color-surface-hover in both modes."
  },
  {
    "name": "--color-hover-control",
    "group": "interactive",
    "light": "#FAFAFA",
    "dark": "#27272A"
  },
  {
    "name": "--color-active",
    "group": "interactive",
    "light": "#E4E4E7",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-active-text",
    "group": "interactive",
    "light": "#101012",
    "dark": "#FAFAFA"
  },
  {
    "name": "--color-action",
    "group": "interactive",
    "light": "#000000",
    "dark": "#FFFFFF"
  },
  {
    "name": "--color-action-text",
    "group": "interactive",
    "light": "#FFFFFF",
    "dark": "#101012"
  },
  {
    "name": "--color-action-hover",
    "group": "interactive",
    "light": "#27272A",
    "dark": "#E4E4E7"
  },
  {
    "name": "--color-accent-soft",
    "group": "interactive",
    "light": "#F4F4F5",
    "dark": "#27272A"
  },
  {
    "name": "--color-slider-thumb",
    "group": "interactive",
    "light": "#FFFFFF",
    "dark": "#FAFAFA"
  },
  {
    "name": "--color-slider-thumb-border",
    "group": "interactive",
    "light": "#E4E4E7",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-slider-fill",
    "group": "interactive",
    "light": "#101012",
    "dark": "#FAFAFA"
  },
  {
    "name": "--color-slider-track",
    "group": "interactive",
    "light": "#D4D4D8",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-focus",
    "group": "interactive",
    "light": "#101012",
    "dark": "#FAFAFA",
    "note": "Neutral focus (was brand purple in V1)."
  },
  {
    "name": "--color-unread",
    "group": "interactive",
    "light": "#101012",
    "dark": "#FAFAFA"
  },
  {
    "name": "--color-positive",
    "group": "financial-status",
    "light": "#008542",
    "dark": "#00B85C"
  },
  {
    "name": "--color-on-positive",
    "group": "financial-status",
    "light": "#FFFFFF",
    "dark": "#04140C"
  },
  {
    "name": "--color-positive-soft",
    "group": "financial-status",
    "light": "#E6F6EE",
    "dark": "rgba(0, 184, 92, 0.16)"
  },
  {
    "name": "--color-positive-border",
    "group": "financial-status",
    "light": "#8FD4B0",
    "dark": "rgba(0, 184, 92, 0.40)"
  },
  {
    "name": "--color-negative",
    "group": "financial-status",
    "light": "#D92D20",
    "dark": "#FF453A"
  },
  {
    "name": "--color-on-negative",
    "group": "financial-status",
    "light": "#FFFFFF",
    "dark": "#1A0504"
  },
  {
    "name": "--color-negative-soft",
    "group": "financial-status",
    "light": "#FCEBEA",
    "dark": "rgba(255, 69, 58, 0.16)"
  },
  {
    "name": "--color-negative-border",
    "group": "financial-status",
    "light": "#F5B4AF",
    "dark": "rgba(255, 69, 58, 0.40)"
  },
  {
    "name": "--color-warning",
    "group": "financial-status",
    "light": "#92600A",
    "dark": "#D99B16"
  },
  {
    "name": "--color-warning-soft",
    "group": "financial-status",
    "light": "#F8F1E6",
    "dark": "rgba(217, 155, 22, 0.16)"
  },
  {
    "name": "--color-warning-border",
    "group": "financial-status",
    "light": "#E8C98A",
    "dark": "rgba(217, 155, 22, 0.40)"
  },
  {
    "name": "--color-information",
    "group": "financial-status",
    "light": "#2563EB",
    "dark": "#60A5FA"
  },
  {
    "name": "--color-brand",
    "group": "brand",
    "light": "#000000",
    "dark": "#FFFFFF",
    "note": "Neutral alias until a brand accent exists."
  },
  {
    "name": "--color-brand-strong",
    "group": "brand",
    "light": "#18181B",
    "dark": "#F4F4F5"
  },
  {
    "name": "--color-brand-soft",
    "group": "brand",
    "light": "#F4F4F5",
    "dark": "#27272A"
  },
  {
    "name": "--color-brand-border",
    "group": "brand",
    "light": "#D4D4D8",
    "dark": "#3F3F46"
  },
  {
    "name": "--color-brand-fill",
    "group": "brand",
    "light": "#A1A1AA",
    "dark": "#52525B"
  },
  {
    "name": "--color-on-brand",
    "group": "brand",
    "light": "#FFFFFF",
    "dark": "#101012"
  },
  {
    "name": "--chart-income",
    "group": "chart",
    "light": "#008542",
    "dark": "#00B85C"
  },
  {
    "name": "--chart-expense",
    "group": "chart",
    "light": "#71717A",
    "dark": "#A1A1AA"
  },
  {
    "name": "--chart-expense-muted",
    "group": "chart",
    "light": "#A1A1AA",
    "dark": "#71717A"
  },
  {
    "name": "--chart-muted",
    "group": "chart",
    "light": "#D4D4D8",
    "dark": "#3F3F46"
  },
  {
    "name": "--chart-quiet",
    "group": "chart",
    "light": "#F4F4F5",
    "dark": "#202023"
  },
  {
    "name": "--chart-comparison",
    "group": "chart",
    "light": "var(--chart-muted)",
    "dark": "var(--chart-muted)"
  },
  {
    "name": "--chart-grid",
    "group": "chart",
    "light": "rgba(24, 24, 27, 0.08)",
    "dark": "rgba(255, 255, 255, 0.08)"
  },
  {
    "name": "--chart-zero",
    "group": "chart",
    "light": "var(--color-border-strong)",
    "dark": "var(--color-border-strong)"
  },
  {
    "name": "--chart-guide",
    "group": "chart",
    "light": "var(--color-text-primary)",
    "dark": "var(--color-text-primary)"
  },
  {
    "name": "--chart-axis",
    "group": "chart",
    "light": "var(--color-text-muted)",
    "dark": "var(--color-text-muted)"
  },
  {
    "name": "--chart-tooltip-surface",
    "group": "chart",
    "light": "var(--color-surface)",
    "dark": "var(--color-surface)"
  },
  {
    "name": "--chart-tooltip-border",
    "group": "chart",
    "light": "var(--color-border)",
    "dark": "var(--color-border)"
  },
  {
    "name": "--chart-category-neutral",
    "group": "chart",
    "light": "#52525B",
    "dark": "#A1A1AA"
  },
  {
    "name": "--chart-series-uncategorized",
    "group": "chart",
    "light": "#B45309",
    "dark": "#FDBA74"
  },
  {
    "name": "--chart-series-track",
    "group": "chart",
    "light": "#F4F4F5",
    "dark": "#27272A"
  },
  {
    "name": "--chart-series-maintenance",
    "group": "chart",
    "light": "#C2410C",
    "dark": "#FB923C"
  },
  {
    "name": "--chart-series-management",
    "group": "chart",
    "light": "#4F46E5",
    "dark": "#A5B4FC"
  },
  {
    "name": "--chart-series-utilities",
    "group": "chart",
    "light": "#0E7490",
    "dark": "#67E8F9"
  },
  {
    "name": "--chart-series-insurance",
    "group": "chart",
    "light": "#3730A3",
    "dark": "#C7D2FE"
  },
  {
    "name": "--chart-series-taxes",
    "group": "chart",
    "light": "#A16207",
    "dark": "#FCD34D"
  },
  {
    "name": "--chart-series-legal",
    "group": "chart",
    "light": "#6D28D9",
    "dark": "#DDD6FE"
  },
  {
    "name": "--chart-series-leasing",
    "group": "chart",
    "light": "#047857",
    "dark": "#6EE7B7"
  },
  {
    "name": "--chart-expense-maintenance",
    "group": "chart",
    "light": "#C2410C",
    "dark": "#FB923C"
  },
  {
    "name": "--chart-expense-management",
    "group": "chart",
    "light": "#4F46E5",
    "dark": "#A5B4FC"
  },
  {
    "name": "--chart-expense-utilities",
    "group": "chart",
    "light": "#0E7490",
    "dark": "#67E8F9"
  },
  {
    "name": "--chart-expense-other",
    "group": "chart",
    "light": "#52525B",
    "dark": "#A1A1AA"
  },
  {
    "name": "--chart-expense-uncategorized",
    "group": "chart",
    "light": "#B45309",
    "dark": "#FDBA74"
  },
  {
    "name": "--color-category-maintenance",
    "group": "category",
    "light": "#C2410C",
    "dark": "#FB923C"
  },
  {
    "name": "--color-category-management",
    "group": "category",
    "light": "#4F46E5",
    "dark": "#A5B4FC"
  },
  {
    "name": "--color-category-mortgage",
    "group": "category",
    "light": "#1D4ED8",
    "dark": "#93C5FD"
  },
  {
    "name": "--color-category-utilities",
    "group": "category",
    "light": "#0E7490",
    "dark": "#67E8F9"
  },
  {
    "name": "--color-category-insurance",
    "group": "category",
    "light": "#3730A3",
    "dark": "#C7D2FE"
  },
  {
    "name": "--color-category-taxes",
    "group": "category",
    "light": "#A16207",
    "dark": "#FCD34D"
  },
  {
    "name": "--color-category-capex",
    "group": "category",
    "light": "#9D174D",
    "dark": "#F9A8D4"
  },
  {
    "name": "--color-category-legal",
    "group": "category",
    "light": "#6D28D9",
    "dark": "#DDD6FE"
  },
  {
    "name": "--color-category-review",
    "group": "category",
    "light": "#854D0E",
    "dark": "#FACC15"
  },
  {
    "name": "--color-category-leasing",
    "group": "category",
    "light": "#047857",
    "dark": "#6EE7B7"
  },
  {
    "name": "--color-category-uncategorized",
    "group": "category",
    "light": "#B45309",
    "dark": "#FDBA74"
  },
  {
    "name": "--color-category-other",
    "group": "category",
    "light": "#52525B",
    "dark": "#A1A1AA"
  }
];

/**
 * Unique literal color values extracted from semantic token definitions.
 * Production Color V2 also keeps a named primitive scale in UI Lab foundations/v2/system.ts
 * (NEUTRAL / STATUS / CATEGORY) — these extracted swatches remain useful for Figma import.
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
  { name: '--category-leasing', resolvesTo: '--color-category-leasing' },
  { name: '--category-uncategorized', resolvesTo: '--color-category-uncategorized' },
  { name: '--category-other', resolvesTo: '--color-category-other' },
  { name: '--category-neutral', resolvesTo: '--chart-category-neutral' },
];

export const TYPE_STYLES: TypeStyle[] = [
  {
    "name": "Display",
    "size": "--type-display-size",
    "line": "--type-display-line",
    "weight": "--weight-semibold",
    "sample": "Display 56 / 60"
  },
  {
    "name": "Page title",
    "size": "--type-page-title-size",
    "line": "--type-page-title-line",
    "weight": "--weight-semibold",
    "sample": "Page title"
  },
  {
    "name": "Section title",
    "size": "--type-section-title-size",
    "line": "--type-section-title-line",
    "weight": "--weight-semibold",
    "sample": "Section title"
  },
  {
    "name": "Card title",
    "size": "--type-card-title-size",
    "line": "--type-card-title-line",
    "weight": "--weight-semibold",
    "sample": "Card title"
  },
  {
    "name": "Body",
    "size": "--type-body-size",
    "line": "--type-body-line",
    "weight": "--weight-regular",
    "sample": "Body copy for longer reading."
  },
  {
    "name": "Small",
    "size": "--type-small-size",
    "line": "--type-small-line",
    "weight": "--weight-regular",
    "sample": "Small supporting text."
  },
  {
    "name": "Compact",
    "size": "--type-compact-size",
    "line": "--type-compact-line",
    "weight": "--weight-regular",
    "sample": "Compact → Small Regular."
  },
  {
    "name": "Label",
    "size": "--type-label-size",
    "line": "--type-label-line",
    "weight": "--weight-regular",
    "sample": "Label / caption"
  },
  {
    "name": "Control",
    "size": "--type-control-size",
    "line": "--type-control-line",
    "weight": "--type-control-weight",
    "sample": "Control label"
  },
  {
    "name": "KPI",
    "size": "--type-kpi-size",
    "line": "--type-kpi-line",
    "weight": "--type-kpi-weight",
    "sample": "$12,450"
  },
  {
    "name": "Financial small",
    "size": "--type-financial-small-size",
    "line": "--type-financial-small-line",
    "weight": "--weight-semibold",
    "sample": "$2,480"
  }
];

/** Named roles with declared size / line / weight — production Typography V2. */
export const TYPE_SCALE: TypeScaleRole[] = [
  {
    "role": "Display",
    "sizeToken": "--type-display-size",
    "lineToken": "--type-display-line",
    "weightToken": "--weight-semibold",
    "size": "56px",
    "line": "60px",
    "weight": "600",
    "mobileSize": "44px",
    "kind": "literal",
    "note": "Tracking: --tracking-tight-4 (−0.04em). Mobile ≤767px → 44 / 47.",
    "sample": "Display"
  },
  {
    "role": "Page title",
    "sizeToken": "--type-page-title-size",
    "lineToken": "--type-page-title-line",
    "weightToken": "--weight-semibold",
    "size": "32px",
    "line": "38px",
    "weight": "600",
    "mobileSize": "28px",
    "kind": "literal",
    "note": "Tracking: --tracking-tight-3. Was 36px in V1.",
    "sample": "Page title"
  },
  {
    "role": "Section title",
    "sizeToken": "--type-section-title-size",
    "lineToken": "--type-section-title-line",
    "weightToken": "--weight-semibold",
    "size": "24px",
    "line": "30px",
    "weight": "600",
    "kind": "literal",
    "note": "Tracking: --tracking-tight-2. No mobile size override.",
    "sample": "Section title"
  },
  {
    "role": "Card title",
    "sizeToken": "--type-card-title-size",
    "lineToken": "--type-card-title-line",
    "weightToken": "--weight-semibold",
    "size": "18px",
    "line": "24px",
    "weight": "600",
    "kind": "literal",
    "note": "Tracking: --tracking-tight-1.",
    "sample": "Card title"
  },
  {
    "role": "Body",
    "sizeToken": "--type-body-size",
    "lineToken": "--type-body-line",
    "weightToken": "--weight-regular",
    "size": "16px",
    "line": "24px",
    "weight": "400",
    "kind": "literal",
    "note": "Tracking: --tracking-normal. Same size/line as Control.",
    "sample": "Body copy for longer reading."
  },
  {
    "role": "Control",
    "sizeToken": "--type-control-size",
    "lineToken": "--type-control-line",
    "weightToken": "--type-control-weight",
    "size": "16px",
    "line": "24px",
    "weight": "500",
    "kind": "literal",
    "note": "Body Medium — absorbs former 15px mobile control override.",
    "sample": "Control / button"
  },
  {
    "role": "Small",
    "sizeToken": "--type-small-size",
    "lineToken": "--type-small-line",
    "weightToken": "--weight-regular",
    "size": "14px",
    "line": "20px",
    "weight": "400",
    "kind": "literal",
    "note": "Absorbs Compact (13px) from V1.",
    "sample": "Small supporting text."
  },
  {
    "role": "Compact",
    "sizeToken": "--type-compact-size",
    "lineToken": "--type-compact-line",
    "weightToken": "--weight-regular",
    "size": "14px",
    "line": "20px",
    "weight": "400",
    "kind": "alias",
    "aliasesTo": "--type-small-*",
    "note": "Absorbed into Small Regular (Typography V2).",
    "sample": "Compact UI text."
  },
  {
    "role": "Label",
    "sizeToken": "--type-label-size",
    "lineToken": "--type-label-line",
    "weightToken": "--weight-regular",
    "size": "12px",
    "line": "16px",
    "weight": "400",
    "kind": "literal",
    "note": "Caption and table-header alias this size/line.",
    "sample": "Label / meta"
  },
  {
    "role": "KPI",
    "sizeToken": "--type-kpi-size",
    "lineToken": "--type-kpi-line",
    "weightToken": "--type-kpi-weight",
    "size": "36px",
    "line": "40px",
    "weight": "600",
    "mobileSize": "32px",
    "kind": "literal",
    "note": "Financial Large — distinct from page title. Tracking: --tracking-tight-3.",
    "sample": "$12,450"
  },
  {
    "role": "Financial small",
    "sizeToken": "--type-financial-small-size",
    "lineToken": "--type-financial-small-line",
    "weightToken": "--weight-semibold",
    "size": "24px",
    "line": "28px",
    "weight": "600",
    "kind": "literal",
    "note": "Tracking: --tracking-tight-2. Secondary financial emphasis.",
    "sample": "$2,480"
  },
  {
    "role": "Button",
    "sizeToken": "--type-button-size",
    "lineToken": "--type-button-line",
    "weightToken": "--type-button-weight",
    "size": "16px",
    "line": "24px",
    "weight": "500",
    "kind": "alias",
    "aliasesTo": "--type-control-*",
    "note": "Aliases control size/line/weight.",
    "sample": "Button label"
  },
  {
    "role": "Caption",
    "sizeToken": "--type-caption-size",
    "lineToken": "--type-caption-line",
    "weightToken": "--weight-regular",
    "size": "12px",
    "line": "16px",
    "weight": "400",
    "kind": "alias",
    "aliasesTo": "--type-label-*",
    "sample": "Caption"
  },
  {
    "role": "Table header",
    "sizeToken": "--type-table-header-size",
    "lineToken": "--type-table-header-line",
    "weightToken": "--weight-medium",
    "size": "12px",
    "line": "16px",
    "weight": "500",
    "kind": "alias",
    "aliasesTo": "--type-label-*",
    "note": "Alias of label size/line; medium weight.",
    "sample": "Table header"
  }
];

export const TYPE_TOKENS: TypeTokenRow[] = [
  {
    "name": "--font-family-primary",
    "value": "Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
    "group": "family"
  },
  {
    "name": "--tracking-tight-4",
    "value": "-0.04em",
    "group": "tracking",
    "note": "Display tracking."
  },
  {
    "name": "--tracking-tight-3",
    "value": "-0.03em",
    "group": "tracking",
    "note": "Page title / KPI tracking."
  },
  {
    "name": "--tracking-tight-2",
    "value": "-0.02em",
    "group": "tracking",
    "note": "Section / financial-small tracking."
  },
  {
    "name": "--tracking-tight-1",
    "value": "-0.01em",
    "group": "tracking",
    "note": "Card title tracking."
  },
  {
    "name": "--tracking-normal",
    "value": "0em",
    "group": "tracking"
  },
  {
    "name": "--type-display-size",
    "value": "56px",
    "mobileValue": "44px",
    "group": "size"
  },
  {
    "name": "--type-page-title-size",
    "value": "32px",
    "mobileValue": "28px",
    "group": "size"
  },
  {
    "name": "--type-section-title-size",
    "value": "24px",
    "group": "size"
  },
  {
    "name": "--type-card-title-size",
    "value": "18px",
    "group": "size"
  },
  {
    "name": "--type-body-size",
    "value": "16px",
    "group": "size",
    "note": "Matches --type-control-size."
  },
  {
    "name": "--type-control-size",
    "value": "16px",
    "group": "size",
    "note": "No separate mobile 15px step in V2."
  },
  {
    "name": "--type-small-size",
    "value": "14px",
    "group": "size"
  },
  {
    "name": "--type-compact-size",
    "value": "var(--type-small-size)",
    "resolvesTo": "14px",
    "group": "size",
    "note": "Absorbed into small."
  },
  {
    "name": "--type-label-size",
    "value": "12px",
    "group": "size"
  },
  {
    "name": "--type-kpi-size",
    "value": "36px",
    "mobileValue": "32px",
    "group": "size"
  },
  {
    "name": "--type-financial-small-size",
    "value": "24px",
    "group": "size"
  },
  {
    "name": "--type-display-line",
    "value": "60px",
    "mobileValue": "47px",
    "group": "line"
  },
  {
    "name": "--type-page-title-line",
    "value": "38px",
    "mobileValue": "33px",
    "group": "line"
  },
  {
    "name": "--type-section-title-line",
    "value": "30px",
    "group": "line"
  },
  {
    "name": "--type-card-title-line",
    "value": "24px",
    "group": "line"
  },
  {
    "name": "--type-body-line",
    "value": "24px",
    "group": "line",
    "note": "Matches control line."
  },
  {
    "name": "--type-control-line",
    "value": "24px",
    "group": "line"
  },
  {
    "name": "--type-small-line",
    "value": "20px",
    "group": "line"
  },
  {
    "name": "--type-compact-line",
    "value": "var(--type-small-line)",
    "resolvesTo": "20px",
    "group": "line"
  },
  {
    "name": "--type-label-line",
    "value": "16px",
    "group": "line"
  },
  {
    "name": "--type-kpi-line",
    "value": "40px",
    "mobileValue": "36px",
    "group": "line"
  },
  {
    "name": "--type-financial-small-line",
    "value": "28px",
    "group": "line"
  },
  {
    "name": "--type-display-tracking",
    "value": "var(--tracking-tight-4)",
    "resolvesTo": "-0.04em",
    "group": "tracking"
  },
  {
    "name": "--type-page-title-tracking",
    "value": "var(--tracking-tight-3)",
    "resolvesTo": "-0.03em",
    "group": "tracking"
  },
  {
    "name": "--type-section-title-tracking",
    "value": "var(--tracking-tight-2)",
    "resolvesTo": "-0.02em",
    "group": "tracking"
  },
  {
    "name": "--type-card-title-tracking",
    "value": "var(--tracking-tight-1)",
    "resolvesTo": "-0.01em",
    "group": "tracking"
  },
  {
    "name": "--type-body-tracking",
    "value": "var(--tracking-normal)",
    "resolvesTo": "0em",
    "group": "tracking"
  },
  {
    "name": "--type-small-tracking",
    "value": "var(--tracking-normal)",
    "resolvesTo": "0em",
    "group": "tracking"
  },
  {
    "name": "--type-label-tracking",
    "value": "var(--tracking-normal)",
    "resolvesTo": "0em",
    "group": "tracking"
  },
  {
    "name": "--type-kpi-tracking",
    "value": "var(--tracking-tight-3)",
    "resolvesTo": "-0.03em",
    "group": "tracking"
  },
  {
    "name": "--type-financial-small-tracking",
    "value": "var(--tracking-tight-2)",
    "resolvesTo": "-0.02em",
    "group": "tracking"
  },
  {
    "name": "--weight-regular",
    "value": "400",
    "group": "weight"
  },
  {
    "name": "--weight-medium",
    "value": "500",
    "group": "weight"
  },
  {
    "name": "--weight-semibold",
    "value": "600",
    "group": "weight"
  },
  {
    "name": "--weight-bold",
    "value": "700",
    "group": "weight"
  },
  {
    "name": "--type-control-weight",
    "value": "var(--weight-medium)",
    "resolvesTo": "500",
    "group": "weight"
  },
  {
    "name": "--type-control-weight-strong",
    "value": "var(--weight-semibold)",
    "resolvesTo": "600",
    "group": "weight"
  },
  {
    "name": "--type-button-weight",
    "value": "var(--type-control-weight)",
    "resolvesTo": "500",
    "group": "weight",
    "note": "Alias chain → control → medium."
  },
  {
    "name": "--type-kpi-weight",
    "value": "var(--weight-semibold)",
    "resolvesTo": "600",
    "group": "weight"
  },
  {
    "name": "--font-button",
    "value": "var(--type-button-weight) var(--type-button-size)/var(--type-button-line) var(--font-family-primary)",
    "resolvesTo": "500 16px/24px Inter…",
    "group": "composite"
  },
  {
    "name": "--font-button-strong",
    "value": "var(--type-control-weight-strong) var(--type-button-size)/var(--type-button-line) var(--font-family-primary)",
    "resolvesTo": "600 16px/24px Inter…",
    "group": "composite"
  },
  {
    "name": "--font-body",
    "value": "var(--weight-regular) var(--type-body-size)/var(--type-body-line) var(--font-family-primary)",
    "resolvesTo": "400 16px/24px Inter…",
    "group": "composite"
  },
  {
    "name": "--font-small",
    "value": "var(--weight-regular) var(--type-small-size)/var(--type-small-line) var(--font-family-primary)",
    "resolvesTo": "400 14px/20px Inter…",
    "group": "composite"
  },
  {
    "name": "--font-label",
    "value": "var(--weight-regular) var(--type-label-size)/var(--type-label-line) var(--font-family-primary)",
    "resolvesTo": "400 12px/16px Inter…",
    "group": "composite"
  },
  {
    "name": "--font-compact",
    "value": "var(--weight-regular) var(--type-compact-size)/var(--type-compact-line) var(--font-family-primary)",
    "resolvesTo": "400 14px/20px Inter…",
    "group": "composite",
    "note": "Resolves to Small Regular."
  },
  {
    "name": "--type-button-size",
    "value": "var(--type-control-size)",
    "resolvesTo": "16px",
    "group": "alias"
  },
  {
    "name": "--type-button-line",
    "value": "var(--type-control-line)",
    "resolvesTo": "24px",
    "group": "alias"
  },
  {
    "name": "--type-caption-size",
    "value": "var(--type-label-size)",
    "resolvesTo": "12px",
    "group": "alias"
  },
  {
    "name": "--type-caption-line",
    "value": "var(--type-label-line)",
    "resolvesTo": "16px",
    "group": "alias"
  },
  {
    "name": "--type-table-header-size",
    "value": "var(--type-label-size)",
    "resolvesTo": "12px",
    "group": "alias"
  },
  {
    "name": "--type-table-header-line",
    "value": "var(--type-label-line)",
    "resolvesTo": "16px",
    "group": "alias"
  }
];

/** Kept for Foundations JSON export / legacy measure list. */
export const TYPE_MEASURES: MeasureToken[] = TYPE_TOKENS.map((token) => ({
  name: token.name,
  value: token.value,
  note: [token.resolvesTo ? `→ ${token.resolvesTo}` : null, token.mobileValue ? `Mobile ${token.mobileValue}` : null, token.note]
    .filter(Boolean)
    .join(' · ') || undefined,
}));

/** Hardcoded font-size literals found outside tokens (app + components, excl. ui-lab). */
export const HARDCODED_TYPE_SIZES: HardcodedTypeSize[] = [
  {
    "value": "10px",
    "count": 5,
    "examples": [
      ".eyebrow",
      ".chart-legend",
      ".unit-status",
      ".bottom-nav-count",
      "workspace mobile override"
    ]
  },
  {
    "value": "11px",
    "count": 5,
    "examples": [
      ".nav-count",
      ".review-check small",
      ".utility-property-head span",
      "origin-breakdown / property overrides"
    ]
  },
  {
    "value": "11.5px",
    "count": 1,
    "examples": [
      ".property-subnav button (mobile)"
    ]
  },
  {
    "value": "17px",
    "count": 3,
    "examples": [
      ".property-panel-head h2",
      ".property-preview-identity strong",
      ".utility-card-type"
    ]
  },
  {
    "value": "20px",
    "count": 2,
    "examples": [
      ".utility-property-head h2",
      ".utility-detail-provider"
    ]
  },
  {
    "value": "26px",
    "count": 1,
    "examples": [
      ".workspace-modal-head h2"
    ]
  }
];

/** Letter-spacing is tokenized in Typography V2 — roles map to --tracking-*. */
export const LETTER_SPACING_USAGE: { value: string; count: number; roleHint: string }[] = [
  {
    "value": "-0.04em",
    "count": 1,
    "roleHint": "--tracking-tight-4 · Display"
  },
  {
    "value": "-0.03em",
    "count": 2,
    "roleHint": "--tracking-tight-3 · Page title / KPI"
  },
  {
    "value": "-0.02em",
    "count": 2,
    "roleHint": "--tracking-tight-2 · Section / financial-small"
  },
  {
    "value": "-0.01em",
    "count": 1,
    "roleHint": "--tracking-tight-1 · Card title"
  },
  {
    "value": "0em",
    "count": 4,
    "roleHint": "--tracking-normal · Body / Small / Label / Control"
  }
];

export const TYPE_FINDINGS: Finding[] = [
  {
    "severity": "info",
    "title": "Typography V2 is production Current",
    "detail": "Page title 32/38, absolute px line-heights, tracking tokens, Compact → Small, and Financial Small are live in app/design-tokens.css. V1 scale is archived."
  },
  {
    "severity": "info",
    "title": "Tracking tokens exist",
    "detail": "--tracking-tight-4…1 and --tracking-normal are defined; role-level --type-*-tracking aliases them. Product CSS may still have residual ad-hoc tracking until call sites migrate fully."
  },
  {
    "severity": "info",
    "title": "Compact aliases Small",
    "detail": "--type-compact-* resolves to --type-small-*. Prefer Small Regular in new work."
  },
  {
    "severity": "info",
    "title": "KPI is distinct from page title",
    "detail": "KPI (Financial Large) is 36/40 with its own tokens — no longer an alias of page title (32/38)."
  },
  {
    "severity": "info",
    "title": "Hardcoded sizes outside the scale",
    "detail": "Product CSS may still use 10, 11, 11.5, 17, 20, 26px. Closest tokens: label (12), small (14), card (18), section (24), page (32)."
  },
  {
    "severity": "info",
    "title": "Alias roles remain",
    "detail": "Button → Control; Caption / Table header → Label; Compact → Small. Useful as roles, not extra measures."
  }
];

export const RADIUS_TOKENS: MeasureToken[] = [
  {
    "name": "--radius-none",
    "value": "0"
  },
  {
    "name": "--radius-bar",
    "value": "4px",
    "note": "sm — charts / checkboxes"
  },
  {
    "name": "--radius-control-compact",
    "value": "8px",
    "note": "md — inputs"
  },
  {
    "name": "--radius-control",
    "value": "12px",
    "note": "lg — cards / dropdowns"
  },
  {
    "name": "--radius-module",
    "value": "12px",
    "note": "→ lg"
  },
  {
    "name": "--radius-navigation",
    "value": "12px",
    "note": "consolidated to lg"
  },
  {
    "name": "--radius-card",
    "value": "12px",
    "note": "→ lg"
  },
  {
    "name": "--radius-shell",
    "value": "12px",
    "note": "consolidated to lg"
  },
  {
    "name": "--radius-popover",
    "value": "16px",
    "note": "xl — popovers"
  },
  {
    "name": "--radius-large",
    "value": "24px",
    "note": "2xl — modals"
  },
  {
    "name": "--radius-sheet",
    "value": "var(--radius-large)"
  },
  {
    "name": "--radius-pill",
    "value": "999px"
  },
  {
    "name": "--radius",
    "value": "var(--radius-control-compact)",
    "note": "Legacy alias"
  },
  {
    "name": "--radius-lg",
    "value": "var(--radius-control)",
    "note": "Legacy alias"
  }
];

export const BORDER_TOKENS: MeasureToken[] = [
  {
    "name": "--border-width",
    "value": "1px"
  },
  {
    "name": "--focus-outline-width",
    "value": "2px"
  },
  {
    "name": "--focus-outline-offset",
    "value": "2px"
  },
  {
    "name": "--color-border",
    "value": "#E4E4E7 / #27272A"
  },
  {
    "name": "--color-border-strong",
    "value": "#D4D4D8 / #3F3F46"
  }
];

export const SPACE_TOKENS: MeasureToken[] = [
  {
    "name": "--space-0",
    "value": "2px",
    "note": "optical only"
  },
  {
    "name": "--space-1",
    "value": "4px"
  },
  {
    "name": "--space-2",
    "value": "8px"
  },
  {
    "name": "--space-3",
    "value": "12px"
  },
  {
    "name": "--space-4",
    "value": "16px"
  },
  {
    "name": "--space-5",
    "value": "20px"
  },
  {
    "name": "--space-6",
    "value": "24px"
  },
  {
    "name": "--space-8",
    "value": "32px"
  },
  {
    "name": "--space-10",
    "value": "40px"
  },
  {
    "name": "--space-12",
    "value": "48px"
  },
  {
    "name": "--space-16",
    "value": "64px"
  },
  {
    "name": "--space-20",
    "value": "80px"
  },
  {
    "name": "--space-page-desktop",
    "value": "var(--space-8)",
    "note": "32px"
  },
  {
    "name": "--space-page-mobile",
    "value": "var(--space-4)",
    "note": "16px"
  }
];

export const SHADOW_TOKENS: ColorToken[] = [
  {
    "name": "--shadow-none",
    "group": "misc",
    "light": "none",
    "dark": "none",
    "note": "Default for cards."
  },
  {
    "name": "--shadow-sm",
    "group": "misc",
    "light": "0 1px 3px rgba(0, 0, 0, 0.10)",
    "dark": "0 1px 3px rgba(0, 0, 0, 0.30)"
  },
  {
    "name": "--shadow-md",
    "group": "misc",
    "light": "0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)",
    "dark": "0 4px 16px rgba(0, 0, 0, 0.35), 0 1px 4px rgba(0, 0, 0, 0.20)"
  },
  {
    "name": "--shadow-lg",
    "group": "misc",
    "light": "0 16px 48px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)",
    "dark": "0 16px 48px rgba(0, 0, 0, 0.50), 0 4px 12px rgba(0, 0, 0, 0.25)"
  },
  {
    "name": "--shadow-card",
    "group": "misc",
    "light": "var(--shadow-none)",
    "dark": "var(--shadow-none)",
    "note": "Maps to none."
  },
  {
    "name": "--shadow-card-hover",
    "group": "misc",
    "light": "var(--shadow-none)",
    "dark": "var(--shadow-none)"
  },
  {
    "name": "--shadow-overlay",
    "group": "misc",
    "light": "var(--shadow-lg)",
    "dark": "var(--shadow-lg)"
  },
  {
    "name": "--shadow-popover",
    "group": "misc",
    "light": "var(--shadow-md)",
    "dark": "var(--shadow-md)"
  },
  {
    "name": "--shadow-toast",
    "group": "misc",
    "light": "var(--shadow-lg)",
    "dark": "var(--shadow-lg)"
  },
  {
    "name": "--shadow-slider",
    "group": "misc",
    "light": "var(--shadow-sm)",
    "dark": "var(--shadow-sm)"
  }
];

export const FINDINGS: Finding[] = [
  {
    "severity": "info",
    "title": "Color V2 is production Current",
    "detail": "Neutral brand, white page, shared category family (including leasing / uncategorized / other), and status hues are live in app/design-tokens.css. Purple-brand V1 is archived."
  },
  {
    "severity": "info",
    "title": "Named primitives live beside semantics",
    "detail": "UI Lab foundations/v2/system.ts holds NEUTRAL / STATUS / CATEGORY primitives that resolveSemantic uses. Production CSS still inlines hex into --color-* (no --neutral-100 CSS vars yet)."
  },
  {
    "severity": "info",
    "title": "Legacy alias layers",
    "detail": "--theme-*, --bg-*, --text-*, --positive/--negative, and --accent all alias --color-* / --chart-*. Prefer semantic --color-* when refining in Figma."
  },
  {
    "severity": "info",
    "title": "Category family is unified",
    "detail": "--color-category-* and --chart-series-* / --chart-expense-* share the same V2 hues (no near-duplicate hex drift from V1)."
  },
  {
    "severity": "info",
    "title": "Hardcoded overlays outside tokens",
    "detail": "Modal/sheet backdrops may still use raw rgba in app CSS instead of --color-overlay — absorb when touching those surfaces."
  },
  {
    "severity": "info",
    "title": "Vacant badge semantics differ by surface",
    "detail": "Portfolio vacant uses negative; unit-page vacant uses warning. Documented in the Status badges lab section."
  }
];

/**
 * Dedicated typography export for Figma text-style review.
 * Existing tokens + audit only — does not invent a simplified scale.
 */
export function buildTypographyExport() {
  const byGroup = (group: TypeTokenRow['group']) =>
    Object.fromEntries(
      TYPE_TOKENS.filter((token) => token.group === group).map((token) => [
        token.name.replace(/^--/, ''),
        {
          $type: group === 'family' || group === 'composite' ? 'string' : 'number',
          $value: token.value,
          ...(token.resolvesTo ? { resolvesTo: token.resolvesTo } : {}),
          ...(token.mobileValue ? { mobileValue: token.mobileValue } : {}),
          ...(token.note ? { $description: token.note } : {}),
        },
      ])
    );

  const semanticRoles = TYPE_SCALE.map((role) => ({
    name: role.role,
    kind: role.kind,
    // Shape suitable for reviewing as Figma text styles later (not yet simplified).
    textStyle: {
      fontFamily: 'Inter',
      fontSize: role.size,
      lineHeight: role.line,
      fontWeight: Number(role.weight),
      letterSpacing: null as string | null,
      mobileFontSize: role.mobileSize ?? null,
    },
    tokens: {
      size: role.sizeToken.replace(/^--/, ''),
      lineHeight: role.lineToken.replace(/^--/, ''),
      weight: role.weightToken.replace(/^--/, ''),
    },
    aliasesTo: role.aliasesTo ?? null,
    note: role.note ?? null,
    sample: role.sample,
  }));

  return {
    $name: 'AM Properties Typography (Current · production V2)',
    $description:
      'Production Typography V2 — page 32/38, tracking tokens, Compact→Small, Financial Small. UI Lab sync only; productionChanged false for this catalog PR.',
    $instructions: [
      '1. Import semanticRoles as Figma text styles (Inter).',
      '2. Map letterSpacing.usage / --tracking-* into Figma tracking.',
      '3. Prefer Small over Compact; Button aliases Control.',
      '4. V1 scale is under /ui-lab/design-tokens-archive-typography-v1.json.',
    ],
    meta: {
      source: 'app/design-tokens.css',
      auditedSurfaces: ['app/', 'components/'],
      productionChanged: false,
      letterSpacingTokenized: true,
      fontFamilyPrimary: 'Inter',
      mobileBreakpoint: 'max-width: 767px',
    },
    fontFamily: byGroup('family'),
    sizes: byGroup('size'),
    lineHeights: byGroup('line'),
    weights: byGroup('weight'),
    composites: byGroup('composite'),
    aliases: byGroup('alias'),
    semanticRoles,
    letterSpacing: {
      tokenized: true,
      note: 'Role tracking uses --tracking-tight-* / --tracking-normal via --type-*-tracking.',
      usage: LETTER_SPACING_USAGE,
    },
    hardcoded: {
      fontSizes: HARDCODED_TYPE_SIZES,
      note: 'Raw font-size literals outside --type-* tokens (excl. ui-lab). Line-height and tracking bypasses are summarized in findings.',
    },
    inconsistencies: TYPE_FINDINGS,
    mobileOverrides: {
      'type-display-size': { desktop: '56px', mobile: '44px' },
      'type-display-line': { desktop: '60px', mobile: '47px' },
      'type-page-title-size': { desktop: '32px', mobile: '28px' },
      'type-page-title-line': { desktop: '38px', mobile: '33px' },
      'type-kpi-size': { desktop: '36px', mobile: '32px' },
      'type-kpi-line': { desktop: '40px', mobile: '36px' },
      note: 'Control no longer drops to 15px on mobile in Typography V2.',
    },
  };
}

export function buildFigmaExport() {
  const primitives = buildPrimitiveSwatches();
  return {
    meta: {
      name: 'AM Properties',
      source: 'app/design-tokens.css',
      note: 'Production Color V2. Semantic --color-* is the source of truth; primitives are extracted literals plus foundations/v2/system.ts NEUTRAL/STATUS/CATEGORY.',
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
      Typography: {
        scale: TYPE_SCALE.map((role) => ({
          role: role.role,
          sizeToken: role.sizeToken.replace(/^--/, ''),
          lineToken: role.lineToken.replace(/^--/, ''),
          weightToken: role.weightToken.replace(/^--/, ''),
          size: role.size,
          line: role.line,
          weight: role.weight,
          mobileSize: role.mobileSize,
          kind: role.kind,
          aliasesTo: role.aliasesTo,
          note: role.note,
        })),
        tokens: Object.fromEntries(
          TYPE_TOKENS.map((token) => [
            token.name.replace(/^--/, ''),
            {
              type: token.group === 'family' || token.group === 'composite' ? 'STRING' : 'FLOAT',
              group: token.group,
              value: token.value,
              resolvesTo: token.resolvesTo,
              mobileValue: token.mobileValue,
              note: token.note,
            },
          ])
        ),
        letterSpacing: {
          tokenized: true,
          usage: LETTER_SPACING_USAGE,
        },
        hardcodedSizes: HARDCODED_TYPE_SIZES,
        findings: TYPE_FINDINGS,
      },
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
