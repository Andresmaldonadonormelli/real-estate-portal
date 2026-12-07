export type LabVersion = 'current' | 'proposed' | 'archive';

export type LabSectionId =
  | 'foundations/colors'
  | 'foundations/typography'
  | 'foundations/spacing'
  | 'foundations/radius'
  | 'foundations/borders-shadows'
  | 'foundations/iconography'
  | 'components/buttons'
  | 'components/inputs-forms'
  | 'components/selection-controls'
  | 'components/tabs-navigation'
  | 'components/badges-indicators'
  | 'components/dropdowns-tooltips'
  | 'components/modals-drawers'
  | 'components/tables'
  | 'patterns/financial-metrics'
  | 'patterns/charts'
  | 'patterns/transaction-rows'
  | 'patterns/property-cards'
  | 'patterns/portfolio-insights'
  | 'patterns/empty-states'
  | 'archive/legacy';

export type LabNavItem = {
  id: LabSectionId;
  label: string;
  /** Available version tabs for this sidebar section. */
  versions: LabVersion[];
  status?: 'ready' | 'partial' | 'planned';
};

export type LabNavGroup = {
  id: string;
  label: string;
  items: LabNavItem[];
};

export const DEFAULT_SECTION: LabSectionId = 'foundations/colors';

export const LAB_NAV: LabNavGroup[] = [
  {
    id: 'foundations',
    label: 'Foundations',
    items: [
      { id: 'foundations/colors', label: 'Colors', versions: ['current', 'archive'], status: 'ready' },
      { id: 'foundations/typography', label: 'Typography', versions: ['current', 'archive'], status: 'ready' },
      { id: 'foundations/spacing', label: 'Spacing & sizing', versions: ['current', 'archive'], status: 'ready' },
      { id: 'foundations/radius', label: 'Radius', versions: ['current', 'archive'], status: 'ready' },
      { id: 'foundations/borders-shadows', label: 'Borders & shadows', versions: ['current', 'archive'], status: 'ready' },
      { id: 'foundations/iconography', label: 'Iconography', versions: ['current'], status: 'planned' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    items: [
      { id: 'components/buttons', label: 'Buttons', versions: ['current', 'archive'], status: 'ready' },
      { id: 'components/inputs-forms', label: 'Inputs & forms', versions: ['current'], status: 'planned' },
      { id: 'components/selection-controls', label: 'Selection controls', versions: ['current'], status: 'partial' },
      { id: 'components/tabs-navigation', label: 'Tabs & navigation', versions: ['current', 'archive'], status: 'partial' },
      { id: 'components/badges-indicators', label: 'Badges & indicators', versions: ['current'], status: 'ready' },
      { id: 'components/dropdowns-tooltips', label: 'Dropdowns & tooltips', versions: ['current'], status: 'planned' },
      { id: 'components/modals-drawers', label: 'Modals & drawers', versions: ['current'], status: 'partial' },
      { id: 'components/tables', label: 'Tables', versions: ['current'], status: 'planned' },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    items: [
      { id: 'patterns/financial-metrics', label: 'Financial metrics', versions: ['current'], status: 'planned' },
      { id: 'patterns/charts', label: 'Charts', versions: ['current'], status: 'planned' },
      { id: 'patterns/transaction-rows', label: 'Transaction rows', versions: ['current'], status: 'planned' },
      { id: 'patterns/property-cards', label: 'Property cards', versions: ['current'], status: 'planned' },
      { id: 'patterns/portfolio-insights', label: 'Portfolio insights', versions: ['current'], status: 'planned' },
      { id: 'patterns/empty-states', label: 'Empty states', versions: ['current'], status: 'planned' },
    ],
  },
  {
    id: 'archive',
    label: 'Archive',
    items: [
      { id: 'archive/legacy', label: 'Superseded & legacy', versions: ['archive'], status: 'partial' },
    ],
  },
];

const LEGACY_HASH_REDIRECTS: Record<string, { section: LabSectionId; version: LabVersion }> = {
  'playground/design-explorations': { section: 'foundations/colors', version: 'current' },
  'playground/color-v2': { section: 'foundations/colors', version: 'current' },
  'playground/typography-v2': { section: 'foundations/typography', version: 'current' },
};

export function findSection(id: string | null | undefined): LabNavItem {
  const match = LAB_NAV.flatMap((group) => group.items).find((item) => item.id === id);
  return match ?? LAB_NAV[0].items[0];
}

/** Default tab: Current when available, otherwise Proposed, otherwise first listed. */
export function defaultVersion(item: LabNavItem): LabVersion {
  if (item.versions.includes('current')) return 'current';
  if (item.versions.includes('proposed')) return 'proposed';
  return item.versions[0];
}

export function resolveVersion(item: LabNavItem, version: string | null | undefined): LabVersion {
  if (version === 'current' || version === 'proposed' || version === 'archive') {
    if (item.versions.includes(version)) return version;
    // Legacy Proposed hashes for foundations that shipped → Current
    if (version === 'proposed' && item.versions.includes('current')) return 'current';
  }
  return defaultVersion(item);
}

export function parseHash(hash: string): { section: LabSectionId; version: LabVersion } {
  const raw = hash.replace(/^#/, '').replace(/^\//, '');
  if (!raw) {
    const section = findSection(DEFAULT_SECTION);
    return { section: section.id, version: defaultVersion(section) };
  }

  const legacy = LEGACY_HASH_REDIRECTS[raw];
  if (legacy) return legacy;

  const parts = raw.split('/');
  // foundations/colors/proposed  OR  foundations/colors
  if (parts.length >= 3) {
    const sectionId = `${parts[0]}/${parts[1]}` as LabSectionId;
    const section = findSection(sectionId);
    return { section: section.id, version: resolveVersion(section, parts[2]) };
  }

  const section = findSection(raw as LabSectionId);
  return { section: section.id, version: defaultVersion(section) };
}

export function buildHash(section: LabSectionId, version: LabVersion) {
  return `#${section}/${version}`;
}

export function versionLabel(version: LabVersion) {
  if (version === 'proposed') return 'Proposed';
  if (version === 'archive') return 'Archive';
  return 'Current';
}
