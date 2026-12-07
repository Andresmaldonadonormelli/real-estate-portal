'use client';

import { Collapsible, SectionHeader } from '../../shared';

export default function ArchiveSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader description="Index of superseded foundations and patterns. Prefer the Archive tab on the related section when available." />

      <Collapsible title="Where archived content lives" defaultOpen>
        <ul className="ui-lab-findings">
          <li data-severity="info">
            <strong>Colors → Archive</strong>
            <span>Color V1 (lavender page, purple brand) — download design-tokens-archive-colors-v1.json.</span>
          </li>
          <li data-severity="info">
            <strong>Typography → Archive</strong>
            <span>Typography V1 (page 36px, compact 13px, no tracking) — archive typography JSON.</span>
          </li>
          <li data-severity="info">
            <strong>Spacing / Radius / Borders & shadows → Archive</strong>
            <span>Shared Layout V1 snapshot — design-tokens-archive-layout-v1.json.</span>
          </li>
          <li data-severity="info">
            <strong>Buttons → Archive</strong>
            <span>Quiet button and secondary pill variants.</span>
          </li>
          <li data-severity="info">
            <strong>Tabs & navigation → Archive</strong>
            <span>Unused .segmented control class.</span>
          </li>
        </ul>
      </Collapsible>
    </section>
  );
}
