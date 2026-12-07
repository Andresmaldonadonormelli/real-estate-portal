/**
 * Frozen Color V1 — archived after Color V2 landed in production.
 * Snapshot of pre-V2 semantic colors from UI Lab Current (lavender page, purple brand).
 * Do not edit to match production; this is historical.
 */

import type { ColorToken, Finding } from '../catalog';

export const V1_SEMANTIC_COLORS: ColorToken[] = [
  {
    "name": "--color-page",
    "group": "background-surface",
    "light": "#f4f3f7",
    "dark": "#0c0b10",
    "note": "Desktop light (≥768px) overrides :root to #f4f4f4 when not dark."
  },
  {
    "name": "--color-surface",
    "group": "background-surface",
    "light": "#ffffff",
    "dark": "#16141c"
  },
  {
    "name": "--color-surface-subtle",
    "group": "background-surface",
    "light": "#f3f3f5",
    "dark": "#1e1e22"
  },
  {
    "name": "--color-surface-hover",
    "group": "background-surface",
    "light": "#ececee",
    "dark": "#2a2a2e"
  },
  {
    "name": "--color-surface-raised",
    "group": "background-surface",
    "light": "#ffffff",
    "dark": "#1c1c20"
  },
  {
    "name": "--color-input",
    "group": "background-surface",
    "light": "#f6f6f7",
    "dark": "#141416"
  },
  {
    "name": "--color-media",
    "group": "background-surface",
    "light": "#ffffff",
    "dark": "#ffffff",
    "note": "No dark override — inherits light value."
  },
  {
    "name": "--color-skeleton",
    "group": "background-surface",
    "light": "#e8eaec",
    "dark": "#1a1d1b"
  },
  {
    "name": "--color-skeleton-edge",
    "group": "background-surface",
    "light": "#f2f3f4",
    "dark": "#252927"
  },
  {
    "name": "--color-overlay",
    "group": "background-surface",
    "light": "rgba(9, 12, 10, 0.48)",
    "dark": "rgba(0, 0, 0, 0.66)"
  },
  {
    "name": "--color-text-primary",
    "group": "text",
    "light": "#171918",
    "dark": "#f4f5f3"
  },
  {
    "name": "--color-text-secondary",
    "group": "text",
    "light": "#68706c",
    "dark": "#aeb5b1"
  },
  {
    "name": "--color-text-muted",
    "group": "text",
    "light": "#929995",
    "dark": "#7f8782"
  },
  {
    "name": "--color-text-inverse",
    "group": "text",
    "light": "#ffffff",
    "dark": "#101210"
  },
  {
    "name": "--color-link",
    "group": "text",
    "light": "#353633",
    "dark": "#e6e6e1"
  },
  {
    "name": "--color-border",
    "group": "border",
    "light": "rgba(18, 22, 20, 0.10)",
    "dark": "rgba(255, 255, 255, 0.10)"
  },
  {
    "name": "--color-border-strong",
    "group": "border",
    "light": "rgba(18, 22, 20, 0.18)",
    "dark": "rgba(255, 255, 255, 0.18)"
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
    "light": "#f6f8fa",
    "dark": "#2a2a2e"
  },
  {
    "name": "--color-active",
    "group": "interactive",
    "light": "#e6e6e9",
    "dark": "#2a2a2e"
  },
  {
    "name": "--color-active-text",
    "group": "interactive",
    "light": "#171918",
    "dark": "#f4f5f3"
  },
  {
    "name": "--color-action",
    "group": "interactive",
    "light": "#020202",
    "dark": "#f3f4f2"
  },
  {
    "name": "--color-action-text",
    "group": "interactive",
    "light": "#ffffff",
    "dark": "#101210"
  },
  {
    "name": "--color-action-hover",
    "group": "interactive",
    "light": "#242424",
    "dark": "#dfe3df"
  },
  {
    "name": "--color-accent-soft",
    "group": "interactive",
    "light": "#f0f0ed",
    "dark": "rgba(255, 255, 255, 0.075)"
  },
  {
    "name": "--color-slider-thumb",
    "group": "interactive",
    "light": "#ffffff",
    "dark": "#f7f7f7"
  },
  {
    "name": "--color-slider-thumb-border",
    "group": "interactive",
    "light": "rgba(0, 0, 0, 0.06)",
    "dark": "rgba(255, 255, 255, 0.08)"
  },
  {
    "name": "--color-slider-fill",
    "group": "interactive",
    "light": "#111312",
    "dark": "#f4f5f4"
  },
  {
    "name": "--color-slider-track",
    "group": "interactive",
    "light": "#cfd2d0",
    "dark": "#343837"
  },
  {
    "name": "--color-focus",
    "group": "interactive",
    "light": "var(--color-brand)",
    "dark": "var(--color-brand)",
    "note": "Alias of --color-brand; no separate dark literal."
  },
  {
    "name": "--color-unread",
    "group": "interactive",
    "light": "#af69fa",
    "dark": "#af69fa",
    "note": "No dark override — inherits light value."
  },
  {
    "name": "--color-positive",
    "group": "financial-status",
    "light": "#0e9a42",
    "dark": "#3dce74"
  },
  {
    "name": "--color-on-positive",
    "group": "financial-status",
    "light": "#ffffff",
    "dark": "#062412"
  },
  {
    "name": "--color-positive-soft",
    "group": "financial-status",
    "light": "#e7fbef",
    "dark": "rgba(61, 190, 106, 0.16)"
  },
  {
    "name": "--color-positive-border",
    "group": "financial-status",
    "light": "#9ee9b5",
    "dark": "rgba(61, 190, 106, 0.34)"
  },
  {
    "name": "--color-negative",
    "group": "financial-status",
    "light": "#ff6542",
    "dark": "#ff7d64"
  },
  {
    "name": "--color-on-negative",
    "group": "financial-status",
    "light": "#ffffff",
    "dark": "#ffffff",
    "note": "No dark override — inherits light value."
  },
  {
    "name": "--color-negative-soft",
    "group": "financial-status",
    "light": "#ffece7",
    "dark": "rgba(255, 101, 66, 0.16)"
  },
  {
    "name": "--color-negative-border",
    "group": "financial-status",
    "light": "#ffc4b6",
    "dark": "rgba(255, 125, 100, 0.40)"
  },
  {
    "name": "--color-warning",
    "group": "financial-status",
    "light": "#9a7600",
    "dark": "#eeba0b"
  },
  {
    "name": "--color-warning-soft",
    "group": "financial-status",
    "light": "#fbf5e0",
    "dark": "rgba(238, 186, 11, 0.14)"
  },
  {
    "name": "--color-warning-border",
    "group": "financial-status",
    "light": "#efd789",
    "dark": "rgba(238, 186, 11, 0.34)"
  },
  {
    "name": "--color-information",
    "group": "financial-status",
    "light": "#087cf0",
    "dark": "#c4b0ff"
  },
  {
    "name": "--color-brand",
    "group": "brand",
    "light": "#6b4fd4",
    "dark": "#c4b0ff"
  },
  {
    "name": "--color-brand-strong",
    "group": "brand",
    "light": "#5538c2",
    "dark": "#d6c8ff"
  },
  {
    "name": "--color-brand-soft",
    "group": "brand",
    "light": "#efe9fc",
    "dark": "rgba(186, 161, 247, 0.16)"
  },
  {
    "name": "--color-brand-border",
    "group": "brand",
    "light": "#d5c7f7",
    "dark": "rgba(186, 161, 247, 0.34)"
  },
  {
    "name": "--color-brand-fill",
    "group": "brand",
    "light": "#baa1f7",
    "dark": "#baa1f7",
    "note": "No dark override — inherits light value."
  },
  {
    "name": "--color-on-brand",
    "group": "brand",
    "light": "#ffffff",
    "dark": "#120c24"
  },
  {
    "name": "--chart-income",
    "group": "chart",
    "light": "#af69fa",
    "dark": "#c084fc"
  },
  {
    "name": "--chart-expense",
    "group": "chart",
    "light": "#8d8796",
    "dark": "#4d495c"
  },
  {
    "name": "--chart-expense-muted",
    "group": "chart",
    "light": "#8d8a94",
    "dark": "#8a8596"
  },
  {
    "name": "--chart-muted",
    "group": "chart",
    "light": "#c9c6d1",
    "dark": "#3a3742"
  },
  {
    "name": "--chart-quiet",
    "group": "chart",
    "light": "#f1f0f3",
    "dark": "#1e1c26"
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
    "light": "rgba(23, 25, 24, 0.07)",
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
    "light": "var(--color-text-secondary)",
    "dark": "var(--color-text-secondary)"
  },
  {
    "name": "--chart-tooltip-surface",
    "group": "chart",
    "light": "var(--color-page)",
    "dark": "var(--color-page)"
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
    "light": "#7d8480",
    "dark": "#8b928e"
  },
  {
    "name": "--chart-series-uncategorized",
    "group": "chart",
    "light": "#c9840a",
    "dark": "#f0c14a"
  },
  {
    "name": "--chart-series-track",
    "group": "chart",
    "light": "#ececee",
    "dark": "#2a2832"
  },
  {
    "name": "--chart-series-maintenance",
    "group": "chart",
    "light": "#d97706",
    "dark": "#f0a04a"
  },
  {
    "name": "--chart-series-management",
    "group": "chart",
    "light": "#7a45d6",
    "dark": "#c4a2ff"
  },
  {
    "name": "--chart-series-utilities",
    "group": "chart",
    "light": "#3b6fe0",
    "dark": "#8eb0ff"
  },
  {
    "name": "--chart-series-insurance",
    "group": "chart",
    "light": "#3d56d6",
    "dark": "#9aabff"
  },
  {
    "name": "--chart-series-taxes",
    "group": "chart",
    "light": "#c49214",
    "dark": "#f0c15a"
  },
  {
    "name": "--chart-series-legal",
    "group": "chart",
    "light": "#c44b86",
    "dark": "#f0a0c4"
  },
  {
    "name": "--chart-series-leasing",
    "group": "chart",
    "light": "#1f9a5c",
    "dark": "#6dcea0"
  },
  {
    "name": "--chart-expense-maintenance",
    "group": "chart",
    "light": "#e07a12",
    "dark": "#f0a04a"
  },
  {
    "name": "--chart-expense-management",
    "group": "chart",
    "light": "#7a45d6",
    "dark": "#c4a2ff"
  },
  {
    "name": "--chart-expense-utilities",
    "group": "chart",
    "light": "#3b6fe0",
    "dark": "#8eb0ff"
  },
  {
    "name": "--chart-expense-other",
    "group": "chart",
    "light": "#5e6872",
    "dark": "#b7b4bf"
  },
  {
    "name": "--chart-expense-uncategorized",
    "group": "chart",
    "light": "#c9840a",
    "dark": "#f0c14a"
  },
  {
    "name": "--color-category-maintenance",
    "group": "category",
    "light": "#e27613",
    "dark": "#ff9638"
  },
  {
    "name": "--color-category-management",
    "group": "category",
    "light": "#7c5bd6",
    "dark": "#9c79ff"
  },
  {
    "name": "--color-category-mortgage",
    "group": "category",
    "light": "#3f7ee8",
    "dark": "#69a0ff"
  },
  {
    "name": "--color-category-utilities",
    "group": "category",
    "light": "#1495af",
    "dark": "#3ac1dc"
  },
  {
    "name": "--color-category-insurance",
    "group": "category",
    "light": "#5869d6",
    "dark": "#8291ff"
  },
  {
    "name": "--color-category-taxes",
    "group": "category",
    "light": "#b98013",
    "dark": "#f3b447"
  },
  {
    "name": "--color-category-capex",
    "group": "category",
    "light": "#bd4c9d",
    "dark": "#ed74c8"
  },
  {
    "name": "--color-category-legal",
    "group": "category",
    "light": "#7659c7",
    "dark": "#a382ff"
  },
  {
    "name": "--color-category-review",
    "group": "category",
    "light": "#b88700",
    "dark": "#f4c84a"
  }
];

export const V1_COLOR_FINDINGS: Finding[] = [
  {
    "severity": "warning",
    "title": "No named primitive color scale",
    "detail": "app/design-tokens.css inlines hex/rgba into semantic tokens. There is no gray-100 / brand-500 layer to remap in Figma yet — export treats literals as extracted primitives."
  },
  {
    "severity": "warning",
    "title": "Desktop light page color diverges",
    "detail": "--color-page is #f4f3f7 by default, but ≥768px :root:not([data-theme=\"dark\"]) sets #f4f4f4. Light panels and mobile keep the lavender-gray page tint."
  },
  {
    "severity": "warning",
    "title": "Missing dark overrides",
    "detail": "--color-brand-fill, --color-unread, --color-media, and --color-on-negative have no [data-theme=\"dark\"] literals, so they keep the light values."
  },
  {
    "severity": "warning",
    "title": "Near-duplicate category hues",
    "detail": "Maintenance / management / utilities appear as both --color-category-* and --chart-series-* / --chart-expense-* with slightly different hex values (e.g. #e27613 vs #e07a12 vs #d97706)."
  },
  {
    "severity": "info",
    "title": "Legacy alias layers",
    "detail": "--theme-*, --bg-*, --text-*, --positive/--negative, and --accent all alias --color-* / --chart-*. Prefer semantic --color-* when refining in Figma."
  },
  {
    "severity": "info",
    "title": "Hardcoded overlays outside tokens",
    "detail": "Modal/sheet backdrops still use raw rgba(0,0,0,.45–.52) in app-foundations.css and workspace-common.css instead of --color-overlay."
  },
  {
    "severity": "info",
    "title": "Hardcoded slider thumb in Improve",
    "detail": "property-workspace-foundations.css sets dark range thumbs to #f5f5f5 instead of --color-slider-thumb."
  },
  {
    "severity": "info",
    "title": "Vacant badge semantics differ by surface",
    "detail": "Portfolio vacant uses negative; unit-page vacant uses warning. Documented in the Status badges lab section."
  },
  {
    "severity": "info",
    "title": "Theme-color meta not tokenized",
    "detail": "app/layout.tsx viewport themeColor uses #ffffff / #000000, not --color-page / --color-surface."
  }
];

export function buildArchiveColorsExport() {
  return {
    $name: 'AM Properties Colors V1 (archive)',
    $description:
      'Frozen Color V1 semantic tokens as they existed before Color V2 was applied to production. For reference only — Current uses production V2.',
    $instructions: [
      '1. Prefer /ui-lab/design-tokens.json for Current (production Color V2).',
      '2. This archive preserves lavender page, purple brand, and pre-V2 category/chart hues.',
      '3. Do not re-apply these values to production without an explicit design decision.',
    ],
    meta: {
      version: 'v1',
      status: 'archive',
      source: 'UI Lab snapshot · pre Color V2 production apply',
      productionChanged: false,
      supersededBy: '/ui-lab/design-tokens.json',
    },
    semanticColors: V1_SEMANTIC_COLORS,
    findings: V1_COLOR_FINDINGS,
  };
}
