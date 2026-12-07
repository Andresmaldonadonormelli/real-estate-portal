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
        description="Current Layout V2 spacing & sizing from design-tokens.css — --space-0…20, control heights, icons. Specimens use production CSS variables."
        actions={<LayoutDownloadActions />}
      />

      <Collapsible title="Status & notes" defaultOpen>
        <FindingsList findings={SPACING_FINDINGS} />
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Space scale</h4>
        <Meta source="--space-0 … --space-20" used="2px optical (--space-0). Page: desktop 32 / mobile 16." />
        <ThemeSurface>
          <div className="ui-lab-space-row">
            {LAYOUT_SPACE.map((token) => (
              <button key={token.name} type="button" className="ui-lab-space-chip" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ width: `var(${token.name})` }} />
                <code>{token.name}</code>
                <span>{token.value}</span>
              </button>
            ))}
          </div>
          <div className="ui-lab-space-row" style={{ marginTop: 16 }}>
            <div className="ui-lab-space-chip" style={{ padding: 'var(--space-page-desktop)', flex: 1 }}>
              <code>--space-page-desktop</code>
              <span>padding: var(--space-page-desktop)</span>
            </div>
            <div className="ui-lab-space-chip" style={{ padding: 'var(--space-page-mobile)', flex: 1 }}>
              <code>--space-page-mobile</code>
              <span>padding: var(--space-page-mobile)</span>
            </div>
          </div>
        </ThemeSurface>
        <div className="ui-lab-stack">
          <TokenTable tokens={LAYOUT_SPACE} />
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Section / page padding</h4>
        <Meta source="--space-page-* · --theme-section-*" used="Page padding aliases + legacy section aliases." />
        <TokenTable tokens={LAYOUT_SECTION_SPACE} />
      </div>

      <div className="ui-lab-group">
        <h4>Control heights</h4>
        <Meta source="--control-height* · --table-row-* · --touch-min" used="sm 32 · desktop 40 · mobile 48 · touch 44." />
        <ThemeSurface>
          <div className="ui-lab-space-row">
            {LAYOUT_CONTROL_HEIGHTS.filter((t) =>
              ['--control-height-sm', '--control-height-desktop', '--control-height-mobile', '--touch-min'].includes(t.name)
            ).map((token) => (
              <div key={token.name} className="ui-lab-space-chip">
                <button
                  type="button"
                  style={{
                    height: `var(${token.name})`,
                    minWidth: 120,
                    borderRadius: 'var(--radius-control)',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-action)',
                    color: 'var(--color-action-text)',
                    font: 'var(--font-button)',
                  }}
                  onClick={() => copyText(token.name)}
                >
                  {token.value}
                </button>
                <code>{token.name}</code>
              </div>
            ))}
          </div>
        </ThemeSurface>
        <TokenTable tokens={LAYOUT_CONTROL_HEIGHTS} />
      </div>

      <div className="ui-lab-group">
        <h4>Icon sizes</h4>
        <Meta source="--icon-xs … --icon-xl" used="12 / 16 / 20 / 24 / 32. Nav aliases lg." />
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
