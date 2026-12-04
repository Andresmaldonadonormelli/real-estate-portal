'use client';

import LabShell from './LabShell';
import V2ColorBoard from './foundations/V2ColorBoard';
import type { LabSectionId } from './nav';
import ArchiveSection from './sections/archive/ArchiveSection';
import TypographyV2Section from './sections/playground/TypographyV2Section';
import {
  BadgesIndicatorsSection,
  ButtonsSection,
  DropdownsTooltipsSection,
  InputsFormsSection,
  ModalsDrawersSection,
  SelectionControlsSection,
  TablesSection,
  TabsNavigationSection,
} from './sections/components/ComponentSections';
import BordersShadowsSection from './sections/foundations/BordersShadowsSection';
import ColorsSection from './sections/foundations/ColorsSection';
import IconographySection from './sections/foundations/IconographySection';
import RadiusSection from './sections/foundations/RadiusSection';
import SpacingSection from './sections/foundations/SpacingSection';
import TypographySection from './sections/foundations/TypographySection';
import {
  ChartsSection,
  EmptyStatesSection,
  FinancialMetricsSection,
  PortfolioInsightsSection,
  PropertyCardsSection,
  TransactionRowsSection,
} from './sections/patterns/PatternSections';

const SECTIONS: Record<LabSectionId, () => React.ReactElement> = {
  'foundations/colors': ColorsSection,
  'foundations/typography': TypographySection,
  'foundations/spacing': SpacingSection,
  'foundations/radius': RadiusSection,
  'foundations/borders-shadows': BordersShadowsSection,
  'foundations/iconography': IconographySection,
  'components/buttons': ButtonsSection,
  'components/inputs-forms': InputsFormsSection,
  'components/selection-controls': SelectionControlsSection,
  'components/tabs-navigation': TabsNavigationSection,
  'components/badges-indicators': BadgesIndicatorsSection,
  'components/dropdowns-tooltips': DropdownsTooltipsSection,
  'components/modals-drawers': ModalsDrawersSection,
  'components/tables': TablesSection,
  'patterns/financial-metrics': FinancialMetricsSection,
  'patterns/charts': ChartsSection,
  'patterns/transaction-rows': TransactionRowsSection,
  'patterns/property-cards': PropertyCardsSection,
  'patterns/portfolio-insights': PortfolioInsightsSection,
  'patterns/empty-states': EmptyStatesSection,
  'playground/color-v2': V2ColorBoard,
  'playground/typography-v2': TypographyV2Section,
  'archive/legacy': ArchiveSection,
};

export default function UiLabPage() {
  return (
    <LabShell
      renderSection={(id) => {
        const Section = SECTIONS[id];
        return <Section />;
      }}
    />
  );
}
