'use client';

import { useMemo } from 'react';
import { COLOR_GROUP_LABELS, type ColorGroup } from '../../foundations/catalog';
import { V1_COLOR_FINDINGS, V1_SEMANTIC_COLORS, buildArchiveColorsExport } from '../../foundations/archive/v1Colors';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson } from '../../shared';

const COLOR_GROUPS: ColorGroup[] = [
  'background-surface',
  'text',
  'border',
  'interactive',
  'financial-status',
  'brand',
  'chart',
  'category',
];

export default function ColorsArchiveSection() {
  const exportPreview = useMemo(() => JSON.stringify(buildArchiveColorsExport(), null, 2), []);

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Archived Color V1 — lavender page, purple brand, pre-V2 category hues. Frozen snapshot; Current uses production Color V2."
        actions={
          <>
            <button
              type="button"
              className="ui-lab-export"
              onClick={() => downloadJson(buildArchiveColorsExport(), 'am-properties-design-tokens-archive-colors-v1.json')}
            >
              Download archive colors JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens-archive-colors-v1.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      <Collapsible title="Why archived" defaultOpen>
        <Meta source="Pre Color V2 production apply" used="Historical reference only." />
        <ul className="ui-lab-findings">
          {V1_COLOR_FINDINGS.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>V1 semantic tokens</h4>
        <ThemeSurface className="ui-lab-color-table-wrap">
          {COLOR_GROUPS.map((group) => {
            const tokens = V1_SEMANTIC_COLORS.filter((token) => token.group === group);
            if (!tokens.length) return null;
            return (
              <div key={group} className="ui-lab-color-table-group">
                <h5>{COLOR_GROUP_LABELS[group]}</h5>
                <div className="ui-lab-color-table" role="table">
                  <div className="ui-lab-color-table-head" role="row">
                    <span role="columnheader">Token</span>
                    <span role="columnheader">Light</span>
                    <span role="columnheader">Dark</span>
                  </div>
                  {tokens.map((token) => (
                    <button
                      key={token.name}
                      type="button"
                      className="ui-lab-color-table-row"
                      role="row"
                      onClick={() => copyText(token.name)}
                      title="Copy token name"
                    >
                      <span role="cell" className="ui-lab-color-table-token">
                        <span className="ui-lab-color-table-chip" style={{ background: token.light }} />
                        <code>{token.name}</code>
                      </span>
                      <span role="cell">
                        <i style={{ background: token.light }} />
                        <code>{token.light}</code>
                      </span>
                      <span role="cell">
                        <i style={{ background: token.dark }} />
                        <code>{token.dark}</code>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </ThemeSurface>
      </div>

      <Collapsible title="Archive JSON preview">
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}
