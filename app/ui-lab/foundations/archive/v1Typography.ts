/**
 * Frozen Typography V1 — archived after Typography V2 landed in production.
 * Snapshot of pre-V2 type scale (page 36px, compact 13px, no tracking tokens).
 */

import type { Finding, HardcodedTypeSize, TypeScaleRole, TypeTokenRow } from '../catalog';

export const V1_TYPE_SCALE: TypeScaleRole[] = [
  {
    "role": "Display",
    "sizeToken": "--type-display-size",
    "lineToken": "--type-display-line",
    "weightToken": "--weight-semibold",
    "size": "56px",
    "line": "1.07",
    "weight": "600",
    "mobileSize": "44px",
    "kind": "literal",
    "note": "Mobile override ≤767px. Specimens often pair with bold (700) and negative tracking in CSS.",
    "sample": "Display"
  },
  {
    "role": "Page title",
    "sizeToken": "--type-page-title-size",
    "lineToken": "--type-page-title-line",
    "weightToken": "--weight-semibold",
    "size": "36px",
    "line": "1.2",
    "weight": "600",
    "mobileSize": "32px",
    "kind": "literal",
    "note": "Mobile override ≤767px.",
    "sample": "Page title"
  },
  {
    "role": "Section title",
    "sizeToken": "--type-section-title-size",
    "lineToken": "--type-section-title-line",
    "weightToken": "--weight-semibold",
    "size": "24px",
    "line": "1.25",
    "weight": "600",
    "mobileSize": "22px",
    "kind": "literal",
    "note": "Mobile override ≤767px.",
    "sample": "Section title"
  },
  {
    "role": "Card title",
    "sizeToken": "--type-card-title-size",
    "lineToken": "--type-card-title-line",
    "weightToken": "--weight-semibold",
    "size": "18px",
    "line": "1.35",
    "weight": "600",
    "kind": "literal",
    "sample": "Card title"
  },
  {
    "role": "Body",
    "sizeToken": "--type-body-size",
    "lineToken": "--type-body-line",
    "weightToken": "--weight-regular",
    "size": "16px",
    "line": "1.5",
    "weight": "400",
    "kind": "literal",
    "note": "Same size/line as Control (16px / 1.5).",
    "sample": "Body copy for longer reading."
  },
  {
    "role": "Control",
    "sizeToken": "--type-control-size",
    "lineToken": "--type-control-line",
    "weightToken": "--type-control-weight",
    "size": "16px",
    "line": "1.5",
    "weight": "500",
    "mobileSize": "15px",
    "kind": "literal",
    "note": "Same size/line as Body; weight medium. Mobile size 15px (not on a named step). Button aliases this.",
    "sample": "Control / button"
  },
  {
    "role": "Small",
    "sizeToken": "--type-small-size",
    "lineToken": "--type-small-line",
    "weightToken": "--weight-regular",
    "size": "14px",
    "line": "1.45",
    "weight": "400",
    "kind": "literal",
    "sample": "Small supporting text."
  },
  {
    "role": "Compact",
    "sizeToken": "--type-compact-size",
    "lineToken": "--type-compact-line",
    "weightToken": "--weight-regular",
    "size": "13px",
    "line": "1.4",
    "weight": "400",
    "kind": "literal",
    "note": "Only non-integer gap between 12 and 14 on the scale.",
    "sample": "Compact UI text."
  },
  {
    "role": "Label",
    "sizeToken": "--type-label-size",
    "lineToken": "--type-label-line",
    "weightToken": "--weight-regular",
    "size": "12px",
    "line": "1.35",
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
    "line": "1.2",
    "weight": "600",
    "mobileSize": "32px",
    "kind": "alias",
    "aliasesTo": "--type-page-title-* + --weight-semibold",
    "note": "Pure alias of page title size/line + semibold. Used on dashboard operating metrics.",
    "sample": "$12,450"
  },
  {
    "role": "Button",
    "sizeToken": "--type-button-size",
    "lineToken": "--type-button-line",
    "weightToken": "--type-button-weight",
    "size": "16px",
    "line": "1.5",
    "weight": "500",
    "mobileSize": "15px",
    "kind": "alias",
    "aliasesTo": "--type-control-*",
    "note": "Aliases control size/line/weight. Also exposed as --font-button / --font-button-strong.",
    "sample": "Button label"
  },
  {
    "role": "Caption",
    "sizeToken": "--type-caption-size",
    "lineToken": "--type-caption-line",
    "weightToken": "--weight-regular",
    "size": "12px",
    "line": "1.35",
    "weight": "400",
    "kind": "alias",
    "aliasesTo": "--type-label-*",
    "note": "Alias of label. Sparse usage (e.g. property workspace caption).",
    "sample": "Caption"
  },
  {
    "role": "Table header",
    "sizeToken": "--type-table-header-size",
    "lineToken": "--type-table-header-line",
    "weightToken": "--weight-medium",
    "size": "12px",
    "line": "1.35",
    "weight": "500",
    "kind": "alias",
    "aliasesTo": "--type-label-*",
    "note": "Alias of label size/line; globals.css pairs with medium weight + 0.5px tracking.",
    "sample": "Table header"
  }
];

export const V1_TYPE_TOKENS: TypeTokenRow[] = [
  {
    "name": "--font-family-primary",
    "value": "Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
    "group": "family"
  },
  {
    "name": "--type-display-size",
    "value": "56px",
    "mobileValue": "44px",
    "group": "size"
  },
  {
    "name": "--type-page-title-size",
    "value": "36px",
    "mobileValue": "32px",
    "group": "size"
  },
  {
    "name": "--type-section-title-size",
    "value": "24px",
    "mobileValue": "22px",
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
    "note": "Matches --type-control-size on desktop."
  },
  {
    "name": "--type-control-size",
    "value": "16px",
    "mobileValue": "15px",
    "group": "size",
    "note": "15px is only used here — not a named scale step."
  },
  {
    "name": "--type-small-size",
    "value": "14px",
    "group": "size"
  },
  {
    "name": "--type-compact-size",
    "value": "13px",
    "group": "size"
  },
  {
    "name": "--type-label-size",
    "value": "12px",
    "group": "size"
  },
  {
    "name": "--type-display-line",
    "value": "1.07",
    "group": "line"
  },
  {
    "name": "--type-page-title-line",
    "value": "1.2",
    "group": "line"
  },
  {
    "name": "--type-section-title-line",
    "value": "1.25",
    "group": "line"
  },
  {
    "name": "--type-card-title-line",
    "value": "1.35",
    "group": "line",
    "note": "Same unitless value as label line."
  },
  {
    "name": "--type-body-line",
    "value": "1.5",
    "group": "line",
    "note": "Matches control line."
  },
  {
    "name": "--type-control-line",
    "value": "1.5",
    "group": "line"
  },
  {
    "name": "--type-small-line",
    "value": "1.45",
    "group": "line"
  },
  {
    "name": "--type-compact-line",
    "value": "1.4",
    "group": "line"
  },
  {
    "name": "--type-label-line",
    "value": "1.35",
    "group": "line"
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
    "resolvesTo": "500 16px/1.5 Inter…",
    "group": "composite"
  },
  {
    "name": "--font-button-strong",
    "value": "var(--type-control-weight-strong) var(--type-button-size)/var(--type-button-line) var(--font-family-primary)",
    "resolvesTo": "600 16px/1.5 Inter…",
    "group": "composite"
  },
  {
    "name": "--font-body",
    "value": "var(--weight-regular) var(--type-body-size)/var(--type-body-line) var(--font-family-primary)",
    "resolvesTo": "400 16px/1.5 Inter…",
    "group": "composite"
  },
  {
    "name": "--font-small",
    "value": "var(--weight-regular) var(--type-small-size)/var(--type-small-line) var(--font-family-primary)",
    "resolvesTo": "400 14px/1.45 Inter…",
    "group": "composite"
  },
  {
    "name": "--font-label",
    "value": "var(--weight-regular) var(--type-label-size)/var(--type-label-line) var(--font-family-primary)",
    "resolvesTo": "400 12px/1.35 Inter…",
    "group": "composite"
  },
  {
    "name": "--font-compact",
    "value": "var(--weight-regular) var(--type-compact-size)/var(--type-compact-line) var(--font-family-primary)",
    "resolvesTo": "400 13px/1.4 Inter…",
    "group": "composite",
    "note": "Defined but rarely referenced vs raw --type-compact-* properties."
  },
  {
    "name": "--type-kpi-size",
    "value": "var(--type-page-title-size)",
    "resolvesTo": "36px (32px mobile)",
    "group": "alias"
  },
  {
    "name": "--type-kpi-line",
    "value": "var(--type-page-title-line)",
    "resolvesTo": "1.2",
    "group": "alias"
  },
  {
    "name": "--type-button-size",
    "value": "var(--type-control-size)",
    "resolvesTo": "16px (15px mobile)",
    "group": "alias"
  },
  {
    "name": "--type-button-line",
    "value": "var(--type-control-line)",
    "resolvesTo": "1.5",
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
    "resolvesTo": "1.35",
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
    "resolvesTo": "1.35",
    "group": "alias"
  }
];

export const V1_TYPE_FINDINGS: Finding[] = [
  {
    "severity": "warning",
    "title": "No letter-spacing tokens",
    "detail": "Tracking is entirely ad-hoc in component CSS (0, ±0.01–0.045em, 0.04–0.12em, plus 0.5px / 0.45px). Nothing in design-tokens.css defines tracking for display, title, or kicker roles."
  },
  {
    "severity": "warning",
    "title": "Redundant size aliases",
    "detail": "--type-kpi-* aliases page title; --type-button-* aliases control; --type-caption-* and --type-table-header-* alias label. Useful as roles, but they do not add distinct measures — easy to mistake for a longer scale in Figma."
  },
  {
    "severity": "warning",
    "title": "Body and control share 16 / 1.5",
    "detail": "--type-body-size/line and --type-control-size/line are identical on desktop (16px / 1.5). Control alone drops to 15px on mobile, so buttons diverge from body without a named 15px step."
  },
  {
    "severity": "info",
    "title": "Compact 13px is the only half-step",
    "detail": "Scale sizes: 56, 36, 24, 18, 16, 14, 13, 12 (+ mobile 44, 32, 22, 15). Compact sits between small and label; several surfaces skip it and hardcode 11px / 10px instead."
  },
  {
    "severity": "info",
    "title": "Hardcoded sizes outside the scale",
    "detail": "Product CSS still uses 10, 11, 11.5, 15, 17, 20, 26, 28px. Closest tokens would be label (12), compact (13), small (14), control mobile (15), card (18), section (24) — none match 10/11/17/20/26."
  },
  {
    "severity": "info",
    "title": "Line-height often bypassed",
    "detail": "Many components set raw line-height (1, 1.1, 1.15, 1.2, 1.4, or px like 14/18/20/26) instead of the matching --type-*-line token, even when font-size uses a token."
  },
  {
    "severity": "info",
    "title": "Composite --font-* coverage is uneven",
    "detail": "--font-button / --font-button-strong are widely used; --font-body / --font-small / --font-label appear mainly in ledger; --font-compact is barely referenced. Display, page title, section, card, and KPI have no composite shorthand."
  },
  {
    "severity": "info",
    "title": "Weight tokens exist; roles hardcode pairings",
    "detail": "Four weights (400–700) are tokenized. Named roles do not own a default weight in CSS variables except control/button/KPI. Specimens assume semibold for titles, but call sites mix medium / semibold / bold freely."
  }
];

export const V1_HARDCODED_TYPE_SIZES: HardcodedTypeSize[] = [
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
    "value": "12px",
    "count": 1,
    "examples": [
      "raw 12px still appears beside --type-label-size"
    ]
  },
  {
    "value": "15px",
    "count": 2,
    "examples": [
      "app-foundations mobile nav !important (also the control mobile token)"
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
  },
  {
    "value": "28px",
    "count": 1,
    "examples": [
      ".workspace-modal-close"
    ]
  }
];

export const V1_LETTER_SPACING_USAGE: { value: string; count: number; roleHint: string }[] = [
  {
    "value": "0",
    "count": 10,
    "roleHint": "Explicit reset on buttons, titles, labels"
  },
  {
    "value": "0.08em",
    "count": 6,
    "roleHint": "Uppercase kickers / section labels"
  },
  {
    "value": "-0.035em",
    "count": 4,
    "roleHint": "Page titles / large values"
  },
  {
    "value": "-0.025em",
    "count": 4,
    "roleHint": "Section titles"
  },
  {
    "value": "-0.03em",
    "count": 5,
    "roleHint": "Landing / transaction heroes"
  },
  {
    "value": "-0.02em",
    "count": 3,
    "roleHint": "Shell / expense labels"
  },
  {
    "value": "-0.045em",
    "count": 1,
    "roleHint": "Display KPI (.pulse-earned-value)"
  },
  {
    "value": "-0.04em",
    "count": 1,
    "roleHint": "Dashboard operating large value"
  },
  {
    "value": "0.04em",
    "count": 2,
    "roleHint": "Uppercase landing / upcoming date"
  },
  {
    "value": "0.12em",
    "count": 1,
    "roleHint": "Utilities property eyebrow"
  },
  {
    "value": "0.5px",
    "count": 2,
    "roleHint": "globals.css table header tracking (px, not em)"
  },
  {
    "value": "0.45px",
    "count": 1,
    "roleHint": "workspace-common mobile override"
  },
  {
    "value": "-0.015em / -0.012em / -0.01em",
    "count": 4,
    "roleHint": "One-off title tightening"
  }
];

export function buildArchiveTypographyExport() {
  return {
    $name: 'AM Properties Typography V1 (archive)',
    $description:
      'Frozen Typography V1 — page title 36px, compact 13px, unitless line-heights, no tracking tokens. Superseded by production Typography V2.',
    $instructions: [
      '1. Prefer /ui-lab/design-tokens-typography.json for Current (production Typography V2).',
      '2. This archive is historical reference only.',
    ],
    meta: {
      version: 'v1',
      status: 'archive',
      source: 'UI Lab snapshot · pre Typography V2 production apply',
      productionChanged: false,
      letterSpacingTokenized: false,
      fontFamilyPrimary: 'Inter',
      supersededBy: '/ui-lab/design-tokens-typography.json',
    },
    semanticRoles: V1_TYPE_SCALE,
    tokens: V1_TYPE_TOKENS,
    letterSpacing: { tokenized: false, usage: V1_LETTER_SPACING_USAGE },
    hardcoded: { fontSizes: V1_HARDCODED_TYPE_SIZES },
    inconsistencies: V1_TYPE_FINDINGS,
  };
}
