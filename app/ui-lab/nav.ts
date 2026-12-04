export type LabSystem = 'current' | 'proposed' | 'archive';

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
  | 'playground/color-v2'
  | 'playground/typography-v2'
  | 'archive/legacy';

export type LabNavItem = {
  id: LabSectionId;
  label: string;
  system: LabSystem;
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
      { id: 'foundations/colors', label: 'Colors', system: 'current', status: 'ready' },
      { id: 'foundations/typography', label: 'Typography', system: 'current', status: 'ready' },
      { id: 'foundations/spacing', label: 'Spacing & sizing', system: 'current', status: 'ready' },
      { id: 'foundations/radius', label: 'Radius', system: 'current', status: 'ready' },
      { id: 'foundations/borders-shadows', label: 'Borders & shadows', system: 'current', status: 'ready' },
      { id: 'foundations/iconography', label: 'Iconography', system: 'current', status: 'planned' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    items: [
      { id: 'components/buttons', label: 'Buttons', system: 'current', status: 'ready' },
      { id: 'components/inputs-forms', label: 'Inputs & forms', system: 'current', status: 'planned' },
      { id: 'components/selection-controls', label: 'Selection controls', system: 'current', status: 'partial' },
      { id: 'components/tabs-navigation', label: 'Tabs & navigation', system: 'current', status: 'partial' },
      { id: 'components/badges-indicators', label: 'Badges & indicators', system: 'current', status: 'ready' },
      { id: 'components/dropdowns-tooltips', label: 'Dropdowns & tooltips', system: 'current', status: 'planned' },
      { id: 'components/modals-drawers', label: 'Modals & drawers', system: 'current', status: 'partial' },
      { id: 'components/tables', label: 'Tables', system: 'current', status: 'planned' },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    items: [
      { id: 'patterns/financial-metrics', label: 'Financial metrics', system: 'current', status: 'planned' },
      { id: 'patterns/charts', label: 'Charts', system: 'current', status: 'planned' },
      { id: 'patterns/transaction-rows', label: 'Transaction rows', system: 'current', status: 'planned' },
      { id: 'patterns/property-cards', label: 'Property cards', system: 'current', status: 'planned' },
      { id: 'patterns/portfolio-insights', label: 'Portfolio insights', system: 'current', status: 'planned' },
      { id: 'patterns/empty-states', label: 'Empty states', system: 'current', status: 'planned' },
    ],
  },
  {
    id: 'playground',
    label: 'Playground',
    items: [
      { id: 'playground/color-v2', label: 'Color V2', system: 'proposed', status: 'ready' },
      { id: 'playground/typography-v2', label: 'Typography V2', system: 'proposed', status: 'ready' },
    ],
  },
  {
    id: 'archive',
    label: 'Archive',
    items: [
      { id: 'archive/legacy', label: 'Superseded & legacy', system: 'archive', status: 'partial' },
    ],
  },
];

export function findSection(id: string | null | undefined): LabNavItem {
  const match = LAB_NAV.flatMap((group) => group.items).find((item) => item.id === id);
  return match ?? LAB_NAV[0].items[0];
}

export function systemLabel(system: LabSystem) {
  if (system === 'proposed') return 'Proposed';
  if (system === 'archive') return 'Archived';
  return 'Current';
}
