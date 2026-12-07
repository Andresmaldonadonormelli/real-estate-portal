/**
 * Typography V2 reference styles — source for Current catalog alignment.
 * Production tokens live in app/design-tokens.css (already applied).
 */

export type TrackingToken = {
  name: string;
  percent: number;
  em: string;
  css: string;
};

export type TypeV2Style = {
  id: string;
  group: 'financial' | 'heading' | 'body' | 'small' | 'caption';
  name: string;
  fontFamily: 'Inter';
  fontSize: number;
  lineHeight: number;
  fontWeight: 400 | 500 | 600;
  letterSpacingPercent: number;
  trackingToken: string;
  mobileFontSize?: number;
  mobileLineHeight?: number;
  tabularNums?: boolean;
  sample: string;
  note?: string;
};

export type TypeV2Mapping = {
  existing: string;
  proposed: string;
  status: 'map' | 'absorb' | 'retire';
  detail: string;
};

/** Standardized letter-spacing tokens (percent of font size → em for CSS). */
export const TRACKING_V2: TrackingToken[] = [
  { name: 'tracking.tight-4', percent: -4, em: '-0.04em', css: 'var(--tracking-tight-4, -0.04em)' },
  { name: 'tracking.tight-3', percent: -3, em: '-0.03em', css: 'var(--tracking-tight-3, -0.03em)' },
  { name: 'tracking.tight-2', percent: -2, em: '-0.02em', css: 'var(--tracking-tight-2, -0.02em)' },
  { name: 'tracking.tight-1', percent: -1, em: '-0.01em', css: 'var(--tracking-tight-1, -0.01em)' },
  { name: 'tracking.normal', percent: 0, em: '0em', css: 'var(--tracking-normal, 0em)' },
];

function trackingName(percent: number) {
  if (percent === -4) return 'tracking.tight-4';
  if (percent === -3) return 'tracking.tight-3';
  if (percent === -2) return 'tracking.tight-2';
  if (percent === -1) return 'tracking.tight-1';
  return 'tracking.normal';
}

/**
 * Mobile line heights keep the desktop size→line ratio, rounded to whole px.
 * Display 56/60 → 44/47; Large 36/40 → 32/36; Page 32/38 → 28/33.
 */
export const TYPE_V2_STYLES: TypeV2Style[] = [
  {
    id: 'financial.display',
    group: 'financial',
    name: 'Display',
    fontFamily: 'Inter',
    fontSize: 56,
    lineHeight: 60,
    fontWeight: 600,
    letterSpacingPercent: -4,
    trackingToken: trackingName(-4),
    mobileFontSize: 44,
    mobileLineHeight: 47,
    tabularNums: true,
    sample: '$128,450',
    note: 'Hero financial figures. Tabular numerals.',
  },
  {
    id: 'financial.large',
    group: 'financial',
    name: 'Large',
    fontFamily: 'Inter',
    fontSize: 36,
    lineHeight: 40,
    fontWeight: 600,
    letterSpacingPercent: -3,
    trackingToken: trackingName(-3),
    mobileFontSize: 32,
    mobileLineHeight: 36,
    tabularNums: true,
    sample: '$12,450',
    note: 'Primary KPI / cash totals. Replaces KPI + many page-title number uses.',
  },
  {
    id: 'financial.small',
    group: 'financial',
    name: 'Small',
    fontFamily: 'Inter',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: 600,
    letterSpacingPercent: -2,
    trackingToken: trackingName(-2),
    tabularNums: true,
    sample: '$2,480',
    note: 'Secondary financial emphasis at section scale.',
  },
  {
    id: 'heading.page',
    group: 'heading',
    name: 'Page',
    fontFamily: 'Inter',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: 600,
    letterSpacingPercent: -3,
    trackingToken: trackingName(-3),
    mobileFontSize: 28,
    mobileLineHeight: 33,
    sample: 'Portfolio overview',
    note: 'Page titles (was 36px — intentionally tighter).',
  },
  {
    id: 'heading.section',
    group: 'heading',
    name: 'Section',
    fontFamily: 'Inter',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 600,
    letterSpacingPercent: -2,
    trackingToken: trackingName(-2),
    sample: 'Cash flow',
  },
  {
    id: 'heading.title',
    group: 'heading',
    name: 'Title',
    fontFamily: 'Inter',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: 600,
    letterSpacingPercent: -1,
    trackingToken: trackingName(-1),
    sample: 'Property details',
  },
  {
    id: 'body.regular',
    group: 'body',
    name: 'Regular',
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 400,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    sample: 'Body copy for longer reading and form descriptions.',
  },
  {
    id: 'body.medium',
    group: 'body',
    name: 'Medium',
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    sample: 'Control / button label',
    note: 'Absorbs control + button roles (same size/line as body; medium weight).',
  },
  {
    id: 'small.regular',
    group: 'small',
    name: 'Regular',
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 400,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    sample: 'Supporting text and secondary metadata.',
    note: 'Absorbs compact (13px) into 14px.',
  },
  {
    id: 'small.medium',
    group: 'small',
    name: 'Medium',
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    sample: 'Emphasized supporting text',
  },
  {
    id: 'caption.regular',
    group: 'caption',
    name: 'Regular',
    fontFamily: 'Inter',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: 400,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    sample: 'Label / caption',
  },
  {
    id: 'caption.medium',
    group: 'caption',
    name: 'Medium',
    fontFamily: 'Inter',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: 500,
    letterSpacingPercent: 0,
    trackingToken: trackingName(0),
    tabularNums: true,
    sample: 'TABLE HEADER',
    note: 'Table headers and dense meta. Tabular numerals when numeric.',
  },
];

export const TYPE_V2_GROUP_LABELS: Record<TypeV2Style['group'], string> = {
  financial: 'Financial',
  heading: 'Heading',
  body: 'Body',
  small: 'Small',
  caption: 'Caption',
};

/** Existing production roles / tokens → proposed V2 text styles. */
export const TYPE_V2_MAPPING: TypeV2Mapping[] = [
  { existing: '--type-display-* (Display)', proposed: 'financial.display', status: 'map', detail: '56→56 desktop; mobile 44 kept. Line becomes 60 / 47. Tracking -4%.' },
  { existing: '--type-kpi-* (KPI)', proposed: 'financial.large', status: 'map', detail: 'Alias of page title today → dedicated financial large (36/40).' },
  { existing: 'Large numeric page-title uses', proposed: 'financial.large', status: 'map', detail: 'Cash/KPI figures that used page-title size move to Financial Large.' },
  { existing: '--type-page-title-* (Page title)', proposed: 'heading.page', status: 'map', detail: '36/1.2 → 32/38. Mobile 32 → 28.' },
  { existing: '--type-section-title-* (Section title)', proposed: 'heading.section', status: 'map', detail: '24 kept; line 1.25 → 30px. Tracking -2%.' },
  { existing: 'Section-scale money figures', proposed: 'financial.small', status: 'map', detail: 'When section title size was used for currency, prefer Financial Small.' },
  { existing: '--type-card-title-* (Card title)', proposed: 'heading.title', status: 'map', detail: '18 kept; line → 24. Tracking -1%.' },
  { existing: '--type-body-* / --font-body', proposed: 'body.regular', status: 'map', detail: '16/1.5 → 16/24. Tracking 0.' },
  { existing: '--type-control-* / --type-button-* / --font-button', proposed: 'body.medium', status: 'absorb', detail: 'Same 16/24 as body; weight 500. Retire separate control/button size tokens; drop mobile 15px one-off.' },
  { existing: '--type-small-* / --font-small', proposed: 'small.regular', status: 'map', detail: '14/1.45 → 14/20.' },
  { existing: '--type-compact-* / --font-compact', proposed: 'small.regular', status: 'absorb', detail: '13px half-step removed; use Small Regular (14).' },
  { existing: '--type-label-* / --font-label / --type-caption-*', proposed: 'caption.regular', status: 'absorb', detail: 'Caption absorbs label + caption aliases.' },
  { existing: '--type-table-header-*', proposed: 'caption.medium', status: 'map', detail: '12 with medium weight + tabular nums; tracking 0 (replaces 0.5px).' },
  { existing: 'Ad-hoc letter-spacing (-0.045…0.12em)', proposed: 'tracking.* tokens', status: 'map', detail: 'Standardize on tight-4 / tight-3 / tight-2 / tight-1 / normal.' },
  { existing: 'Hardcoded 10–11.5px', proposed: 'caption.regular or caption.medium', status: 'retire', detail: 'Bump to 12 caption rather than keep sub-label sizes.' },
  { existing: 'Hardcoded 17 / 20 / 26px', proposed: 'heading.title / heading.section / financial.small', status: 'retire', detail: 'Snap to nearest V2 style.' },
];

export const TYPE_V2_NOTES = [
  {
    severity: 'info' as const,
    title: 'Aliases collapsed',
    detail: 'KPI → Financial Large; Button/Control → Body Medium; Caption/Label → Caption Regular; Table header → Caption Medium; Compact absorbed into Small Regular.',
  },
  {
    severity: 'info' as const,
    title: 'Letter-spacing tokens',
    detail: 'Five tracking steps (-4% … 0%) replace ad-hoc em/px tracking in product CSS.',
  },
  {
    severity: 'info' as const,
    title: 'Tabular numerals',
    detail: 'Financial Display/Large/Small and Caption Medium set font-variant-numeric: tabular-nums for money and tables.',
  },
  {
    severity: 'warning' as const,
    title: 'Not applied to production',
    detail: 'Current Foundations → Typography still documents live tokens. Import this V2 into Figma as text styles, refine, then cut over.',
  },
];

function weightKey(weight: number) {
  if (weight === 500) return 'medium';
  if (weight === 600) return 'semibold';
  return 'regular';
}

/**
 * Tokens Studio–compatible export for native Figma Text Styles.
 * Composite `$type: typography` tokens reference dimension primitives.
 */
export function buildTypographyV2Export() {
  const fontSizes: Record<string, Record<string, unknown>> = {};
  const lineHeights: Record<string, Record<string, unknown>> = {};
  const textStyles: Record<string, Record<string, unknown>> = {};

  for (const style of TYPE_V2_STYLES) {
    const [group, name] = style.id.split('.') as [string, string];
    if (!fontSizes[group]) fontSizes[group] = {};
    if (!lineHeights[group]) lineHeights[group] = {};
    if (!textStyles[group]) textStyles[group] = {};

    fontSizes[group][name] = {
      $type: 'fontSizes',
      $value: String(style.fontSize),
    };
    lineHeights[group][name] = {
      $type: 'lineHeights',
      $value: String(style.lineHeight),
    };

    if (style.mobileFontSize != null) {
      fontSizes[group][`${name}-mobile`] = {
        $type: 'fontSizes',
        $value: String(style.mobileFontSize),
        $description: `Mobile override ≤767px for ${style.id}`,
      };
    }
    if (style.mobileLineHeight != null) {
      lineHeights[group][`${name}-mobile`] = {
        $type: 'lineHeights',
        $value: String(style.mobileLineHeight),
        $description: 'Proportional to desktop ratio, rounded px',
      };
    }

    const figmaName = style.name;
    textStyles[group][figmaName] = {
      $type: 'typography',
      $value: {
        fontFamily: '{fontFamilies.sans}',
        fontWeight: `{fontWeights.${weightKey(style.fontWeight)}}`,
        fontSize: `{fontSizes.${group}.${name}}`,
        lineHeight: `{lineHeights.${group}.${name}}`,
        letterSpacing: `{letterSpacing.${style.trackingToken.replace(/^tracking\./, '')}}`,
      },
      $description: [
        style.note,
        style.tabularNums ? 'Use tabular numerals (tnum).' : null,
        style.mobileFontSize != null
          ? `Mobile: ${style.mobileFontSize}/${style.mobileLineHeight}`
          : null,
      ]
        .filter(Boolean)
        .join(' '),
      $extensions: {
        'com.figma': {
          textStyleName: `${TYPE_V2_GROUP_LABELS[style.group]}/${style.name}`,
          fontVariantNumeric: style.tabularNums ? 'tabular-nums' : 'normal',
        },
        'com.am-properties.typography-v2': {
          id: style.id,
          letterSpacingPercent: style.letterSpacingPercent,
          mobileFontSize: style.mobileFontSize ?? null,
          mobileLineHeight: style.mobileLineHeight ?? null,
          tabularNums: Boolean(style.tabularNums),
        },
      },
    };

    if (style.mobileFontSize != null && style.mobileLineHeight != null) {
      textStyles[group][`${figmaName} Mobile`] = {
        $type: 'typography',
        $value: {
          fontFamily: '{fontFamilies.sans}',
          fontWeight: `{fontWeights.${weightKey(style.fontWeight)}}`,
          fontSize: `{fontSizes.${group}.${name}-mobile}`,
          lineHeight: `{lineHeights.${group}.${name}-mobile}`,
          letterSpacing: `{letterSpacing.${style.trackingToken.replace(/^tracking\./, '')}}`,
        },
        $description: `Mobile text style for ${TYPE_V2_GROUP_LABELS[style.group]}/${style.name}`,
        $extensions: {
          'com.figma': {
            textStyleName: `${TYPE_V2_GROUP_LABELS[style.group]}/${style.name} · Mobile`,
            fontVariantNumeric: style.tabularNums ? 'tabular-nums' : 'normal',
          },
        },
      };
    }
  }

  const letterSpacing = Object.fromEntries(
    TRACKING_V2.map((token) => [
      token.name.replace(/^tracking\./, ''),
      {
        $type: 'letterSpacing',
        $value: `${token.percent}%`,
        $description: `${token.percent}% of font size (${token.em})`,
      },
    ])
  );

  return {
    $name: 'AM Properties Typography V2 (proposed)',
    $description:
      'Proposed Inter text styles for Tokens Studio → Figma native Text Styles. Not applied to production CSS.',
    $instructions: [
      '1. In Tokens Studio, import this file as a new token set (Typography V2).',
      '2. Create styles from composite typography tokens (Financial/*, Heading/*, Body/*, Small/*, Caption/*).',
      '3. Apply mobile variants via mode or separate Mobile text styles where provided.',
      '4. Enable tabular figures on Financial styles and Caption Medium in Figma OpenType features.',
      '5. Do not sync back to production until the scale is approved.',
    ],
    meta: {
      productionChanged: false,
      fontFamily: 'Inter',
      mobileBreakpoint: 'max-width: 767px',
      source: 'UI Lab Playground · Typography V2',
    },
    fontFamilies: {
      sans: {
        $type: 'fontFamilies',
        $value: 'Inter',
      },
    },
    fontWeights: {
      regular: { $type: 'fontWeights', $value: '400' },
      medium: { $type: 'fontWeights', $value: '500' },
      semibold: { $type: 'fontWeights', $value: '600' },
    },
    fontSizes,
    lineHeights,
    letterSpacing,
    // Composite text styles (Tokens Studio → Figma Text Styles)
    Financial: textStyles.financial,
    Heading: textStyles.heading,
    Body: textStyles.body,
    Small: textStyles.small,
    Caption: textStyles.caption,
    $metadata: {
      tokenSetOrder: [
        'fontFamilies',
        'fontWeights',
        'fontSizes',
        'lineHeights',
        'letterSpacing',
        'Financial',
        'Heading',
        'Body',
        'Small',
        'Caption',
      ],
    },
    mapping: TYPE_V2_MAPPING,
    notes: TYPE_V2_NOTES,
    styles: TYPE_V2_STYLES.map((style) => ({
      id: style.id,
      figmaName: `${TYPE_V2_GROUP_LABELS[style.group]}/${style.name}`,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      fontWeight: style.fontWeight,
      letterSpacing: `${style.letterSpacingPercent}%`,
      letterSpacingEm: TRACKING_V2.find((t) => t.name === style.trackingToken)?.em,
      mobileFontSize: style.mobileFontSize ?? null,
      mobileLineHeight: style.mobileLineHeight ?? null,
      tabularNums: Boolean(style.tabularNums),
      note: style.note ?? null,
    })),
  };
}
