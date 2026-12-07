'use client';

import { useMemo } from 'react';
import {
  BORDER_FINDINGS,
  LAYOUT_RADIUS,
  LAYOUT_SHADOWS,
  LAYOUT_SPACE,
  RADIUS_FINDINGS,
  SHADOW_FINDINGS,
  SPACING_FINDINGS,
  buildArchiveLayoutExport,
} from '../../foundations/archive/v1Layout';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson } from '../../shared';
import { FindingsList, TokenTable } from '../foundations/layoutShared';

type LayoutArchiveKind = 'spacing' | 'radius' | 'borders-shadows';

export default function LayoutArchiveSection({ kind = 'spacing' }: { kind?: LayoutArchiveKind }) {
  const exportPreview = useMemo(() => JSON.stringify(buildArchiveLayoutExport(), null, 2), []);
  const title =
    kind === 'radius'
      ? 'Archived Layout V1 — dense radius ladder (4–24 odd steps). Current remapped names to 0·4·8·12·16·24·pill.'
      : kind === 'borders-shadows'
        ? 'Archived Layout V1 — breakpoint-gated card shadows and green-tinted border rgba. Current uses none/sm/md/lg + Color V2 borders.'
        : 'Archived Layout V1 — spacing 4–40 only, segment 34, icon 16/18/23. Current uses --space-0…20 and remapped icons.';

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description={title}
        actions={
          <>
            <button
              type="button"
              className="ui-lab-export"
              onClick={() => downloadJson(buildArchiveLayoutExport(), 'am-properties-design-tokens-archive-layout-v1.json')}
            >
              Download archive layout JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens-archive-layout-v1.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      {(kind === 'spacing' || kind === 'radius' || kind === 'borders-shadows') && (
        <Collapsible title="V1 findings" defaultOpen>
          <FindingsList
            findings={
              kind === 'radius' ? RADIUS_FINDINGS : kind === 'borders-shadows' ? [...BORDER_FINDINGS, ...SHADOW_FINDINGS] : SPACING_FINDINGS
            }
          />
        </Collapsible>
      )}

      {kind === 'spacing' ? (
        <div className="ui-lab-group">
          <h4>V1 space scale</h4>
          <Meta source="Frozen --space-1 … --space-10" used="No space-0 / 12 / 16 / 20." />
          <ThemeSurface>
            <div className="ui-lab-space-row">
              {LAYOUT_SPACE.map((token) => (
                <button key={token.name} type="button" className="ui-lab-space-chip" onClick={() => copyText(token.name)}>
                  <i style={{ width: token.value }} />
                  <code>{token.name}</code>
                  <span>{token.value}</span>
                </button>
              ))}
            </div>
          </ThemeSurface>
          <TokenTable tokens={LAYOUT_SPACE} />
        </div>
      ) : null}

      {kind === 'radius' ? (
        <div className="ui-lab-group">
          <h4>V1 radius ladder</h4>
          <TokenTable tokens={LAYOUT_RADIUS.filter((t) => t.group === 'radius')} />
        </div>
      ) : null}

      {kind === 'borders-shadows' ? (
        <div className="ui-lab-group">
          <h4>V1 shadow roles</h4>
          <TokenTable tokens={LAYOUT_SHADOWS.filter((t) => t.group === 'shadow')} columns={['token', 'light', 'dark', 'notes']} />
        </div>
      ) : null}

      <Collapsible title="Archive JSON preview">
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}
