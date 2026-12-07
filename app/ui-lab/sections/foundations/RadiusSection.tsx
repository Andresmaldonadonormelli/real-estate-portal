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
        description="Current Layout V2 corner-radius tokens (0·4·8·12·16·24·pill). Specimens use var(--radius-*). Download shares the combined layout JSON."
        actions={<LayoutDownloadActions />}
      />

      <Collapsible title="Status & notes" defaultOpen>
        <FindingsList findings={RADIUS_FINDINGS} />
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Radius scale</h4>
        <Meta source="--radius-* in design-tokens.css" used="Cards/modules/shell remapped to 12 (lg). Popover 16 · large 24." />
        <ThemeSurface>
          <div className="ui-lab-radius-grid">
            {core.map((token) => (
              <button key={token.name} type="button" className="ui-lab-radius-card" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ borderRadius: `var(${token.name})` }} />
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
          <li data-severity="info"><strong>Buttons / chips</strong><span>--radius-pill</span></li>
          <li data-severity="info"><strong>Inputs</strong><span>--radius-control-compact (md · 8)</span></li>
          <li data-severity="info"><strong>Cards / dropdowns</strong><span>--radius-card / --radius-control (lg · 12)</span></li>
          <li data-severity="info"><strong>Popovers</strong><span>--radius-popover (xl · 16)</span></li>
          <li data-severity="info"><strong>Modals / drawers</strong><span>--radius-large / --radius-sheet (2xl · 24)</span></li>
          <li data-severity="info"><strong>Charts / checkboxes</strong><span>--radius-bar (sm · 4)</span></li>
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
