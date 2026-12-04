'use client';

import { PlaceholderNote, SectionHeader } from '../../shared';

function PatternStub({ title, detail }: { title: string; detail: string }) {
  return (
    <section className="ui-lab-section">
      <SectionHeader system="current" title={title} description={detail} />
      <PlaceholderNote
        title="Planned pattern"
        detail="Will mount the real shared product modules with mock fixtures only — no production layout or financial logic changes."
      />
    </section>
  );
}

export function FinancialMetricsSection() {
  return <PatternStub title="Financial metrics" detail="KPI and cash figures using current type/color tokens from the product." />;
}

export function ChartsSection() {
  return <PatternStub title="Charts" detail="Shared chart foundations and legends from components/charts." />;
}

export function TransactionRowsSection() {
  return <PatternStub title="Transaction rows" detail="Ledger feed rows and month groups from ledger-workspace styles." />;
}

export function PropertyCardsSection() {
  return <PatternStub title="Property cards" detail="Portfolio and property preview cards from shared property components." />;
}

export function PortfolioInsightsSection() {
  return <PatternStub title="Portfolio insights" detail="Daily insight and pulse modules from the dashboard." />;
}

export function EmptyStatesSection() {
  return <PatternStub title="Empty states" detail="Empty ledger, documents, and connected-account states." />;
}
