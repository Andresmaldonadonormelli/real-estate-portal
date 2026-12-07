'use client';

import LabShell from './LabShell';
import type { LabSectionId, LabVersion } from './nav';
import ArchiveSection from './sections/archive/ArchiveSection';
import ColorsArchiveSection from './sections/archive/ColorsArchiveSection';
import LayoutArchiveSection from './sections/archive/LayoutArchiveSection';
import TypographyArchiveSection from './sections/archive/TypographyArchiveSection';
import {
  BadgesIndicatorsSection,
  ButtonsArchiveSection,
  ButtonsSection,
  DropdownsTooltipsSection,
  InputsFormsSection,
  ModalsDrawersSection,
  SelectionControlsSection,
  TablesSection,
  TabsArchiveSection,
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
import { PlaceholderNote, SectionHeader } from './shared';

function VersionMissing({ version }: { version: LabVersion }) {
  return (
    <section className="ui-lab-section">
      <SectionHeader description={`No ${version} content for this section yet.`} />
      <PlaceholderNote title="Unavailable" detail="Pick another version tab, or keep the sidebar selection and switch when content exists." />
    </section>
  );
}

export default function UiLabPage() {
  return (
    <LabShell
      renderSection={(id: LabSectionId, version: LabVersion) => {
        if (id === 'foundations/colors') {
          if (version === 'archive') return <ColorsArchiveSection />;
          if (version === 'current') return <ColorsSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'foundations/typography') {
          if (version === 'archive') return <TypographyArchiveSection />;
          if (version === 'current') return <TypographySection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'foundations/spacing') {
          if (version === 'archive') return <LayoutArchiveSection kind="spacing" />;
          if (version === 'current') return <SpacingSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'foundations/radius') {
          if (version === 'archive') return <LayoutArchiveSection kind="radius" />;
          if (version === 'current') return <RadiusSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'foundations/borders-shadows') {
          if (version === 'archive') return <LayoutArchiveSection kind="borders-shadows" />;
          if (version === 'current') return <BordersShadowsSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'foundations/iconography') return version === 'current' ? <IconographySection /> : <VersionMissing version={version} />;

        if (id === 'components/buttons') {
          if (version === 'archive') return <ButtonsArchiveSection />;
          if (version === 'current') return <ButtonsSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'components/inputs-forms') return version === 'current' ? <InputsFormsSection /> : <VersionMissing version={version} />;
        if (id === 'components/selection-controls') return version === 'current' ? <SelectionControlsSection /> : <VersionMissing version={version} />;
        if (id === 'components/tabs-navigation') {
          if (version === 'archive') return <TabsArchiveSection />;
          if (version === 'current') return <TabsNavigationSection />;
          return <VersionMissing version={version} />;
        }
        if (id === 'components/badges-indicators') return version === 'current' ? <BadgesIndicatorsSection /> : <VersionMissing version={version} />;
        if (id === 'components/dropdowns-tooltips') return version === 'current' ? <DropdownsTooltipsSection /> : <VersionMissing version={version} />;
        if (id === 'components/modals-drawers') return version === 'current' ? <ModalsDrawersSection /> : <VersionMissing version={version} />;
        if (id === 'components/tables') return version === 'current' ? <TablesSection /> : <VersionMissing version={version} />;

        if (id === 'patterns/financial-metrics') return version === 'current' ? <FinancialMetricsSection /> : <VersionMissing version={version} />;
        if (id === 'patterns/charts') return version === 'current' ? <ChartsSection /> : <VersionMissing version={version} />;
        if (id === 'patterns/transaction-rows') return version === 'current' ? <TransactionRowsSection /> : <VersionMissing version={version} />;
        if (id === 'patterns/property-cards') return version === 'current' ? <PropertyCardsSection /> : <VersionMissing version={version} />;
        if (id === 'patterns/portfolio-insights') return version === 'current' ? <PortfolioInsightsSection /> : <VersionMissing version={version} />;
        if (id === 'patterns/empty-states') return version === 'current' ? <EmptyStatesSection /> : <VersionMissing version={version} />;

        if (id === 'archive/legacy') return <ArchiveSection />;

        return <VersionMissing version={version} />;
      }}
    />
  );
}
