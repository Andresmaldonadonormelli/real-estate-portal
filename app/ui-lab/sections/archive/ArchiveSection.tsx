'use client';

import { Collapsible, SectionHeader } from '../../shared';

export default function ArchiveSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader description="Index of superseded patterns. Prefer the Archive tab on the related component section when available." />

      <Collapsible title="Where archived content lives" defaultOpen>
        <ul className="ui-lab-findings">
          <li data-severity="info">
            <strong>Buttons → Archive</strong>
            <span>Quiet button and secondary pill variants.</span>
          </li>
          <li data-severity="info">
            <strong>Tabs & navigation → Archive</strong>
            <span>Unused .segmented control class.</span>
          </li>
          <li data-severity="info">
            <strong>Colors / Typography</strong>
            <span>No archived versions yet — use Current and Proposed tabs only.</span>
          </li>
        </ul>
      </Collapsible>
    </section>
  );
}
