'use client';

import { LAYOUT_V2_MAPPINGS, LAYOUT_V2_NOTES, RADIUS_V2 } from '../../foundations/v2/layoutSystem';
import { Collapsible, Meta, SectionHeader, copyText } from '../../shared';
import {
  LayoutV2DownloadActions,
  LayoutV2JsonPreviews,
  LayoutV2Surface,
  useLayoutV2Colors,
} from './layoutV2Shared';

export default function RadiusV2Section() {
  const colors = useLayoutV2Colors();
  const radiusMaps = LAYOUT_V2_MAPPINGS.filter(
    (row) => row.existing.includes('radius') || row.existing.includes('radii') || row.existing.toLowerCase().includes('radius'),
  );

  return (
    <section className="ui-lab-section ui-lab-layout-v2">
      <SectionHeader
        description="Proposed corner-radius scale — 0·4·8·12·16·24·pill. Specimens use Color V2 surfaces. Same Layout V2 downloads as Spacing."
        actions={<LayoutV2DownloadActions />}
      />

      <Collapsible title="Direction" defaultOpen>
        <ul className="ui-lab-findings">
          {LAYOUT_V2_NOTES.filter((n) => n.title !== 'Cards default to none').map((note) => (
            <li key={note.title} data-severity={note.severity}>
              <strong>{note.title}</strong>
              <span>{note.detail}</span>
            </li>
          ))}
          <li data-severity="info">
            <strong>Usage map</strong>
            <span>4 charts/checkboxes · 8 inputs · 12 cards/dropdowns · 16 popovers · 24 modals · 999 buttons/chips.</span>
          </li>
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Radius scale</h4>
        <Meta source="radius.none … radius.pill" used="Collapsed from Current 4–24 odd steps + aliases." />
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-radius-grid">
            {RADIUS_V2.map((token) => (
              <button
                key={token.name}
                type="button"
                className="ui-lab-layout-v2-radius"
                style={{ borderColor: colors.border, color: colors.text }}
                onClick={() => copyText(token.name)}
                title="Copy token"
              >
                <i
                  style={{
                    borderRadius: token.px === 999 ? 999 : token.px,
                    background: colors.surfaceSubtle,
                    border: `1px solid ${colors.borderStrong}`,
                  }}
                />
                <code style={{ color: colors.textSecondary }}>{token.name}</code>
                <strong>{token.px === 999 ? '999px' : `${token.px}px`}</strong>
                <em style={{ color: colors.textSecondary }}>{token.usage}</em>
              </button>
            ))}
          </div>
        </LayoutV2Surface>
      </div>

      <div className="ui-lab-group">
        <h4>Component specimens</h4>
        <LayoutV2Surface>
          <div className="ui-lab-layout-v2-radius-specs">
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Chart / checkbox · 4</span>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <i style={{ width: 48, height: 12, borderRadius: 4, background: colors.brand, display: 'block' }} />
                <i
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    border: `1.5px solid ${colors.borderStrong}`,
                    background: colors.surface,
                    display: 'block',
                  }}
                />
              </div>
            </div>
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Input · 8</span>
              <div
                style={{
                  height: 40,
                  borderRadius: 8,
                  border: `1px solid ${colors.borderStrong}`,
                  background: colors.surface,
                  padding: '0 12px',
                  display: 'flex',
                  alignItems: 'center',
                  color: colors.textSecondary,
                  fontSize: 14,
                }}
              >
                Lease start date
              </div>
            </div>
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Card / dropdown · 12</span>
              <div style={{ borderRadius: 12, border: `1px solid ${colors.border}`, background: colors.surfaceSubtle, padding: 16 }}>
                <strong style={{ fontSize: 14, letterSpacing: '-0.01em' }}>Portfolio card</strong>
                <p style={{ margin: '8px 0 0', color: colors.textSecondary, fontSize: 12, lineHeight: '16px' }}>radius.lg</p>
              </div>
            </div>
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Popover · 16</span>
              <div style={{ borderRadius: 16, border: `1px solid ${colors.border}`, background: colors.surface, padding: 16, boxShadow: colors.mode === 'light' ? '0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.35), 0 1px 4px rgba(0,0,0,0.20)' }}>
                <strong style={{ fontSize: 14 }}>Menu</strong>
                <p style={{ margin: '8px 0 0', color: colors.textSecondary, fontSize: 12 }}>radius.xl + shadow.md</p>
              </div>
            </div>
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Modal · 24</span>
              <div style={{ borderRadius: 24, border: `1px solid ${colors.border}`, background: colors.surface, padding: 20, boxShadow: colors.mode === 'light' ? '0 16px 48px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)' : '0 16px 48px rgba(0,0,0,0.50), 0 4px 12px rgba(0,0,0,0.25)' }}>
                <strong style={{ fontSize: 18, letterSpacing: '-0.02em' }}>Confirm</strong>
                <p style={{ margin: '8px 0 0', color: colors.textSecondary, fontSize: 14, lineHeight: '20px' }}>radius.2xl</p>
              </div>
            </div>
            <div className="ui-lab-layout-v2-spec" style={{ borderColor: colors.border }}>
              <span style={{ color: colors.textSecondary, fontSize: 12 }}>Button / chip · 999</span>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" style={{ height: 40, borderRadius: 999, border: 'none', background: colors.brand, color: colors.onBrand, padding: '0 16px', fontSize: 14, fontWeight: 500 }}>
                  Primary
                </button>
                <span style={{ height: 32, borderRadius: 999, border: `1px solid ${colors.border}`, padding: '0 12px', display: 'inline-flex', alignItems: 'center', fontSize: 12 }}>Chip</span>
              </div>
            </div>
          </div>
        </LayoutV2Surface>
      </div>

      <Collapsible title="Migration mappings (radius)">
        <div className="ui-lab-layout-table" role="table">
          <div className="ui-lab-layout-table-head" role="row">
            <span role="columnheader">Existing</span>
            <span role="columnheader">Proposed</span>
            <span role="columnheader">Status</span>
          </div>
          {radiusMaps.map((row) => (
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
