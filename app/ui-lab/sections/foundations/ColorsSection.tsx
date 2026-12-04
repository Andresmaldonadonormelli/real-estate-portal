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
        system="current"
        title="Colors"
        description="Current production color tokens from app/design-tokens.css. Proposed V2 lives under Playground — not mixed here."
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
        <h4>Extracted primitive values</h4>
        <Meta
          source="Literals inlined into semantic tokens"
          used="No named primitive scale yet. Unique hex/rgba values for Figma recreation."
        />
        <div className="ui-lab-primitive-grid">
          {primitives.map((swatch) => (
            <article key={swatch.id} className="ui-lab-primitive">
              <div className="ui-lab-primitive-swatches">
                {swatch.light ? <span style={{ background: swatch.light }} title={`Light ${swatch.light}`} /> : null}
                {swatch.dark ? <span style={{ background: swatch.dark }} title={`Dark ${swatch.dark}`} /> : null}
              </div>
              <code>{swatch.light || swatch.dark}</code>
              {swatch.light && swatch.dark && swatch.light !== swatch.dark ? <code>{swatch.dark}</code> : null}
              <p>
                {swatch.usedBy.slice(0, 4).join(', ')}
                {swatch.usedBy.length > 4 ? ` +${swatch.usedBy.length - 4}` : ''}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Semantic colors</h4>
        <Meta source="--color-* and --chart-* in design-tokens.css" used={`Live preview follows the global ${theme} toggle. Declared light/dark values stay listed on each swatch.`} />
        <ThemeSurface>
          {COLOR_GROUPS.map((group) => {
            const tokens = SEMANTIC_COLORS.filter((token) => token.group === group);
            if (!tokens.length) return null;
            return (
              <div key={group} className="ui-lab-color-group">
                <h4>{COLOR_GROUP_LABELS[group]}</h4>
                <div className="ui-lab-swatch-list">
                  {tokens.map((token) => (
                    <ColorSwatch key={token.name} token={token} />
                  ))}
                </div>
              </div>
            );
          })}
        </ThemeSurface>
      </div>

      <Collapsible title="Legacy aliases">
        <Meta source="Alias block in design-tokens.css" used="--theme-*, --bg-*, --text-*, status and accent aliases. Prefer semantic --color-* in Figma." />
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
        <Meta source="Generated from the foundations catalog" used="Same payload as Download tokens JSON. Includes color collections plus other foundation measures for migration mapping." />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}

function ColorSwatch({ token }: { token: ColorToken }) {
  const { theme } = useLabTheme();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [computed, setComputed] = useState(token[theme]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setComputed(getComputedStyle(node).backgroundColor || token[theme]);
  }, [token, theme]);

  return (
    <button type="button" className="ui-lab-swatch" onClick={() => copyText(token.name)} title="Copy token name">
      <span ref={ref} className="ui-lab-swatch-chip" style={{ background: `var(${token.name})` }} />
      <span className="ui-lab-swatch-copy">
        <code>{token.name}</code>
        <strong>{token[theme]}</strong>
        <em>{computed}</em>
        <small>
          Light {token.light} · Dark {token.dark}
          {token.note ? ` · ${token.note}` : ''}
        </small>
      </span>
    </button>
  );
}
