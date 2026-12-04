'use client';

import {
  CONTROL_HEIGHT_V2,
  ICON_SIZE_V2,
  LAYOUT_V2_MAPPINGS,
  LAYOUT_V2_NOTES,
  PAGE_PADDING_V2,
  SPACE_V2,
  TABLE_ROW_V2,
  TOUCH_V2,
} from '../../foundations/v2/layoutSystem';
import { Collapsible, Meta, SectionHeader, copyText } from '../../shared';
import {
  LayoutV2DownloadActions,
  LayoutV2JsonPreviews,
  LayoutV2Surface,
  useLayoutV2Colors,
} from './layoutV2Shared';

export default function SpacingV2Section() {
  const colors = useLayoutV2Colors();
  const spacingMaps = LAYOUT_V2_MAPPINGS.filter(
    (row) =>
      row.existing.includes('space') ||
      row.existing.includes('section') ||
      row.existing.includes('gap') ||
      row.existing.includes('control') ||
      row.existing.includes('icon') ||
      row.existing.includes('Lucide') ||
      row.existing.includes('36px') ||
      row.existing.includes('hardcoded 2') ||
      row.existing.includes('hardcoded 18') ||
      row.existing.includes('hardcoded 48'),
  );

  return (
    <section className="ui-lab-section ui-lab-layout-v2">
      <SectionHeader
        description="Proposed spacing & sizing — not production. Specimens use Color V2 + Inter. Download Layout V2 (combined) plus Tokens Studio numbers/shadows."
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
        <h4>Space scale</h4>
        <Meta source="space.2 … space.80" used="2px optical only. Page padding: 32 desktop / 16 mobile." />
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-space-row">
            {SPACE_V2.map((step) => (
              <button
                key={step.name}
                type="button"
                className="ui-lab-layout-v2-space"
                style={{ borderColor: colors.border, color: colors.text }}
                onClick={() => copyText(step.name)}
                title="Copy token"
              >
                <i style={{ width: step.px, background: colors.brand }} />
                <code style={{ color: colors.textSecondary }}>{step.name}</code>
                <strong>{step.px}px</strong>
                {step.note ? <em style={{ color: colors.textSecondary }}>{step.note}</em> : null}
              </button>
            ))}
          </div>
          <div className="ui-lab-layout-v2-page-pads" style={{ borderColor: colors.border }}>
            <div style={{ padding: PAGE_PADDING_V2.desktop.px, background: colors.surfaceSubtle, borderRadius: 12, border: `1px solid ${colors.border}` }}>
              <strong style={{ fontSize: 18, letterSpacing: '-0.02em' }}>Desktop page · {PAGE_PADDING_V2.desktop.px}px</strong>
              <p style={{ margin: '8px 0 0', color: colors.textSecondary, fontSize: 14, lineHeight: '20px' }}>space.page.desktop → space.32</p>
            </div>
            <div style={{ padding: PAGE_PADDING_V2.mobile.px, background: colors.surfaceSubtle, borderRadius: 12, border: `1px solid ${colors.border}` }}>
              <strong style={{ fontSize: 18, letterSpacing: '-0.02em' }}>Mobile page · {PAGE_PADDING_V2.mobile.px}px</strong>
              <p style={{ margin: '8px 0 0', color: colors.textSecondary, fontSize: 14, lineHeight: '20px' }}>space.page.mobile → space.16</p>
            </div>
          </div>
        </LayoutV2Surface>
      </div>

      <div className="ui-lab-group">
        <h4>Control heights</h4>
        <Meta source="control.height.sm|md|lg" used="Default desktop 40 · default mobile 48. Touch floor 44." />
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-heights">
            {CONTROL_HEIGHT_V2.map((token) => (
              <div key={token.name} className="ui-lab-layout-v2-height-card" style={{ borderColor: colors.border }}>
                <button
                  type="button"
                  style={{
                    height: token.px,
                    minWidth: 120,
                    borderRadius: 999,
                    border: 'none',
                    background: colors.brand,
                    color: colors.onBrand,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    padding: '0 16px',
                  }}
                >
                  {token.px}px
                </button>
                <code style={{ color: colors.textSecondary }}>{token.name}</code>
                <span style={{ color: colors.textSecondary }}>{token.note}</span>
              </div>
            ))}
            <div className="ui-lab-layout-v2-height-card" style={{ borderColor: colors.border }}>
              <div
                style={{
                  width: TOUCH_V2[0].px,
                  height: TOUCH_V2[0].px,
                  borderRadius: 12,
                  border: `2px dashed ${colors.borderStrong}`,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 12,
                  color: colors.textSecondary,
                }}
              >
                44
              </div>
              <code style={{ color: colors.textSecondary }}>{TOUCH_V2[0].name}</code>
              <span style={{ color: colors.textSecondary }}>{TOUCH_V2[0].note}</span>
            </div>
          </div>
        </LayoutV2Surface>
      </div>

      <div className="ui-lab-group">
        <h4>Icon sizes</h4>
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-icons">
            {ICON_SIZE_V2.map((token) => (
              <div key={token.name} className="ui-lab-layout-v2-icon" style={{ borderColor: colors.border }}>
                <span
                  style={{
                    width: token.px,
                    height: token.px,
                    borderRadius: 4,
                    background: colors.brand,
                    display: 'block',
                  }}
                />
                <code style={{ color: colors.textSecondary }}>{token.name}</code>
                <span style={{ color: colors.textSecondary }}>{token.px}px</span>
              </div>
            ))}
          </div>
        </LayoutV2Surface>
      </div>

      <div className="ui-lab-group">
        <h4>Table row heights</h4>
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-rows" style={{ borderColor: colors.border }}>
            {TABLE_ROW_V2.map((token) => (
              <div
                key={token.name}
                style={{
                  height: token.px,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 16px',
                  borderBottom: `1px solid ${colors.border}`,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <strong style={{ fontSize: 14, letterSpacing: '-0.01em' }}>{token.name}</strong>
                <span style={{ color: colors.textSecondary, fontSize: 12 }}>{token.px}px</span>
              </div>
            ))}
          </div>
        </LayoutV2Surface>
      </div>

      <Collapsible title="Migration mappings (spacing & sizing)">
        <div className="ui-lab-layout-table" role="table">
          <div className="ui-lab-layout-table-head" role="row">
            <span role="columnheader">Existing</span>
            <span role="columnheader">Proposed</span>
            <span role="columnheader">Status</span>
          </div>
          {spacingMaps.map((row) => (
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
