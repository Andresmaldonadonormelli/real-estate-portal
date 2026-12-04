/**
 * Layout foundations audit — spacing, sizing, radius, borders, shadows.
 * Existing tokens only. No new production tokens.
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

/** Spacing scale from design-tokens.css */
export const LAYOUT_SPACE: LayoutToken[] = [
  { name: '--space-1', value: '4px', group: 'space' },
  { name: '--space-2', value: '8px', group: 'space' },
  { name: '--space-3', value: '12px', group: 'space' },
  { name: '--space-4', value: '16px', group: 'space' },
  { name: '--space-5', value: '20px', group: 'space' },
  { name: '--space-6', value: '24px', group: 'space' },
  { name: '--space-8', value: '32px', group: 'space', note: 'Skips 28px — no --space-7.' },
  { name: '--space-10', value: '40px', group: 'space', note: 'Skips 36px — no --space-9. Least-used step.' },
];

export const LAYOUT_SECTION_SPACE: LayoutToken[] = [
  { name: '--theme-section-padding', value: 'var(--space-5)', resolvesTo: '20px', group: 'section', note: 'Legacy theme alias for module padding.' },
  { name: '--theme-section-gap', value: 'var(--space-4)', resolvesTo: '16px', group: 'section' },
];

export const LAYOUT_CONTROL_HEIGHTS: LayoutToken[] = [
  { name: '--control-height-desktop', value: '40px', group: 'control-height' },
  { name: '--control-height-mobile', value: '48px', group: 'control-height' },
  { name: '--control-height', value: 'var(--control-height-desktop)', resolvesTo: '40px', mobileValue: '48px', group: 'control-height', note: 'Switches to mobile at ≤767px.' },
  { name: '--control-height-segment', value: '34px', mobileValue: '48px', group: 'control-height', note: 'Segmented controls; mobile overrides to 48px.' },
  { name: '--control-height-tab', value: '42px', group: 'control-height' },
  { name: '--control-height-nav', value: '44px', group: 'control-height', note: 'Touch target aligned with 44px nav hits.' },
];

export const LAYOUT_ICON_SIZES: LayoutToken[] = [
  { name: '--icon-sm', value: '16px', group: 'icon' },
  { name: '--icon-md', value: '18px', group: 'icon' },
  { name: '--icon-nav', value: '23px', group: 'icon', note: 'Odd step vs 16/18 — rarely mirrored in Lucide size props.' },
  { name: '--icon-nav-mobile', value: '26px', group: 'icon' },
];

export const LAYOUT_RADIUS: LayoutToken[] = [
  { name: '--radius-bar', value: '4px', group: 'radius', note: 'Charts / thin bars.' },
  { name: '--radius-control-compact', value: '8px', group: 'radius', note: 'Compact inputs/chips. Legacy --radius aliases this.' },
  { name: '--radius-control', value: '12px', group: 'radius', note: 'Default controls. Legacy --radius-lg aliases this.' },
  { name: '--radius-module', value: '16px', group: 'radius' },
  { name: '--radius-navigation', value: '18px', group: 'radius', note: 'Near card — easy to confuse with 16/20.' },
  { name: '--radius-card', value: '20px', group: 'radius' },
  { name: '--radius-shell', value: '22px', group: 'radius', note: 'Barely used; close to card/large.' },
  { name: '--radius-large', value: '24px', group: 'radius' },
  { name: '--radius-sheet', value: 'var(--radius-large)', resolvesTo: '24px', group: 'radius', note: 'Alias of large.' },
  { name: '--radius-pill', value: '999px', group: 'radius' },
  { name: '--radius', value: 'var(--radius-control-compact)', resolvesTo: '8px', group: 'radius-alias', note: 'Legacy alias.' },
  { name: '--radius-lg', value: 'var(--radius-control)', resolvesTo: '12px', group: 'radius-alias', note: 'Legacy alias.' },
  { name: '--theme-shell-radius', value: 'var(--radius-shell)', resolvesTo: '22px', group: 'radius-alias' },
  { name: '--theme-module-radius', value: 'var(--radius-module)', resolvesTo: '16px', group: 'radius-alias' },
  { name: '--theme-control-radius', value: 'var(--radius-control-compact)', resolvesTo: '8px', group: 'radius-alias' },
  { name: '--theme-bar-radius', value: 'var(--radius-bar)', resolvesTo: '4px', group: 'radius-alias' },
  { name: '--theme-section-radius', value: 'var(--radius-module)', resolvesTo: '16px', group: 'radius-alias' },
];

export const LAYOUT_BORDERS: LayoutToken[] = [
  { name: '--border-width', value: '1px', group: 'border-width' },
  { name: '--color-border', value: 'rgba(18, 22, 20, 0.10) / rgba(255, 255, 255, 0.10)', light: 'rgba(18, 22, 20, 0.10)', dark: 'rgba(255, 255, 255, 0.10)', group: 'border-color' },
  { name: '--color-border-strong', value: 'rgba(18, 22, 20, 0.18) / rgba(255, 255, 255, 0.18)', light: 'rgba(18, 22, 20, 0.18)', dark: 'rgba(255, 255, 255, 0.18)', group: 'border-color' },
  { name: '--border-color', value: 'var(--color-border)', resolvesTo: '--color-border', group: 'border-alias' },
  { name: '--border-strong', value: 'var(--color-border-strong)', resolvesTo: '--color-border-strong', group: 'border-alias' },
  { name: '--border-subtle', value: 'var(--color-border)', resolvesTo: '--color-border', group: 'border-alias', note: 'Same as --border-color — redundant alias.' },
  { name: '--color-focus', value: 'var(--color-brand)', group: 'focus' },
  { name: '--focus-ring', value: 'var(--color-focus)', resolvesTo: '--color-brand', group: 'focus' },
  { name: '--theme-focus', value: 'var(--color-focus)', resolvesTo: '--color-brand', group: 'focus' },
];

export const LAYOUT_SHADOWS: LayoutToken[] = [
  {
    name: '--shadow-card',
    value: 'none / desktop soft / dark elevated',
    light: 'none (mobile); 0 2px 10px rgba(18,22,20,0.04) ≥768px',
    dark: '0 2px 14px rgba(0,0,0,0.45)',
    group: 'shadow',
    note: 'Light starts none; desktop media query adds soft elevation.',
  },
  {
    name: '--shadow-card-hover',
    value: 'none / desktop / dark',
    light: 'none (mobile); 0 8px 24px rgba(18,22,20,0.06) ≥768px',
    dark: '0 10px 28px rgba(0,0,0,0.55)',
    group: 'shadow',
  },
  {
    name: '--shadow-overlay',
    value: 'modal/sheet elevation',
    light: '0 16px 40px rgba(18,22,20,0.12), 0 2px 8px rgba(18,22,20,0.06)',
    dark: '0 18px 48px rgba(0,0,0,0.72), 0 4px 12px rgba(0,0,0,0.5)',
    group: 'shadow',
  },
  {
    name: '--shadow-popover',
    value: 'menus / popovers',
    light: '0 12px 32px rgba(18,22,20,0.10), 0 2px 8px rgba(18,22,20,0.05)',
    dark: '0 14px 36px rgba(0,0,0,0.65), 0 2px 8px rgba(0,0,0,0.45)',
    group: 'shadow',
  },
  {
    name: '--shadow-toast',
    value: 'toasts',
    light: '0 14px 38px rgba(0,0,0,0.16)',
    dark: '0 14px 38px rgba(0,0,0,0.6)',
    group: 'shadow',
  },
  {
    name: '--shadow-slider',
    value: 'range thumb',
    light: '0 2px 7px rgba(0,0,0,0.22)',
    dark: '0 2px 8px rgba(0,0,0,0.5)',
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
  { value: '1–2px', count: 59, examples: ['hairline gaps', 'icon nudges', 'chart offsets'] },
  { value: '3–7px', count: 30, examples: ['legacy margins between token steps'] },
  { value: '10–11px', count: 19, examples: ['insight/card padding fragments'] },
  { value: '14–15px', count: 21, examples: ['insight-card padding 12/14/16 mix', 'workspace modal 26px'] },
  { value: '18px', count: 16, examples: ['gaps/padding beside --space-4/5'] },
  { value: '26–28px', count: 6, examples: ['.workspace-modal padding: 26px', 'misc'] },
];

export const HARDCODED_RADIUS: HardcodedHit[] = [
  { value: '2px', count: 3, examples: ['.landing-legend i', 'chart ticks'] },
  { value: '3px', count: 3, examples: ['dashboard-operating bars', 'misc'] },
  { value: '4px', count: 4, examples: ['landing bars — should be --radius-bar'] },
  { value: '6px', count: 4, examples: ['one-off chips/controls'] },
  { value: '7px', count: 1, examples: ['isolated control'] },
  { value: '15px', count: 1, examples: ['near --radius-module (16)'] },
  { value: '28px', count: 2, examples: ['oversized pill-adjacent corners'] },
];

export const HARDCODED_SHADOWS: HardcodedHit[] = [
  { value: '0 1px 2px rgba(0,0,0,.08)', count: 1, examples: ['.segmented button.active'] },
  { value: '0 6px 24px rgba(0,0,0,.055)', count: 1, examples: ['.action-center.card'] },
  { value: '0 24px 70px rgba(0,0,0,.22)', count: 1, examples: ['.workspace-modal'] },
  { value: '0 -10px 30px / 24px', count: 2, examples: ['bottom nav / sheet lift in app-foundations & workspace-common'] },
  { value: 'focus ring via box-shadow', count: 3, examples: ['workspace-form focus', 'utility-directory-card', 'property focus overrides'] },
];

export const HARDCODED_SIZING: HardcodedHit[] = [
  { value: '32px hit targets', count: 6, examples: ['notification close', 'pagination', 'daily insight dismiss — under 44px'] },
  { value: '36px heights', count: 8, examples: ['marks, insight actions, month rows — between segment 34 and control 40'] },
  { value: '40px heights', count: 10, examples: ['matches --control-height-desktop but often hardcoded'] },
  { value: '42px heights', count: 4, examples: ['property subnav — matches --control-height-tab occasionally'] },
  { value: '44px heights', count: 20, examples: ['nav/touch — matches --control-height-nav but often literal'] },
  { value: '48px+ rows', count: 8, examples: ['mobile controls, ledger rows, property rows 64px'] },
  { value: 'Lucide size={14|16|18}', count: 30, examples: ['Often bypass --icon-sm / --icon-md'] },
];

export const SPACING_FINDINGS: LayoutFinding[] = [
  {
    severity: 'warning',
    title: 'Raw px spacing still common',
    detail: 'Hundreds of padding/margin/gap literals (1–18px especially) sit beside --space-* usage. Insight cards use 12/14/16 mixes instead of space-3/4.',
  },
  {
    severity: 'info',
    title: 'Scale skips 7 and 9',
    detail: 'Steps are 4·8·12·16·20·24·32·40. No space-7/9 — fine if intentional, but 18/26/28 hardcoded values fall in the gaps.',
  },
  {
    severity: 'info',
    title: 'Control height family is rich',
    detail: 'Desktop 40, mobile 48, segment 34→48, tab 42, nav 44. Product CSS often hardcodes 36/40/42/44 instead of the token.',
  },
  {
    severity: 'info',
    title: 'Icon tokens underused',
    detail: '--icon-sm/md/nav exist (16/18/23/26) but Lucide calls usually pass size={14|16|18}. Nav icons (23/26) are uncommon in props.',
  },
  {
    severity: 'info',
    title: 'Section padding aliases',
    detail: '--theme-section-padding (space-5) and --theme-section-gap (space-4) duplicate the space scale for modules.',
  },
  {
    severity: 'info',
    title: 'Desktop vs mobile',
    detail: '≤767px: --control-height and --control-height-segment jump to 48px. Space scale itself does not change by breakpoint.',
  },
];

export const RADIUS_FINDINGS: LayoutFinding[] = [
  {
    severity: 'warning',
    title: 'Dense radius ladder',
    detail: '4 / 8 / 12 / 16 / 18 / 20 / 22 / 24 / pill — navigation (18) and shell (22) sit between neighbors and are easy to misuse.',
  },
  {
    severity: 'warning',
    title: 'Hardcoded radii outside tokens',
    detail: '2, 3, 4, 6, 7, 15, 28px appear in product CSS. 4px should usually be --radius-bar; 28px competes with pill.',
  },
  {
    severity: 'info',
    title: 'Alias layer',
    detail: '--radius / --radius-lg / --theme-*-radius / --radius-sheet alias the core set. Prefer semantic names (control, card, large, pill).',
  },
  {
    severity: 'info',
    title: 'Pill is the clear exception',
    detail: '--radius-pill (999px) is widely used for buttons, chips, and toggles — keep as the only full-round token.',
  },
];

export const BORDER_FINDINGS: LayoutFinding[] = [
  {
    severity: 'info',
    title: 'Single width token',
    detail: '--border-width is 1px. Nearly all dividers use 1px solid var(--border-color). Occasional 2px borders appear on chart dots / focus treatments.',
  },
  {
    severity: 'warning',
    title: 'Focus rings are inconsistent',
    detail: 'Some surfaces use outline: 2px solid var(--focus-ring); others use box-shadow: 0 0 0 2px …; many set outline:0 without a visible replacement.',
  },
  {
    severity: 'info',
    title: 'Border color aliases',
    detail: '--border-color / --border-strong / --border-subtle alias --color-border*. --border-subtle equals --border-color — redundant.',
  },
  {
    severity: 'info',
    title: 'Dividers are border-color, not a separate token',
    detail: 'Row separators and section rules reuse 1px solid var(--border-color). No dedicated divider width/style token.',
  },
];

export const SHADOW_FINDINGS: LayoutFinding[] = [
  {
    severity: 'warning',
    title: 'Hardcoded elevations bypass tokens',
    detail: 'Workspace modal, bottom sheets, segmented active, and action-center cards invent one-off shadows instead of overlay/popover/card.',
  },
  {
    severity: 'info',
    title: 'Light card shadows are breakpoint-gated',
    detail: 'Light --shadow-card is none by default; ≥768px softens in. Dark always has elevation. Many cards force box-shadow: none.',
  },
  {
    severity: 'info',
    title: 'Elevation roles',
    detail: 'card / card-hover → surfaces; popover → menus; overlay → modals/sheets; toast; slider thumb. --card-shadow and --theme-shadow-card alias card.',
  },
  {
    severity: 'info',
    title: 'No elevation scale numbers',
    detail: 'Shadows are role-named, not level-1/2/3. Fine for product clarity; harder to sort in Figma without mapping roles → levels.',
  },
];

export function buildLayoutFoundationsExport() {
  return {
    $name: 'AM Properties Layout Foundations (existing)',
    $description:
      'Combined audit of spacing & sizing, corner radius, borders, and shadows from app/design-tokens.css plus hardcoded findings. Catalog lives in app/ui-lab/foundations/layoutAudit.ts. Production CSS unchanged. Color V2 / Typography V2 are separate exports.',
    $instructions: [
      '1. Review each group’s tokens and findings before proposing a V2 layout system.',
      '2. Prefer collapsing redundant aliases (--radius, --border-subtle, --card-shadow).',
      '3. Absorb hardcoded radii (2–7, 15, 28) and one-off shadows into the role tokens.',
      '4. Do not mix with Color V2 or Typography V2 JSON files.',
    ],
    meta: {
      source: 'app/design-tokens.css · component CSS audit',
      productionChanged: false,
      groups: ['spacingSizing', 'radius', 'borders', 'shadows'],
      relatedExports: {
        colorsCurrent: '/ui-lab/design-tokens.json',
        typographyCurrent: '/ui-lab/design-tokens-typography.json',
        colorV2: '/ui-lab/design-tokens-v2.json',
        typographyV2: '/ui-lab/design-tokens-typography-v2.json',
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
        buttons: '--radius-pill or --radius-control',
        inputs: '--radius-control / --radius-control-compact',
        cards: '--radius-card / --radius-module / --radius-large',
        dropdowns: '--radius-control',
        modalsDrawers: '--radius-large / --radius-sheet',
      },
    },
    borders: {
      tokens: LAYOUT_BORDERS,
      findings: BORDER_FINDINGS,
      stylesInUse: ['solid (dominant)', 'none', 'occasional 2px solid on focus/dots'],
      dividerPattern: '1px solid var(--border-color)',
      focusPatterns: [
        'outline: 2px solid var(--focus-ring); outline-offset: 2px|-2px',
        'box-shadow: 0 0 0 2px … (ad-hoc)',
        'outline: 0 with no replacement (risk)',
      ],
    },
    shadows: {
      tokens: LAYOUT_SHADOWS,
      hardcoded: HARDCODED_SHADOWS,
      findings: SHADOW_FINDINGS,
      elevationRoles: [
        { role: 'surface', token: '--shadow-card' },
        { role: 'surfaceHover', token: '--shadow-card-hover' },
        { role: 'popover', token: '--shadow-popover' },
        { role: 'overlay', token: '--shadow-overlay' },
        { role: 'toast', token: '--shadow-toast' },
        { role: 'slider', token: '--shadow-slider' },
      ],
    },
  };
}
