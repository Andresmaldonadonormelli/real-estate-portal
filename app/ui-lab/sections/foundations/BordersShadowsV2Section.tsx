'use client';

import {
  BORDER_V2,
  LAYOUT_V2_MAPPINGS,
  LAYOUT_V2_NOTES,
  SHADOW_V2,
} from '../../foundations/v2/layoutSystem';
import { Collapsible, Meta, SectionHeader } from '../../shared';
import {
  LayoutV2DownloadActions,
  LayoutV2JsonPreviews,
  LayoutV2Surface,
  useLayoutV2Colors,
} from './layoutV2Shared';

export default function BordersShadowsV2Section() {
  const colors = useLayoutV2Colors();
  const borderMaps = LAYOUT_V2_MAPPINGS.filter(
    (row) =>
      row.existing.includes('border') ||
      row.existing.includes('focus') ||
      row.existing.includes('shadow') ||
      row.existing.toLowerCase().includes('modal/sheet'),
  );

  return (
    <section className="ui-lab-section ui-lab-layout-v2">
      <SectionHeader
        description="Proposed borders, focus rings, and elevation. Border/focus colors from Color V2. Cards default to shadow.none."
        actions={<LayoutV2DownloadActions />}
      />

      <Collapsible title="Direction" defaultOpen>
        <ul className="ui-lab-findings">
          {LAYOUT_V2_NOTES.map((note) => (
            <li key={note.title} data-severity={note.severity}>
              <strong>{note.title}</strong>
              <span>{note.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Borders & focus</h4>
        <Meta
          source="border.width · focus.outline · Color V2"
          used={`${BORDER_V2.focusRule}`}
        />
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-borders">
            <div className="ui-lab-layout-v2-border-card" style={{ border: `1px solid ${colors.border}` }}>
              <strong>border · 1px</strong>
              <code style={{ color: colors.textSecondary }}>semantic.color.border</code>
              <span style={{ color: colors.textSecondary }}>{colors.border}</span>
            </div>
            <div className="ui-lab-layout-v2-border-card" style={{ border: `1px solid ${colors.borderStrong}` }}>
              <strong>border-strong · 1px</strong>
              <code style={{ color: colors.textSecondary }}>semantic.color.border-strong</code>
              <span style={{ color: colors.textSecondary }}>{colors.borderStrong}</span>
            </div>
            <button
              type="button"
              className="ui-lab-layout-v2-focus-demo"
              style={{
                border: `1px solid ${colors.border}`,
                background: colors.surfaceSubtle,
                color: colors.text,
                outline: `2px solid ${colors.focus}`,
                outlineOffset: 2,
              }}
            >
              <strong>Focus ring</strong>
              <span style={{ color: colors.textSecondary }}>2px outline · 2px offset · {colors.focus}</span>
            </button>
          </div>
          <p className="ui-lab-layout-v2-note" style={{ color: colors.textSecondary }}>
            Widths: {BORDER_V2.width.name} = {BORDER_V2.width.px}px · {BORDER_V2.focusWidth.name} = {BORDER_V2.focusWidth.px}px ·{' '}
            {BORDER_V2.focusOffset.name} = {BORDER_V2.focusOffset.px}px. No new color tokens.
          </p>
        </LayoutV2Surface>
      </div>

      <div className="ui-lab-group">
        <h4>Shadow elevation</h4>
        <Meta source="shadow.none|sm|md|lg" used="Light and dark values differ; cards stay at none." />
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-shadow-grid">
            {SHADOW_V2.map((token) => {
              const shadow = colors.mode === 'light' ? token.cssLight : token.cssDark;
              return (
                <div
                  key={token.name}
                  className="ui-lab-layout-v2-shadow-card"
                  style={{
                    border: `1px solid ${colors.border}`,
                    background: colors.surface,
                    boxShadow: shadow === 'none' ? 'none' : shadow,
                  }}
                >
                  <code style={{ color: colors.textSecondary }}>{token.name}</code>
                  <strong style={{ fontSize: 14, letterSpacing: '-0.01em' }}>{token.role}</strong>
                  <span style={{ color: colors.textSecondary, fontSize: 12, lineHeight: '16px' }}>{token.usage}</span>
                  <em style={{ color: colors.textSecondary, fontSize: 11, fontStyle: 'normal', lineHeight: '14px' }}>
                    {colors.mode}: {shadow}
                  </em>
                </div>
              );
            })}
          </div>
        </LayoutV2Surface>
      </div>

      <Collapsible title="Migration mappings (borders & shadows)">
        <div className="ui-lab-layout-table" role="table">
          <div className="ui-lab-layout-table-head" role="row">
            <span role="columnheader">Existing</span>
            <span role="columnheader">Proposed</span>
            <span role="columnheader">Status</span>
          </div>
          {borderMaps.map((row) => (
            <div key={row.existing} className="ui-lab-layout-table-row static" role="row">
              <code role="cell">{row.existing}</code>
              <span role="cell">{row.proposed || '—'}</span>
              <span role="cell">{row.status}{row.detail ? ` · ${row.detail}` : ''}</span>
            </div>
          ))}
        </div>
      </Collapsible>

      <LayoutV2JsonPreviews />
    </section>
  );
}
