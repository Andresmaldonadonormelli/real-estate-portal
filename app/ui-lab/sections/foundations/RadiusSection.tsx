'use client';

import { HARDCODED_RADIUS, LAYOUT_RADIUS, RADIUS_FINDINGS } from '../../foundations/layoutAudit';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText } from '../../shared';
import {
  FindingsList,
  HardcodedTable,
  LayoutDownloadActions,
  LayoutJsonPreview,
  TokenTable,
} from './layoutShared';

export default function RadiusSection() {
  const core = LAYOUT_RADIUS.filter((token) => token.group === 'radius');
  const aliases = LAYOUT_RADIUS.filter((token) => token.group === 'radius-alias');

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Current corner-radius tokens and hardcoded one-offs across buttons, inputs, cards, and sheets. Download shares the combined layout foundations JSON."
        actions={<LayoutDownloadActions />}
      />

      <Collapsible title="Audit findings" defaultOpen>
        <FindingsList findings={RADIUS_FINDINGS} />
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Radius scale</h4>
        <Meta source="--radius-* in design-tokens.css" used="Pill for full-round; sheet aliases large." />
        <ThemeSurface>
          <div className="ui-lab-radius-grid">
            {core.map((token) => (
              <button key={token.name} type="button" className="ui-lab-radius-card" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ borderRadius: token.resolvesTo || token.value }} />
                <code>{token.name}</code>
                <span>{token.resolvesTo || token.value}</span>
                {token.note ? <em>{token.note}</em> : null}
              </button>
            ))}
          </div>
        </ThemeSurface>
        <div className="ui-lab-stack">
          <TokenTable tokens={core} />
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Where tokens land</h4>
        <ul className="ui-lab-findings">
          <li data-severity="info"><strong>Buttons</strong><span>Mostly --radius-pill; some control radii on quiet/secondary.</span></li>
          <li data-severity="info"><strong>Inputs</strong><span>--radius-control / --radius-control-compact.</span></li>
          <li data-severity="info"><strong>Cards / modules</strong><span>--radius-card, --radius-module, --radius-large.</span></li>
          <li data-severity="info"><strong>Dropdowns</strong><span>--radius-control on menus and popovers.</span></li>
          <li data-severity="info"><strong>Modals / drawers</strong><span>--radius-large / --radius-sheet; some sheets inherit large.</span></li>
        </ul>
      </div>

      <Collapsible title="Legacy aliases">
        <TokenTable tokens={aliases} />
      </Collapsible>

      <Collapsible title="Hardcoded radii">
        <Meta source="border-radius literals" used="Values that skip --radius-* tokens." />
        <HardcodedTable rows={HARDCODED_RADIUS} />
      </Collapsible>

      <LayoutJsonPreview />
    </section>
  );
}
