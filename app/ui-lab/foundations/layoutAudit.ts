/**
 * Layout foundations — production Layout V2 (spacing, sizing, radius, borders, shadows).
 * Values mirror app/design-tokens.css. V1 snapshot lives in foundations/archive/v1Layout.ts.
 */

export type LayoutFinding = {
  severity: 'info' | 'warning';
  title: string;
  detail: string;
};

export type LayoutToken = {
  name: string;
  value: string;
  group: string;
  note?: string;
  light?: string;
  dark?: string;
  mobileValue?: string;
  resolvesTo?: string;
};

export type HardcodedHit = {
  value: string;
  count: number;
  examples: string[];
};

/** Spacing scale from design-tokens.css (Layout V2). */
export const LAYOUT_SPACE: LayoutToken[] = [
  { name: '--space-0', value: '2px', group: 'space', note: 'Optical only.' },
  { name: '--space-1', value: '4px', group: 'space' },
  { name: '--space-2', value: '8px', group: 'space' },
  { name: '--space-3', value: '12px', group: 'space' },
  { name: '--space-4', value: '16px', group: 'space', note: 'Mobile page padding alias.' },
  { name: '--space-5', value: '20px', group: 'space' },
  { name: '--space-6', value: '24px', group: 'space' },
  { name: '--space-8', value: '32px', group: 'space', note: 'Desktop page padding alias.' },
  { name: '--space-10', value: '40px', group: 'space' },
  { name: '--space-12', value: '48px', group: 'space' },
  { name: '--space-16', value: '64px', group: 'space' },
  { name: '--space-20', value: '80px', group: 'space' },
];

export const LAYOUT_SECTION_SPACE: LayoutToken[] = [
  { name: '--space-page-desktop', value: 'var(--space-8)', resolvesTo: '32px', group: 'section' },
  { name: '--space-page-mobile', value: 'var(--space-4)', resolvesTo: '16px', group: 'section' },
  { name: '--theme-section-padding', value: 'var(--space-5)', resolvesTo: '20px', group: 'section', note: 'Legacy theme alias for module padding.' },
  { name: '--theme-section-gap', value: 'var(--space-4)', resolvesTo: '16px', group: 'section' },
];

export const LAYOUT_CONTROL_HEIGHTS: LayoutToken[] = [
  { name: '--control-height-sm', value: '32px', group: 'control-height', note: 'Compact controls.' },
  { name: '--control-height-desktop', value: '40px', group: 'control-height' },
  { name: '--control-height-mobile', value: '48px', group: 'control-height' },
  {
    name: '--control-height',
    value: 'var(--control-height-desktop)',
    resolvesTo: '40px',
    mobileValue: '48px',
    group: 'control-height',
    note: 'Switches to mobile at ≤767px.',
  },
  {
    name: '--control-height-segment',
    value: 'var(--control-height-sm)',
    resolvesTo: '32px',
    mobileValue: '48px',
    group: 'control-height',
    note: 'Desktop uses sm (32); mobile overrides to 48px.',
  },
  { name: '--control-height-tab', value: 'var(--control-height-desktop)', resolvesTo: '40px', group: 'control-height' },
  { name: '--control-height-nav', value: '44px', group: 'control-height', note: 'Touch target aligned with --touch-min.' },
  { name: '--bar-height', value: '52px', group: 'control-height' },
  { name: '--table-row-sm', value: '40px', group: 'control-height' },
  { name: '--table-row-md', value: '48px', group: 'control-height' },
  { name: '--table-row-lg', value: '64px', group: 'control-height' },
  { name: '--touch-min', value: '44px', group: 'control-height' },
];

export const LAYOUT_ICON_SIZES: LayoutToken[] = [
  { name: '--icon-xs', value: '12px', group: 'icon' },
  { name: '--icon-sm', value: '16px', group: 'icon' },
  { name: '--icon-md', value: '20px', group: 'icon' },
  { name: '--icon-lg', value: '24px', group: 'icon' },
  { name: '--icon-xl', value: '32px', group: 'icon' },
  { name: '--icon-nav', value: 'var(--icon-lg)', resolvesTo: '24px', group: 'icon' },
  { name: '--icon-nav-mobile', value: 'var(--icon-lg)', resolvesTo: '24px', group: 'icon' },
];

export const LAYOUT_RADIUS: LayoutToken[] = [
  { name: '--radius-none', value: '0', group: 'radius' },
  { name: '--radius-bar', value: '4px', group: 'radius', note: 'sm — charts / checkboxes.' },
  { name: '--radius-control-compact', value: '8px', group: 'radius', note: 'md — inputs. Legacy --radius aliases this.' },
  { name: '--radius-control', value: '12px', group: 'radius', note: 'lg — cards / dropdowns. Legacy --radius-lg aliases this.' },
  { name: '--radius-module', value: '12px', group: 'radius', note: 'Remapped → lg.' },
  { name: '--radius-navigation', value: '12px', group: 'radius', note: 'Consolidated to lg.' },
  { name: '--radius-card', value: '12px', group: 'radius', note: 'Cards → lg.' },
  { name: '--radius-shell', value: '12px', group: 'radius', note: 'Consolidated to lg.' },
  { name: '--radius-popover', value: '16px', group: 'radius', note: 'xl — popovers.' },
  { name: '--radius-large', value: '24px', group: 'radius', note: '2xl — modals.' },
  { name: '--radius-sheet', value: 'var(--radius-large)', resolvesTo: '24px', group: 'radius', note: 'Alias of large.' },
  { name: '--radius-pill', value: '999px', group: 'radius' },
  { name: '--radius', value: 'var(--radius-control-compact)', resolvesTo: '8px', group: 'radius-alias', note: 'Legacy alias.' },
  { name: '--radius-lg', value: 'var(--radius-control)', resolvesTo: '12px', group: 'radius-alias', note: 'Legacy alias.' },
  { name: '--theme-shell-radius', value: 'var(--radius-shell)', resolvesTo: '12px', group: 'radius-alias' },
  { name: '--theme-module-radius', value: 'var(--radius-module)', resolvesTo: '12px', group: 'radius-alias' },
  { name: '--theme-control-radius', value: 'var(--radius-control-compact)', resolvesTo: '8px', group: 'radius-alias' },
  { name: '--theme-bar-radius', value: 'var(--radius-bar)', resolvesTo: '4px', group: 'radius-alias' },
  { name: '--theme-section-radius', value: 'var(--radius-module)', resolvesTo: '12px', group: 'radius-alias' },
];

export const LAYOUT_BORDERS: LayoutToken[] = [
  { name: '--border-width', value: '1px', group: 'border-width' },
  { name: '--focus-outline-width', value: '2px', group: 'focus' },
  { name: '--focus-outline-offset', value: '2px', group: 'focus' },
  {
    name: '--color-border',
    value: '#E4E4E7 / #27272A',
    light: '#E4E4E7',
    dark: '#27272A',
    group: 'border-color',
  },
  {
    name: '--color-border-strong',
    value: '#D4D4D8 / #3F3F46',
    light: '#D4D4D8',
    dark: '#3F3F46',
    group: 'border-color',
  },
  { name: '--border-color', value: 'var(--color-border)', resolvesTo: '--color-border', group: 'border-alias' },
  { name: '--border-strong', value: 'var(--color-border-strong)', resolvesTo: '--color-border-strong', group: 'border-alias' },
  { name: '--border-subtle', value: 'var(--color-border)', resolvesTo: '--color-border', group: 'border-alias', note: 'Same as --border-color — redundant alias.' },
  { name: '--color-focus', value: 'var(--color-brand)', group: 'focus', note: 'Neutral brand in Color V2.' },
  { name: '--focus-ring', value: 'var(--color-focus)', resolvesTo: '--color-brand', group: 'focus' },
  { name: '--theme-focus', value: 'var(--color-focus)', resolvesTo: '--color-brand', group: 'focus' },
];

export const LAYOUT_SHADOWS: LayoutToken[] = [
  {
    name: '--shadow-none',
    value: 'none',
    light: 'none',
    dark: 'none',
    group: 'shadow',
    note: 'Default for cards and page sections.',
  },
  {
    name: '--shadow-sm',
    value: 'subtle lift',
    light: '0 1px 3px rgba(0, 0, 0, 0.10)',
    dark: '0 1px 3px rgba(0, 0, 0, 0.30)',
    group: 'shadow',
  },
  {
    name: '--shadow-md',
    value: 'menus / popovers',
    light: '0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
    dark: '0 4px 16px rgba(0, 0, 0, 0.35), 0 1px 4px rgba(0, 0, 0, 0.20)',
    group: 'shadow',
  },
  {
    name: '--shadow-lg',
    value: 'modals / drawers / toasts',
    light: '0 16px 48px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)',
    dark: '0 16px 48px rgba(0, 0, 0, 0.50), 0 4px 12px rgba(0, 0, 0, 0.25)',
    group: 'shadow',
  },
  {
    name: '--shadow-card',
    value: 'var(--shadow-none)',
    resolvesTo: '--shadow-none',
    light: 'none',
    dark: 'none',
    group: 'shadow',
    note: 'Cards default to none (Layout V2).',
  },
  {
    name: '--shadow-card-hover',
    value: 'var(--shadow-none)',
    resolvesTo: '--shadow-none',
    light: 'none',
    dark: 'none',
    group: 'shadow',
  },
  {
    name: '--shadow-overlay',
    value: 'var(--shadow-lg)',
    resolvesTo: '--shadow-lg',
    light: '0 16px 48px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)',
    dark: '0 16px 48px rgba(0, 0, 0, 0.50), 0 4px 12px rgba(0, 0, 0, 0.25)',
    group: 'shadow',
  },
  {
    name: '--shadow-popover',
    value: 'var(--shadow-md)',
    resolvesTo: '--shadow-md',
    light: '0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
    dark: '0 4px 16px rgba(0, 0, 0, 0.35), 0 1px 4px rgba(0, 0, 0, 0.20)',
    group: 'shadow',
  },
  {
    name: '--shadow-toast',
    value: 'var(--shadow-lg)',
    resolvesTo: '--shadow-lg',
    light: '0 16px 48px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)',
    dark: '0 16px 48px rgba(0, 0, 0, 0.50), 0 4px 12px rgba(0, 0, 0, 0.25)',
    group: 'shadow',
  },
  {
    name: '--shadow-slider',
    value: 'var(--shadow-sm)',
    resolvesTo: '--shadow-sm',
    light: '0 1px 3px rgba(0, 0, 0, 0.10)',
    dark: '0 1px 3px rgba(0, 0, 0, 0.30)',
    group: 'shadow',
  },
  {
    name: '--card-shadow',
    value: 'var(--shadow-card)',
    resolvesTo: '--shadow-card',
    group: 'shadow-alias',
    note: 'Legacy alias.',
  },
  {
    name: '--theme-shadow-card',
    value: 'var(--shadow-card)',
    resolvesTo: '--shadow-card',
    group: 'shadow-alias',
  },
];

export const HARDCODED_SPACE: HardcodedHit[] = [
  { value: '1–2px', count: 40, examples: ['hairline gaps', 'icon nudges', 'chart offsets — prefer --space-0'] },
  { value: '3–7px', count: 20, examples: ['legacy margins between token steps'] },
  { value: '10–11px', count: 12, examples: ['insight/card padding fragments'] },
  { value: '14–15px', count: 15, examples: ['near --space-3 / --space-4'] },
  { value: '18px', count: 10, examples: ['gaps/padding beside --space-4/5'] },
  { value: '26–28px', count: 4, examples: ['.workspace-modal padding', 'misc — snap to space-6/8'] },
];

export const HARDCODED_RADIUS: HardcodedHit[] = [
  { value: '2px', count: 3, examples: ['.landing-legend i', 'chart ticks'] },
  { value: '3px', count: 3, examples: ['dashboard-operating bars', 'misc'] },
  { value: '6px', count: 4, examples: ['one-off chips/controls — snap to md (8)'] },
  { value: '15px / 18px / 20px / 22px', count: 8, examples: ['pre-V2 ladder leftovers in product CSS'] },
  { value: '28px', count: 2, examples: ['oversized pill-adjacent corners'] },
];

export const HARDCODED_SHADOWS: HardcodedHit[] = [
  { value: '0 1px 2px rgba(0,0,0,.08)', count: 1, examples: ['.segmented button.active — prefer --shadow-sm'] },
  { value: '0 6px 24px rgba(0,0,0,.055)', count: 1, examples: ['.action-center.card'] },
  { value: '0 24px 70px rgba(0,0,0,.22)', count: 1, examples: ['.workspace-modal — prefer --shadow-lg'] },
  { value: '0 -10px 30px / 24px', count: 2, examples: ['bottom nav / sheet lift'] },
  { value: 'focus ring via box-shadow', count: 3, examples: ['prefer outline 2px + --focus-outline-*'] },
];

export const HARDCODED_SIZING: HardcodedHit[] = [
  { value: '32px hit targets', count: 6, examples: ['matches --control-height-sm / under --touch-min'] },
  { value: '36px heights', count: 8, examples: ['between sm 32 and md 40 — snap to nearest'] },
  { value: '40px heights', count: 10, examples: ['matches --control-height-desktop but often hardcoded'] },
  { value: '44px heights', count: 20, examples: ['nav/touch — matches --touch-min / --control-height-nav'] },
  { value: '48px+ rows', count: 8, examples: ['mobile controls, ledger rows, property rows 64px'] },
  { value: 'Lucide size={14|16|18}', count: 30, examples: ['Prefer --icon-xs/sm/md (12/16/20)'] },
];

export const SPACING_FINDINGS: LayoutFinding[] = [
  {
    severity: 'info',
    title: 'Layout V2 space scale is Current',
    detail: 'Steps are 2·4·8·12·16·20·24·32·40·48·64·80 with --space-0…20 names. Page padding: --space-page-desktop (32) / --space-page-mobile (16). V1 archive keeps the 4–40-only ladder.',
  },
  {
    severity: 'info',
    title: 'Control height family',
    detail: 'sm 32 · desktop/md 40 · mobile/lg 48 · tab→40 · nav/touch 44. Segment uses sm on desktop and 48 on mobile.',
  },
  {
    severity: 'info',
    title: 'Icon scale remapped',
    detail: '--icon-xs/sm/md/lg/xl = 12/16/20/24/32. Nav icons alias lg (24). Prefer tokens over Lucide size props.',
  },
  {
    severity: 'warning',
    title: 'Raw px spacing still common',
    detail: 'Product CSS may still hardcode gaps between steps. Snap to nearest --space-* when editing surfaces.',
  },
];

export const RADIUS_FINDINGS: LayoutFinding[] = [
  {
    severity: 'info',
    title: 'Collapsed radius ladder',
    detail: 'Production remapped names to 0·4·8·12·16·24·pill. Module / navigation / card / shell are 12 (lg). Popover is 16; large/sheet is 24.',
  },
  {
    severity: 'info',
    title: 'Pill remains the full-round token',
    detail: '--radius-pill (999px) for buttons, chips, and toggles.',
  },
  {
    severity: 'warning',
    title: 'Hardcoded radii may lag',
    detail: 'Pre-V2 odd steps (18/20/22) or one-offs (2/3/6/28) may remain in product CSS until call sites migrate.',
  },
];

export const BORDER_FINDINGS: LayoutFinding[] = [
  {
    severity: 'info',
    title: 'Single width + focus outline tokens',
    detail: '--border-width 1px; --focus-outline-width / offset 2px. Prefer outline: 2px solid var(--focus-ring) with offset.',
  },
  {
    severity: 'info',
    title: 'Border colors from Color V2',
    detail: 'Solid neutrals (#E4E4E7 / #27272A) — not green-tinted rgba from V1.',
  },
  {
    severity: 'info',
    title: 'Border color aliases',
    detail: '--border-color / --border-strong / --border-subtle alias --color-border*. --border-subtle equals --border-color.',
  },
];

export const SHADOW_FINDINGS: LayoutFinding[] = [
  {
    severity: 'info',
    title: 'Elevation roles: none / sm / md / lg',
    detail: 'Cards default to --shadow-none. Popover → md; overlay/toast → lg; slider → sm. Mode-specific alphas in design-tokens.css.',
  },
  {
    severity: 'info',
    title: 'Role aliases map onto the scale',
    detail: '--shadow-card / card-hover → none; --shadow-popover → md; --shadow-overlay / toast → lg; --shadow-slider → sm.',
  },
  {
    severity: 'warning',
    title: 'Hardcoded elevations may remain',
    detail: 'Workspace modal, bottom sheets, and one-off cards may still invent shadows — absorb into sm/md/lg when touching those surfaces.',
  },
];

/** Tokens Studio — number / dimension companions for Current layout. */
export function buildLayoutNumbersExport() {
  return {
    $name: 'AM Properties Layout Numbers (Current · Tokens Studio)',
    $description:
      'Number variables for spacing, sizing, radius, and border width matching production Layout V2 CSS vars.',
    $instructions: [
      '1. Import as a Tokens Studio set (Layout Numbers).',
      '2. Pair with /ui-lab/design-tokens-layout-shadows.json for effect styles.',
      '3. Border/focus colors stay in Color Current JSON.',
    ],
    meta: {
      productionChanged: false,
      status: 'current',
      source: 'app/design-tokens.css · Layout V2',
      units: 'px values as numeric strings for Figma Number variables',
    },
    space: Object.fromEntries(
      LAYOUT_SPACE.map((token) => [
        token.name.replace(/^--space-/, ''),
        {
          $type: 'spacing',
          $value: token.value.replace('px', ''),
          css: token.name,
          ...(token.note ? { $description: token.note } : {}),
        },
      ])
    ),
    spacePage: {
      desktop: { $type: 'spacing', $value: '32', css: '--space-page-desktop' },
      mobile: { $type: 'spacing', $value: '16', css: '--space-page-mobile' },
    },
    control: {
      height: {
        sm: { $type: 'sizing', $value: '32', css: '--control-height-sm' },
        md: { $type: 'sizing', $value: '40', css: '--control-height-desktop' },
        lg: { $type: 'sizing', $value: '48', css: '--control-height-mobile' },
      },
    },
    icon: {
      xs: { $type: 'sizing', $value: '12', css: '--icon-xs' },
      sm: { $type: 'sizing', $value: '16', css: '--icon-sm' },
      md: { $type: 'sizing', $value: '20', css: '--icon-md' },
      lg: { $type: 'sizing', $value: '24', css: '--icon-lg' },
      xl: { $type: 'sizing', $value: '32', css: '--icon-xl' },
    },
    table: {
      row: {
        sm: { $type: 'sizing', $value: '40', css: '--table-row-sm' },
        md: { $type: 'sizing', $value: '48', css: '--table-row-md' },
        lg: { $type: 'sizing', $value: '64', css: '--table-row-lg' },
      },
    },
    touch: { min: { $type: 'sizing', $value: '44', css: '--touch-min' } },
    radius: {
      none: { $type: 'borderRadius', $value: '0', css: '--radius-none' },
      sm: { $type: 'borderRadius', $value: '4', css: '--radius-bar' },
      md: { $type: 'borderRadius', $value: '8', css: '--radius-control-compact' },
      lg: { $type: 'borderRadius', $value: '12', css: '--radius-control' },
      xl: { $type: 'borderRadius', $value: '16', css: '--radius-popover' },
      '2xl': { $type: 'borderRadius', $value: '24', css: '--radius-large' },
      pill: { $type: 'borderRadius', $value: '999', css: '--radius-pill' },
    },
    border: { width: { $type: 'borderWidth', $value: '1', css: '--border-width' } },
    focus: {
      outline: {
        width: { $type: 'borderWidth', $value: '2', css: '--focus-outline-width' },
        offset: { $type: 'spacing', $value: '2', css: '--focus-outline-offset' },
      },
    },
  };
}

function shadowStudio(layers: string) {
  if (layers === 'none') {
    return {
      $type: 'boxShadow',
      $value: { x: '0', y: '0', blur: '0', spread: '0', color: 'rgba(0,0,0,0)', type: 'dropShadow' },
      $description: 'No elevation — cards and page sections.',
    };
  }
  const parts = layers.split(',').map((part) => part.trim());
  const parsed = parts.map((part) => {
    const m = part.match(/^(-?\d+)px\s+(-?\d+)px\s+(\d+)px(?:\s+(-?\d+)px)?\s+(.+)$/);
    if (!m) return { x: '0', y: '0', blur: '0', spread: '0', color: part, type: 'dropShadow' as const };
    return {
      x: m[1],
      y: m[2],
      blur: m[3],
      spread: m[4] || '0',
      color: m[5],
      type: 'dropShadow' as const,
    };
  });
  return {
    $type: 'boxShadow',
    $value: parsed.length === 1 ? parsed[0] : parsed,
  };
}

/** Tokens Studio — light/dark shadow effect styles for Current layout. */
export function buildLayoutShadowsExport() {
  const cores = [
    { leaf: 'none', light: 'none', dark: 'none' },
    {
      leaf: 'sm',
      light: '0 1px 3px rgba(0, 0, 0, 0.10)',
      dark: '0 1px 3px rgba(0, 0, 0, 0.30)',
    },
    {
      leaf: 'md',
      light: '0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
      dark: '0 4px 16px rgba(0, 0, 0, 0.35), 0 1px 4px rgba(0, 0, 0, 0.20)',
    },
    {
      leaf: 'lg',
      light: '0 16px 48px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)',
      dark: '0 16px 48px rgba(0, 0, 0, 0.50), 0 4px 12px rgba(0, 0, 0, 0.25)',
    },
  ] as const;

  const light: Record<string, ReturnType<typeof shadowStudio>> = {};
  const dark: Record<string, ReturnType<typeof shadowStudio>> = {};
  for (const token of cores) {
    light[token.leaf] = shadowStudio(token.light);
    dark[token.leaf] = shadowStudio(token.dark);
  }

  return {
    $name: 'AM Properties Layout Shadows (Current · Tokens Studio)',
    $description:
      'boxShadow tokens for Light and Dark effect styles matching production --shadow-none/sm/md/lg.',
    meta: {
      productionChanged: false,
      status: 'current',
      source: 'app/design-tokens.css · Layout V2',
      roles: {
        none: 'Cards, page sections',
        sm: 'Subtle lift',
        md: 'Dropdowns, popovers, menus',
        lg: 'Modals, drawers, toasts',
      },
    },
    light: { shadow: light },
    dark: { shadow: dark },
    $themes: [
      { name: 'Light', selectedTokenSets: { light: 'enabled', dark: 'disabled' } },
      { name: 'Dark', selectedTokenSets: { light: 'disabled', dark: 'enabled' } },
    ],
  };
}

export function buildLayoutFoundationsExport() {
  return {
    $name: 'AM Properties Layout Foundations (Current · production V2)',
    $description:
      'Production Layout V2 — spacing 0…20, remapped radius, none/sm/md/lg shadows. Catalog: app/ui-lab/foundations/layoutAudit.ts. UI Lab sync only (productionChanged false).',
    $instructions: [
      '1. Use CSS var specimens in UI Lab Current tabs (Spacing, Radius, Borders & shadows).',
      '2. Import numbers + shadows Tokens Studio companions for Figma.',
      '3. V1 layout archive: /ui-lab/design-tokens-archive-layout-v1.json.',
    ],
    meta: {
      source: 'app/design-tokens.css · Layout V2',
      status: 'current',
      productionChanged: false,
      groups: ['spacingSizing', 'radius', 'borders', 'shadows'],
      relatedExports: {
        colorsCurrent: '/ui-lab/design-tokens.json',
        typographyCurrent: '/ui-lab/design-tokens-typography.json',
        layoutNumbers: '/ui-lab/design-tokens-layout-numbers.json',
        layoutShadows: '/ui-lab/design-tokens-layout-shadows.json',
        layoutArchiveV1: '/ui-lab/design-tokens-archive-layout-v1.json',
      },
    },
    spacingSizing: {
      spaceScale: LAYOUT_SPACE,
      section: LAYOUT_SECTION_SPACE,
      controlHeights: LAYOUT_CONTROL_HEIGHTS,
      iconSizes: LAYOUT_ICON_SIZES,
      hardcodedSpacing: HARDCODED_SPACE,
      hardcodedSizing: HARDCODED_SIZING,
      findings: SPACING_FINDINGS,
      mobile: {
        breakpoint: 'max-width: 767px',
        changes: [
          '--control-height → --control-height-mobile (48px)',
          '--control-height-segment → 48px',
        ],
      },
    },
    radius: {
      tokens: LAYOUT_RADIUS,
      hardcoded: HARDCODED_RADIUS,
      findings: RADIUS_FINDINGS,
      usageHints: {
        buttons: '--radius-pill',
        inputs: '--radius-control-compact (md)',
        cards: '--radius-card / --radius-control (lg · 12px)',
        dropdowns: '--radius-control (lg)',
        popovers: '--radius-popover (xl · 16px)',
        modalsDrawers: '--radius-large / --radius-sheet (2xl · 24px)',
      },
    },
    borders: {
      tokens: LAYOUT_BORDERS,
      findings: BORDER_FINDINGS,
      stylesInUse: ['solid (dominant)', 'none', 'outline focus 2px'],
      dividerPattern: '1px solid var(--border-color)',
      focusPatterns: [
        'outline: 2px solid var(--focus-ring); outline-offset: var(--focus-outline-offset)',
        'box-shadow focus rings still appear in older surfaces',
      ],
    },
    shadows: {
      tokens: LAYOUT_SHADOWS,
      hardcoded: HARDCODED_SHADOWS,
      findings: SHADOW_FINDINGS,
      elevationRoles: [
        { role: 'none', token: '--shadow-none' },
        { role: 'small', token: '--shadow-sm' },
        { role: 'medium', token: '--shadow-md' },
        { role: 'large', token: '--shadow-lg' },
        { role: 'surface', token: '--shadow-card → none' },
        { role: 'popover', token: '--shadow-popover → md' },
        { role: 'overlay', token: '--shadow-overlay → lg' },
        { role: 'toast', token: '--shadow-toast → lg' },
        { role: 'slider', token: '--shadow-slider → sm' },
      ],
    },
  };
}
