'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALIAS_COLORS,
  COLOR_GROUP_LABELS,
  FINDINGS,
  SEMANTIC_COLORS,
  buildFigmaExport,
  buildPrimitiveSwatches,
  type ColorGroup,
  type ColorToken,
} from '../../foundations/catalog';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson, useLabTheme } from '../../shared';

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

export default function ColorsSection() {
  const { theme } = useLabTheme();
  const exportPreview = useMemo(() => JSON.stringify(buildFigmaExport(), null, 2), []);
  const primitives = useMemo(() => buildPrimitiveSwatches(), []);
  const colorFindings = FINDINGS.filter((finding) => !finding.title.toLowerCase().includes('type'));

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Current production color tokens from app/design-tokens.css. Switch to Proposed for Color V2 — tokens stay isolated."
        actions={
          <>
            <button type="button" className="ui-lab-export" onClick={() => downloadJson(buildFigmaExport(), 'am-properties-design-tokens.json')}>
              Download tokens JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      <Collapsible title="Audit findings">
        <Meta source="app/design-tokens.css · component CSS audits" used="Hardcoded values and inconsistencies. Nothing here was changed." />
        <ul className="ui-lab-findings">
          {colorFindings.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Primitives</h4>
        <Meta source="Literals inlined into semantic tokens" used="Compact extracted values — no named primitive scale yet." />
        <div className="ui-lab-primitive-compact">
          {primitives.map((swatch) => (
            <button
              key={swatch.id}
              type="button"
              className="ui-lab-primitive-chip"
              title={swatch.usedBy.slice(0, 6).join(', ')}
              onClick={() => copyText(swatch.light || swatch.dark || '')}
            >
              <span className="ui-lab-primitive-chip-swatches">
                {swatch.light ? <i style={{ background: swatch.light }} /> : null}
                {swatch.dark ? <i style={{ background: swatch.dark }} /> : null}
              </span>
              <code>{swatch.light || swatch.dark}</code>
            </button>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Semantic tokens</h4>
        <Meta source="--color-* and --chart-*" used={`Preview follows the global ${theme} toggle.`} />
        <ThemeSurface className="ui-lab-color-table-wrap">
          {COLOR_GROUPS.map((group) => {
            const tokens = SEMANTIC_COLORS.filter((token) => token.group === group);
            if (!tokens.length) return null;
            return (
              <div key={group} className="ui-lab-color-table-group">
                <h5>{COLOR_GROUP_LABELS[group]}</h5>
                <div className="ui-lab-color-table" role="table">
                  <div className="ui-lab-color-table-head" role="row">
                    <span role="columnheader">Token</span>
                    <span role="columnheader">Light</span>
                    <span role="columnheader">Dark</span>
                    <span role="columnheader">Live</span>
                  </div>
                  {tokens.map((token) => (
                    <SemanticRow key={token.name} token={token} />
                  ))}
                </div>
              </div>
            );
          })}
        </ThemeSurface>
      </div>

      <Collapsible title="Legacy aliases">
        <Meta source="Alias block in design-tokens.css" used="Prefer semantic --color-* in Figma." />
        <div className="ui-lab-alias-table">
          {ALIAS_COLORS.map((alias) => (
            <button key={alias.name} type="button" onClick={() => copyText(alias.name)} title="Copy token name">
              <code>{alias.name}</code>
              <span>→</span>
              <code>{alias.resolvesTo}</code>
            </button>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="JSON export preview">
        <Meta source="Foundations catalog" used="Same payload as Download tokens JSON." />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}

function SemanticRow({ token }: { token: ColorToken }) {
  const { theme } = useLabTheme();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [computed, setComputed] = useState(token[theme]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setComputed(getComputedStyle(node).backgroundColor || token[theme]);
  }, [token, theme]);

  return (
    <button type="button" className="ui-lab-color-table-row" role="row" onClick={() => copyText(token.name)} title="Copy token name">
      <span role="cell" className="ui-lab-color-table-token">
        <span ref={ref} className="ui-lab-color-table-chip" style={{ background: `var(${token.name})` }} />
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
      <span role="cell">
        <code>{computed}</code>
        {token.note ? <em>{token.note}</em> : null}
      </span>
    </button>
  );
}
