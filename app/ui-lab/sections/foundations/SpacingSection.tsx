'use client';

import {
  HARDCODED_SIZING,
  HARDCODED_SPACE,
  LAYOUT_CONTROL_HEIGHTS,
  LAYOUT_ICON_SIZES,
  LAYOUT_SECTION_SPACE,
  LAYOUT_SPACE,
  SPACING_FINDINGS,
} from '../../foundations/layoutAudit';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText } from '../../shared';
import {
  FindingsList,
  HardcodedTable,
  LayoutDownloadActions,
  LayoutJsonPreview,
  TokenTable,
} from './layoutShared';

export default function SpacingSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Current spacing & sizing from design-tokens.css — scale, control heights, icons, and hardcoded gaps. Combined layout JSON includes radius, borders, and shadows too."
        actions={<LayoutDownloadActions />}
      />

      <Collapsible title="Audit findings" defaultOpen>
        <FindingsList findings={SPACING_FINDINGS} />
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Space scale</h4>
        <Meta source="--space-1 … --space-10" used="4px base. No space-7 / space-9." />
        <ThemeSurface>
          <div className="ui-lab-space-row">
            {LAYOUT_SPACE.map((token) => (
              <button key={token.name} type="button" className="ui-lab-space-chip" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ width: token.value }} />
                <code>{token.name}</code>
                <span>{token.value}</span>
              </button>
            ))}
          </div>
        </ThemeSurface>
        <div className="ui-lab-stack">
          <TokenTable tokens={LAYOUT_SPACE} />
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Section padding & gaps</h4>
        <Meta source="--theme-section-*" used="Legacy aliases into the space scale." />
        <TokenTable tokens={LAYOUT_SECTION_SPACE} />
      </div>

      <div className="ui-lab-group">
        <h4>Control heights</h4>
        <Meta source="--control-height*" used="Buttons, inputs, segments, tabs, nav. Mobile ≤767px raises primary control height to 48px." />
        <TokenTable tokens={LAYOUT_CONTROL_HEIGHTS} />
      </div>

      <div className="ui-lab-group">
        <h4>Icon sizes</h4>
        <Meta source="--icon-sm / md / nav" used="Tokenized sizes vs Lucide size props in components." />
        <TokenTable tokens={LAYOUT_ICON_SIZES} />
      </div>

      <Collapsible title="Hardcoded spacing">
        <Meta source="padding / margin / gap literals" used="Common raw px clusters outside --space-*." />
        <HardcodedTable rows={HARDCODED_SPACE} />
      </Collapsible>

      <Collapsible title="Hardcoded heights & icon props">
        <Meta source="min-height / height / Lucide size={…}" used="Table rows, touch targets, and icons that skip tokens." />
        <HardcodedTable rows={HARDCODED_SIZING} valueLabel="Pattern" />
      </Collapsible>

      <LayoutJsonPreview />
    </section>
  );
}
