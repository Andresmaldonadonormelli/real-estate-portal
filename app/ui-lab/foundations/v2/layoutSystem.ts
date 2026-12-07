/**
 * Layout V2 reference scale — source for Current layoutAudit alignment.
 * Production tokens live in app/design-tokens.css (already applied).
 */

export type LayoutV2Note = {
  severity: 'info' | 'warning';
  title: string;
  detail: string;
};

export type LayoutV2Mapping = {
  existing: string;
  proposed: string | null;
  status: 'map' | 'consolidate' | 'retire' | 'absorb';
  detail: string;
};

export type SpaceStep = {
  name: string;
  px: number;
  role: 'optical' | 'scale' | 'page';
  note?: string;
};

export type SizeToken = {
  name: string;
  px: number;
  group: 'control' | 'icon' | 'table' | 'touch' | 'page';
  note?: string;
};

export type RadiusToken = {
  name: string;
  px: number;
  usage: string;
};

export type ShadowLayer = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
};

export type ShadowToken = {
  name: string;
  role: 'none' | 'small' | 'medium' | 'large';
  light: ShadowLayer[] | 'none';
  dark: ShadowLayer[] | 'none';
  usage: string;
  cssLight: string;
  cssDark: string;
};

export const LAYOUT_V2_NOTES: LayoutV2Note[] = [
  {
    severity: 'info',
    title: 'Clearer scales',
    detail: 'Space adds 2 / 48 / 64 / 80; radius collapses to 0·4·8·12·16·24·pill; shadows are none / small / medium / large with mode-specific values.',
  },
  {
    severity: 'info',
    title: 'Color V2 for borders & focus',
    detail: 'Border and focus colors reuse semantic.color.border, border-strong, and focus — no new color values in Layout V2.',
  },
  {
    severity: 'info',
    title: 'Cards default to none',
    detail: 'Elevation is opt-in. Cards and page sections use shadow.none by default; small/medium/large reserved for menus, floating UI, and overlays.',
  },
  {
    severity: 'info',
    title: 'Applied as Current',
    detail: 'Values match production design-tokens.css. UI Lab Current tabs document live CSS vars; V1 is archived.',
  },
];

/** Spacing scale — 2px reserved for optical tweaks. */
export const SPACE_V2: SpaceStep[] = [
  { name: 'space.2', px: 2, role: 'optical', note: 'Optical adjustments only — hairlines, icon nudges.' },
  { name: 'space.4', px: 4, role: 'scale' },
  { name: 'space.8', px: 8, role: 'scale' },
  { name: 'space.12', px: 12, role: 'scale' },
  { name: 'space.16', px: 16, role: 'scale', note: 'Suggested mobile page padding.' },
  { name: 'space.20', px: 20, role: 'scale' },
  { name: 'space.24', px: 24, role: 'scale' },
  { name: 'space.32', px: 32, role: 'scale', note: 'Suggested desktop page padding.' },
  { name: 'space.40', px: 40, role: 'scale' },
  { name: 'space.48', px: 48, role: 'scale' },
  { name: 'space.64', px: 64, role: 'scale' },
  { name: 'space.80', px: 80, role: 'scale' },
];

export const PAGE_PADDING_V2 = {
  desktop: { name: 'space.page.desktop', px: 32, mapsTo: 'space.32' },
  mobile: { name: 'space.page.mobile', px: 16, mapsTo: 'space.16' },
};

export const CONTROL_HEIGHT_V2: SizeToken[] = [
  { name: 'control.height.sm', px: 32, group: 'control', note: 'Compact controls.' },
  { name: 'control.height.md', px: 40, group: 'control', note: 'Default desktop control.' },
  { name: 'control.height.lg', px: 48, group: 'control', note: 'Default mobile control.' },
];

export const ICON_SIZE_V2: SizeToken[] = [
  { name: 'icon.12', px: 12, group: 'icon' },
  { name: 'icon.16', px: 16, group: 'icon' },
  { name: 'icon.20', px: 20, group: 'icon' },
  { name: 'icon.24', px: 24, group: 'icon' },
  { name: 'icon.32', px: 32, group: 'icon' },
];

export const TABLE_ROW_V2: SizeToken[] = [
  { name: 'table.row.sm', px: 40, group: 'table' },
  { name: 'table.row.md', px: 48, group: 'table' },
  { name: 'table.row.lg', px: 64, group: 'table' },
];

export const TOUCH_V2: SizeToken[] = [
  { name: 'touch.min', px: 44, group: 'touch', note: 'Minimum mobile touch target.' },
];

export const RADIUS_V2: RadiusToken[] = [
  { name: 'radius.none', px: 0, usage: 'Flush edges, dividers.' },
  { name: 'radius.sm', px: 4, usage: 'Chart bars, checkboxes.' },
  { name: 'radius.md', px: 8, usage: 'Inputs.' },
  { name: 'radius.lg', px: 12, usage: 'Cards, dropdowns.' },
  { name: 'radius.xl', px: 16, usage: 'Popovers.' },
  { name: 'radius.2xl', px: 24, usage: 'Modals.' },
  { name: 'radius.pill', px: 999, usage: 'Buttons, chips.' },
];

export const BORDER_V2 = {
  width: { name: 'border.width', px: 1 },
  focusWidth: { name: 'focus.outline.width', px: 2 },
  focusOffset: { name: 'focus.outline.offset', px: 2 },
  colorsFromColorV2: [
    { role: 'border', path: 'semantic.color.border' },
    { role: 'border-strong', path: 'semantic.color.border-strong' },
    { role: 'focus', path: 'semantic.color.focus' },
  ],
  focusRule: 'outline: 2px solid semantic.color.focus; outline-offset: 2px (or −2px inset where layout requires).',
};

function layersToCss(layers: ShadowLayer[] | 'none') {
  if (layers === 'none') return 'none';
  return layers.map((l) => `${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${l.color}`).join(', ');
}

export const SHADOW_V2: ShadowToken[] = [
  {
    name: 'shadow.none',
    role: 'none',
    light: 'none',
    dark: 'none',
    usage: 'Default for cards and page sections.',
    cssLight: 'none',
    cssDark: 'none',
  },
  {
    name: 'shadow.sm',
    role: 'small',
    light: [{ x: 0, y: 1, blur: 3, spread: 0, color: 'rgba(0,0,0,0.10)' }],
    dark: [{ x: 0, y: 1, blur: 3, spread: 0, color: 'rgba(0,0,0,0.30)' }],
    usage: 'Subtle lift — chips, pressed states, light floating affordances.',
    cssLight: '0 1px 3px rgba(0,0,0,0.10)',
    cssDark: '0 1px 3px rgba(0,0,0,0.30)',
  },
  {
    name: 'shadow.md',
    role: 'medium',
    light: [
      { x: 0, y: 4, blur: 16, spread: 0, color: 'rgba(0,0,0,0.08)' },
      { x: 0, y: 1, blur: 4, spread: 0, color: 'rgba(0,0,0,0.04)' },
    ],
    dark: [
      { x: 0, y: 4, blur: 16, spread: 0, color: 'rgba(0,0,0,0.35)' },
      { x: 0, y: 1, blur: 4, spread: 0, color: 'rgba(0,0,0,0.20)' },
    ],
    usage: 'Dropdowns, popovers, menus.',
    cssLight: '0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)',
    cssDark: '0 4px 16px rgba(0,0,0,0.35), 0 1px 4px rgba(0,0,0,0.20)',
  },
  {
    name: 'shadow.lg',
    role: 'large',
    light: [
      { x: 0, y: 16, blur: 48, spread: 0, color: 'rgba(0,0,0,0.12)' },
      { x: 0, y: 4, blur: 12, spread: 0, color: 'rgba(0,0,0,0.06)' },
    ],
    dark: [
      { x: 0, y: 16, blur: 48, spread: 0, color: 'rgba(0,0,0,0.50)' },
      { x: 0, y: 4, blur: 12, spread: 0, color: 'rgba(0,0,0,0.25)' },
    ],
    usage: 'Modals, drawers, toasts.',
    cssLight: '0 16px 48px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)',
    cssDark: '0 16px 48px rgba(0,0,0,0.50), 0 4px 12px rgba(0,0,0,0.25)',
  },
];

// Ensure css helpers stay aligned if layers change at edit time.
SHADOW_V2.forEach((token) => {
  token.cssLight = layersToCss(token.light);
  token.cssDark = layersToCss(token.dark);
});

export const LAYOUT_V2_MAPPINGS: LayoutV2Mapping[] = [
  // Spacing
  { existing: '--space-1 (4px)', proposed: 'space.4', status: 'map', detail: '' },
  { existing: '--space-2 (8px)', proposed: 'space.8', status: 'map', detail: '' },
  { existing: '--space-3 (12px)', proposed: 'space.12', status: 'map', detail: '' },
  { existing: '--space-4 (16px)', proposed: 'space.16', status: 'map', detail: 'Also suggested mobile page padding.' },
  { existing: '--space-5 (20px)', proposed: 'space.20', status: 'map', detail: '' },
  { existing: '--space-6 (24px)', proposed: 'space.24', status: 'map', detail: '' },
  { existing: '--space-8 (32px)', proposed: 'space.32', status: 'map', detail: 'Also suggested desktop page padding.' },
  { existing: '--space-10 (40px)', proposed: 'space.40', status: 'map', detail: '' },
  { existing: 'hardcoded 2px nudges', proposed: 'space.2', status: 'absorb', detail: 'Optical only.' },
  { existing: 'hardcoded 18 / 26 / 28px', proposed: 'space.16|20|24|32', status: 'consolidate', detail: 'Snap to nearest V2 step.' },
  { existing: 'hardcoded 48 / 64 / 80px gaps', proposed: 'space.48|64|80', status: 'absorb', detail: 'New explicit steps.' },
  { existing: '--theme-section-padding', proposed: 'space.20', status: 'retire', detail: 'Use space scale directly.' },
  { existing: '--theme-section-gap', proposed: 'space.16', status: 'retire', detail: 'Use space scale directly.' },
  // Control heights
  { existing: '--control-height-desktop / --control-height', proposed: 'control.height.md', status: 'map', detail: '40px default desktop.' },
  { existing: '--control-height-mobile', proposed: 'control.height.lg', status: 'map', detail: '48px default mobile.' },
  { existing: '--control-height-segment (34→48)', proposed: 'control.height.sm|lg', status: 'consolidate', detail: 'Prefer 32 compact / 48 mobile.' },
  { existing: '--control-height-tab (42)', proposed: 'control.height.md', status: 'consolidate', detail: 'Snap to 40.' },
  { existing: '--control-height-nav (44)', proposed: 'touch.min', status: 'map', detail: 'Touch target floor; visual control may still be 40/48.' },
  { existing: 'hardcoded 36px heights', proposed: 'control.height.sm|md', status: 'consolidate', detail: 'Snap to 32 or 40.' },
  // Icons
  { existing: '--icon-sm (16)', proposed: 'icon.16', status: 'map', detail: '' },
  { existing: '--icon-md (18)', proposed: 'icon.16|20', status: 'consolidate', detail: '18 sits between steps — pick 16 or 20.' },
  { existing: '--icon-nav (23) / --icon-nav-mobile (26)', proposed: 'icon.24|32', status: 'consolidate', detail: '' },
  { existing: 'Lucide size={14}', proposed: 'icon.12|16', status: 'consolidate', detail: '' },
  // Radius
  { existing: '--radius-bar (4)', proposed: 'radius.sm', status: 'map', detail: 'Charts / checkboxes.' },
  { existing: '--radius-control-compact / --radius / --theme-control-radius (8)', proposed: 'radius.md', status: 'map', detail: 'Inputs.' },
  { existing: '--radius-control / --radius-lg (12)', proposed: 'radius.lg', status: 'map', detail: 'Cards & dropdowns in V2 (was default control).' },
  { existing: '--radius-module / --theme-module-radius / --theme-section-radius (16)', proposed: 'radius.xl', status: 'map', detail: 'Popovers in V2; cards move to 12.' },
  { existing: '--radius-navigation (18)', proposed: 'radius.lg|xl', status: 'retire', detail: 'Drop odd step.' },
  { existing: '--radius-card (20)', proposed: 'radius.lg', status: 'consolidate', detail: 'Cards → 12.' },
  { existing: '--radius-shell / --theme-shell-radius (22)', proposed: 'radius.lg|2xl', status: 'retire', detail: 'Drop odd step.' },
  { existing: '--radius-large / --radius-sheet (24)', proposed: 'radius.2xl', status: 'map', detail: 'Modals.' },
  { existing: '--radius-pill (999)', proposed: 'radius.pill', status: 'map', detail: 'Buttons & chips.' },
  { existing: 'hardcoded 2 / 3 / 6 / 7 / 15 / 28px radii', proposed: 'radius.sm|md|lg|pill', status: 'consolidate', detail: '' },
  // Borders / focus
  { existing: '--border-width (1)', proposed: 'border.width', status: 'map', detail: '' },
  { existing: '--color-border / --border-color / --border-subtle', proposed: 'semantic.color.border (Color V2)', status: 'map', detail: 'No new Layout color.' },
  { existing: '--color-border-strong / --border-strong', proposed: 'semantic.color.border-strong (Color V2)', status: 'map', detail: '' },
  { existing: '--color-focus / --focus-ring / --theme-focus', proposed: 'semantic.color.focus (Color V2) + focus.outline.*', status: 'map', detail: '2px outline + 2px offset.' },
  { existing: 'ad-hoc box-shadow focus rings', proposed: 'focus.outline.width/offset', status: 'consolidate', detail: 'Prefer outline for keyboard visibility.' },
  // Shadows
  { existing: '--shadow-card (breakpoint-gated)', proposed: 'shadow.none', status: 'map', detail: 'Cards default to none.' },
  { existing: '--shadow-card-hover', proposed: 'shadow.sm|md', status: 'consolidate', detail: 'Opt-in elevation.' },
  { existing: '--shadow-popover', proposed: 'shadow.md', status: 'map', detail: '' },
  { existing: '--shadow-overlay', proposed: 'shadow.lg', status: 'map', detail: '' },
  { existing: '--shadow-toast', proposed: 'shadow.lg', status: 'map', detail: '' },
  { existing: '--shadow-slider', proposed: 'shadow.sm', status: 'map', detail: '' },
  { existing: '--card-shadow / --theme-shadow-card', proposed: 'shadow.none', status: 'retire', detail: 'Aliases removed.' },
  { existing: 'hardcoded modal/sheet/nav shadows', proposed: 'shadow.md|lg', status: 'absorb', detail: '' },
];

function dim(value: number | string, type: string, description?: string) {
  return {
    $type: type,
    $value: typeof value === 'number' ? String(value) : value,
    ...(description ? { $description: description } : {}),
  };
}

function shadowValue(layers: ShadowLayer[] | 'none') {
  if (layers === 'none') {
    return {
      $type: 'boxShadow',
      $value: {
        x: '0',
        y: '0',
        blur: '0',
        spread: '0',
        color: 'rgba(0,0,0,0)',
        type: 'dropShadow',
      },
      $description: 'No elevation — use for cards and page sections.',
    };
  }
  const value = layers.map((layer) => ({
    x: String(layer.x),
    y: String(layer.y),
    blur: String(layer.blur),
    spread: String(layer.spread),
    color: layer.color,
    type: 'dropShadow' as const,
  }));
  return {
    $type: 'boxShadow',
    $value: value.length === 1 ? value[0] : value,
  };
}

/** Combined Layout V2 JSON — specs + migration mappings. */
export function buildLayoutV2Export() {
  return {
    $name: 'AM Properties Layout Foundations V2 (proposed)',
    $description:
      'Proposed spacing, sizing, radius, borders, and shadows. Color roles come from Color V2. Not applied to production CSS.',
    $instructions: [
      '1. Review Proposed tabs in UI Lab (Spacing & sizing, Radius, Borders & shadows).',
      '2. Import Tokens Studio number + shadow JSON files for Figma variables / effect styles.',
      '3. Use migration mappings before swapping production tokens.',
      '4. Keep Color V2 and Typography V2 as separate exports.',
    ],
    meta: {
      productionChanged: false,
      source: 'UI Lab · Layout Foundations V2',
      relatedExports: {
        numbersTokensStudio: '/ui-lab/design-tokens-layout-numbers.json',
        shadowsTokensStudio: '/ui-lab/design-tokens-layout-shadows.json',
        colorsCurrent: '/ui-lab/design-tokens.json',
        typographyCurrent: '/ui-lab/design-tokens-typography.json',
        layoutCurrent: '/ui-lab/design-tokens-layout.json',
      },
      groups: ['spacing', 'sizing', 'radius', 'borders', 'shadows', 'mappings'],
    },
    notes: LAYOUT_V2_NOTES,
    spacing: {
      scale: SPACE_V2,
      pagePadding: PAGE_PADDING_V2,
      opticalRule: 'Use space.2 only for small optical adjustments.',
    },
    sizing: {
      controlHeights: CONTROL_HEIGHT_V2,
      defaults: { desktop: 'control.height.md (40px)', mobile: 'control.height.lg (48px)' },
      icons: ICON_SIZE_V2,
      tableRows: TABLE_ROW_V2,
      touch: TOUCH_V2,
      mobileBreakpoint: 'max-width: 767px',
    },
    radius: {
      scale: RADIUS_V2,
      usage: {
        chartBarsCheckboxes: 'radius.sm',
        inputs: 'radius.md',
        cardsDropdowns: 'radius.lg',
        popovers: 'radius.xl',
        modals: 'radius.2xl',
        buttonsChips: 'radius.pill',
      },
    },
    borders: {
      ...BORDER_V2,
      note: 'Do not invent new border/focus colors — reuse Color V2 semantics.',
    },
    shadows: {
      tokens: SHADOW_V2.map(({ name, role, usage, cssLight, cssDark, light, dark }) => ({
        name,
        role,
        usage,
        cssLight,
        cssDark,
        light,
        dark,
      })),
      defaultForCards: 'shadow.none',
    },
    mappings: LAYOUT_V2_MAPPINGS,
  };
}

/** Tokens Studio — number / dimension variables for space, size, radius, border width. */
export function buildLayoutV2NumbersExport() {
  const space: Record<string, ReturnType<typeof dim>> = {};
  for (const step of SPACE_V2) {
    const key = String(step.px);
    space[key] = dim(step.px, 'spacing', step.note);
  }

  return {
    $name: 'AM Properties Layout V2 Numbers (Tokens Studio)',
    $description:
      'Clean Tokens Studio number variables for spacing, sizing, radius, and border width. Import as a Layout Numbers set. Not production CSS.',
    $instructions: [
      '1. Import as a new Tokens Studio set (Layout V2 Numbers).',
      '2. Create Number variables from spacing / sizing / borderRadius / borderWidth tokens.',
      '3. Pair with Layout V2 Shadows for effect styles.',
      '4. Border and focus colors stay in Color V2 — not duplicated here.',
    ],
    meta: {
      productionChanged: false,
      units: 'px values as numeric strings for Figma Number variables',
    },
    space,
    spacePage: {
      desktop: dim(32, 'spacing', 'Suggested desktop page padding → space.32'),
      mobile: dim(16, 'spacing', 'Suggested mobile page padding → space.16'),
    },
    control: {
      height: {
        sm: dim(32, 'sizing', 'Compact control'),
        md: dim(40, 'sizing', 'Default desktop control'),
        lg: dim(48, 'sizing', 'Default mobile control'),
      },
    },
    icon: {
      '12': dim(12, 'sizing'),
      '16': dim(16, 'sizing'),
      '20': dim(20, 'sizing'),
      '24': dim(24, 'sizing'),
      '32': dim(32, 'sizing'),
    },
    table: {
      row: {
        sm: dim(40, 'sizing'),
        md: dim(48, 'sizing'),
        lg: dim(64, 'sizing'),
      },
    },
    touch: {
      min: dim(44, 'sizing', 'Minimum mobile touch target'),
    },
    radius: {
      none: dim(0, 'borderRadius'),
      sm: dim(4, 'borderRadius', 'Chart bars, checkboxes'),
      md: dim(8, 'borderRadius', 'Inputs'),
      lg: dim(12, 'borderRadius', 'Cards, dropdowns'),
      xl: dim(16, 'borderRadius', 'Popovers'),
      '2xl': dim(24, 'borderRadius', 'Modals'),
      pill: dim(999, 'borderRadius', 'Buttons, chips'),
    },
    border: {
      width: dim(1, 'borderWidth', 'Standard border / divider width'),
    },
    focus: {
      outline: {
        width: dim(2, 'borderWidth', 'Keyboard focus outline width'),
        offset: dim(2, 'spacing', 'Focus outline offset'),
      },
    },
  };
}

/** Tokens Studio — light/dark shadow effect styles. */
export function buildLayoutV2ShadowsExport() {
  const lightShadows: Record<string, ReturnType<typeof shadowValue>> = {};
  const darkShadows: Record<string, ReturnType<typeof shadowValue>> = {};
  for (const token of SHADOW_V2) {
    const leaf = token.name.replace(/^shadow\./, '');
    lightShadows[leaf] = shadowValue(token.light);
    darkShadows[leaf] = shadowValue(token.dark);
  }

  return {
    $name: 'AM Properties Layout V2 Shadows (Tokens Studio)',
    $description:
      'Clean Tokens Studio boxShadow tokens for Light and Dark effect styles. Cards/sections default to none. Not production CSS.',
    $instructions: [
      '1. Import Light and Dark token sets (or use $themes below).',
      '2. Create Figma Effect Styles from shadow.none / sm / md / lg.',
      '3. Assign Light set to Light theme and Dark set to Dark theme.',
      '4. Keep Color V2 separate — shadow colors are intentional black alphas.',
    ],
    meta: {
      productionChanged: false,
      roles: {
        none: 'Cards, page sections',
        sm: 'Subtle lift',
        md: 'Dropdowns, popovers, menus',
        lg: 'Modals, drawers, toasts',
      },
    },
    light: {
      shadow: lightShadows,
    },
    dark: {
      shadow: darkShadows,
    },
    $themes: [
      {
        name: 'Light',
        selectedTokenSets: {
          light: 'enabled',
          dark: 'disabled',
        },
      },
      {
        name: 'Dark',
        selectedTokenSets: {
          light: 'disabled',
          dark: 'enabled',
        },
      },
    ],
  };
}
