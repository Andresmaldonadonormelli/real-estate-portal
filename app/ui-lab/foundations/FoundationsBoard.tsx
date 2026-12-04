'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALIAS_COLORS,
  BORDER_TOKENS,
  COLOR_GROUP_LABELS,
  FINDINGS,
  RADIUS_TOKENS,
  SEMANTIC_COLORS,
  SHADOW_TOKENS,
  SPACE_TOKENS,
  TYPE_MEASURES,
  TYPE_STYLES,
  buildFigmaExport,
  buildPrimitiveSwatches,
  type ColorGroup,
  type ColorToken,
  type ThemeMode,
} from './catalog';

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

function downloadJson() {
  const payload = buildFigmaExport();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'am-properties-design-tokens.json';
  link.click();
  URL.revokeObjectURL(url);
}

function copyText(value: string) {
  void navigator.clipboard?.writeText(value);
}

export default function FoundationsBoard() {
  const exportPreview = useMemo(() => JSON.stringify(buildFigmaExport(), null, 2), []);
  const primitives = useMemo(() => buildPrimitiveSwatches(), []);

  return (
    <section className="ui-lab-section ui-lab-foundations">
      <div className="ui-lab-foundations-head">
        <div>
          <h2>Foundations</h2>
          <p>
            Existing tokens from <code>app/design-tokens.css</code> for light and dark. No new colors —
            this documents the current system so it can be rebuilt as Figma variables and refined later.
          </p>
        </div>
        <div className="ui-lab-export-actions">
          <button type="button" className="ui-lab-export" onClick={downloadJson}>
            Download tokens JSON
          </button>
          <a className="ui-lab-export-link" href="/ui-lab/design-tokens.json" target="_blank" rel="noreferrer">
            Open /ui-lab/design-tokens.json
          </a>
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Findings</h4>
        <Meta source="app/design-tokens.css · component CSS audits" used="Hardcoded values and inconsistencies spotted while cataloging. Nothing here was changed." />
        <ul className="ui-lab-findings">
          {FINDINGS.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ui-lab-group">
        <h4>Extracted primitive values</h4>
        <Meta
          source="Literals inlined into semantic tokens"
          used="There is no named primitive scale yet. These unique hex/rgba values are what Figma can recreate first, then bind to semantic roles."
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
              <p>{swatch.usedBy.slice(0, 4).join(', ')}{swatch.usedBy.length > 4 ? ` +${swatch.usedBy.length - 4}` : ''}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Semantic colors</h4>
        <Meta source="--color-* and --chart-* in design-tokens.css" used="Source of truth. Each panel resolves live CSS so aliases show their computed value." />
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((theme) => (
            <ThemeColorPanel key={theme} theme={theme} />
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Legacy aliases</h4>
        <Meta source="Alias block in design-tokens.css" used="--theme-*, --bg-*, --text-*, status and accent aliases. Prefer semantic names when bringing tokens back from Figma." />
        <div className="ui-lab-alias-table">
          {ALIAS_COLORS.map((alias) => (
            <button key={alias.name} type="button" onClick={() => copyText(alias.name)} title="Copy token name">
              <code>{alias.name}</code>
              <span>→</span>
              <code>{alias.resolvesTo}</code>
            </button>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Typography</h4>
        <Meta source="Inter + type/weight tokens" used="Mobile media query reduces display, page title, section title, and control size." />
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((theme) => (
            <section key={theme} className="ui-lab-panel" data-theme={theme}>
              <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
              <div className="ui-lab-type-stack">
                {TYPE_STYLES.map((style) => (
                  <div key={style.name} className="ui-lab-type-row">
                    <p
                      style={{
                        fontSize: `var(${style.size})`,
                        lineHeight: `var(${style.line})`,
                        fontWeight: style.weight ? `var(${style.weight})` : undefined,
                      }}
                    >
                      {style.sample}
                    </p>
                    <code>{style.name} · {style.size}</code>
                  </div>
                ))}
              </div>
              <div className="ui-lab-measure-grid">
                {TYPE_MEASURES.map((token) => (
                  <MeasureRow key={token.name} name={token.name} value={token.value} note={token.note} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Corner radius</h4>
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((theme) => (
            <section key={theme} className="ui-lab-panel" data-theme={theme}>
              <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
              <div className="ui-lab-radius-grid">
                {RADIUS_TOKENS.map((token) => (
                  <div key={token.name} className="ui-lab-radius-card">
                    <i style={{ borderRadius: `var(${token.name})` }} />
                    <code>{token.name}</code>
                    <span>{token.value}</span>
                    {token.note ? <em>{token.note}</em> : null}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Borders</h4>
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((theme) => (
            <section key={theme} className="ui-lab-panel" data-theme={theme}>
              <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
              <div className="ui-lab-border-samples">
                <div className="ui-lab-border-sample" style={{ borderWidth: 'var(--border-width)', borderColor: 'var(--color-border)' }}>
                  <strong>Default</strong>
                  <code>--border-width + --color-border</code>
                  <ResolvedVar name="--color-border" />
                </div>
                <div className="ui-lab-border-sample" style={{ borderWidth: 'var(--border-width)', borderColor: 'var(--color-border-strong)' }}>
                  <strong>Strong</strong>
                  <code>--border-width + --color-border-strong</code>
                  <ResolvedVar name="--color-border-strong" />
                </div>
              </div>
              <div className="ui-lab-measure-grid">
                {BORDER_TOKENS.map((token) => (
                  <MeasureRow key={token.name} name={token.name} value={token.value} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Space & shadows</h4>
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((theme) => (
            <section key={theme} className="ui-lab-panel" data-theme={theme}>
              <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
              <div className="ui-lab-space-row">
                {SPACE_TOKENS.map((token) => (
                  <div key={token.name} className="ui-lab-space-chip">
                    <i style={{ width: `var(${token.name})` }} />
                    <code>{token.name}</code>
                    <span>{token.value}</span>
                  </div>
                ))}
              </div>
              <div className="ui-lab-shadow-grid">
                {SHADOW_TOKENS.map((token) => (
                  <div key={token.name} className="ui-lab-shadow-card" style={{ boxShadow: `var(${token.name})` }}>
                    <code>{token.name}</code>
                    <span>{theme === 'light' ? token.light : token.dark}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>JSON export preview</h4>
        <Meta source="Generated from this catalog" used="Download button above writes the same payload. Modes are light and dark; aliases are marked separately from semantic colors." />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </div>
    </section>
  );
}

function ThemeColorPanel({ theme }: { theme: ThemeMode }) {
  return (
    <section className="ui-lab-panel" data-theme={theme}>
      <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
      {COLOR_GROUPS.map((group) => {
        const tokens = SEMANTIC_COLORS.filter((token) => token.group === group);
        if (!tokens.length) return null;
        return (
          <div key={group} className="ui-lab-color-group">
            <h4>{COLOR_GROUP_LABELS[group]}</h4>
            <div className="ui-lab-swatch-list">
              {tokens.map((token) => (
                <ColorSwatch key={token.name} token={token} theme={theme} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function ColorSwatch({ token, theme }: { token: ColorToken; theme: ThemeMode }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [computed, setComputed] = useState(token[theme]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const value = getComputedStyle(node).backgroundColor;
    setComputed(value || token[theme]);
  }, [token, theme]);

  const declared = token[theme];

  return (
    <button type="button" className="ui-lab-swatch" onClick={() => copyText(token.name)} title="Copy token name">
      <span ref={ref} className="ui-lab-swatch-chip" style={{ background: `var(${token.name})` }} />
      <span className="ui-lab-swatch-copy">
        <code>{token.name}</code>
        <strong>{declared}</strong>
        <em>{computed}</em>
        {token.note ? <small>{token.note}</small> : null}
      </span>
    </button>
  );
}

function ResolvedVar({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState('');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setValue(getComputedStyle(node).getPropertyValue(name).trim());
  }, [name]);

  return (
    <>
      <span ref={ref} hidden style={{ color: `var(${name})` }} />
      <em>{value || '…'}</em>
    </>
  );
}

function MeasureRow({ name, value, note }: { name: string; value: string; note?: string }) {
  return (
    <button type="button" className="ui-lab-measure" onClick={() => copyText(name)} title="Copy token name">
      <code>{name}</code>
      <span>{value}</span>
      {note ? <em>{note}</em> : null}
    </button>
  );
}

function Meta({ source, used }: { source: string; used: string }) {
  return (
    <p className="ui-lab-meta">
      <code>{source}</code>
      <span>{used}</span>
    </p>
  );
}
