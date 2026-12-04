'use client';

import { useMemo } from 'react';
import {
  CATEGORY,
  EXISTING_TO_V2,
  HARDCODED_AND_UNUSED,
  NEUTRAL,
  SEMANTIC,
  STATUS,
  buildV2FigmaExport,
  buildV2FigmaFreeExport,
  contrastChecks,
  resolveSemantic,
  type Mode,
} from './v2/system';

function downloadJson(payload: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function copyText(value: string) {
  void navigator.clipboard?.writeText(value);
}

export default function V2ColorBoard() {
  const exportPreview = useMemo(() => JSON.stringify(buildV2FigmaExport(), null, 2), []);
  const freeExportPreview = useMemo(() => JSON.stringify(buildV2FigmaFreeExport(), null, 2), []);
  const contrasts = useMemo(() => contrastChecks(), []);
  const failing = contrasts.filter((row) => !row.aaNormal);

  return (
    <section className="ui-lab-section ui-lab-v2">
      <div className="ui-lab-foundations-head">
        <div>
          <h2>Color system V2 (proposed)</h2>
          <p>
            Review-only proposal. Live product styles still use the Foundations tokens above.
            Monochrome UI, white light page, dark page #101012, black/white actions,
            brand aliases neutrals, strong financial green/red, one shared category family for charts and ledger.
          </p>
        </div>
        <div className="ui-lab-export-actions">
          <button type="button" className="ui-lab-export" onClick={() => downloadJson(buildV2FigmaFreeExport(), 'am-properties-design-tokens-v2-figma-free.json')}>
            Download Figma Free JSON
          </button>
          <a className="ui-lab-export-link" href="/ui-lab/design-tokens-v2-figma-free.json" target="_blank" rel="noreferrer">
            Open free-plan export
          </a>
          <button type="button" className="ui-lab-export-link" onClick={() => downloadJson(buildV2FigmaExport(), 'am-properties-design-tokens-v2.json')}>
            Download dual-mode JSON
          </button>
          <a className="ui-lab-export-link" href="/ui-lab/design-tokens-v2.json" target="_blank" rel="noreferrer">
            Open dual-mode export
          </a>
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Direction</h4>
        <ul className="ui-lab-findings">
          <li data-severity="info"><strong>Two layers</strong><span>Primitives (neutral + status + category) → semantic roles. Dual-mode export kept; free-plan export splits Light/Dark into separate single-mode collections.</span></li>
          <li data-severity="info"><strong>Brand is neutral for now</strong><span>semantic.color.brand* aliases black/white/gray so a future accent can swap without renaming roles.</span></li>
          <li data-severity="info"><strong>Charts share category primitives</strong><span>--chart-series-*, --chart-expense-*, and --color-category-* collapse to semantic.category.*.</span></li>
          <li data-severity="warning"><strong>Not applied yet</strong><span>Do not treat these as live CSS variables. Import into Figma, refine, then bring back.</span></li>
        </ul>
      </div>

      <div className="ui-lab-group">
        <h4>Primitive · Neutral</h4>
        <div className="ui-lab-v2-primitive-row">
          {Object.entries(NEUTRAL).map(([step, value]) => (
            <button key={step} type="button" className="ui-lab-v2-chip" onClick={() => copyText(value)} title="Copy hex">
              <i style={{ background: value }} />
              <code>{step}</code>
              <span>{value}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Primitive · Financial & info</h4>
        <div className="ui-lab-v2-status-grid">
          {Object.entries(STATUS).map(([family, tones]) => (
            <article key={family} className="ui-lab-v2-status-card">
              <h5>{family}</h5>
              <div className="ui-lab-v2-status-swatches">
                <span style={{ background: tones['500'] }} title="500 light" />
                <span style={{ background: tones['400'] }} title="400 dark" />
                <span style={{ background: tones.softLight }} title="soft light" />
                <span style={{ background: tones.softDark }} title="soft dark" />
              </div>
              <code>500 {tones['500']}</code>
              <code>400 {tones['400']}</code>
            </article>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Primitive · Category (shared charts + ledger)</h4>
        <div className="ui-lab-v2-category-grid">
          {Object.entries(CATEGORY).map(([name, tones]) => (
            <button key={name} type="button" className="ui-lab-v2-category" onClick={() => copyText(tones.light)}>
              <i style={{ background: `linear-gradient(90deg, ${tones.light} 50%, ${tones.dark} 50%)` }} />
              <strong>{name}</strong>
              <code>{tones.light}</code>
              <code>{tones.dark}</code>
            </button>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Semantic · Light vs Dark</h4>
        <div className="ui-lab-themes">
          {(['light', 'dark'] as const).map((mode) => (
            <section key={mode} className="ui-lab-panel ui-lab-v2-panel" data-theme={mode} data-v2-preview={mode}>
              <h3>{mode === 'light' ? 'Light' : 'Dark'}</h3>
              <SemanticGroups mode={mode} />
            </section>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Side-by-side: existing vs proposed (key roles)</h4>
        <ComparisonTable />
      </div>

      <div className="ui-lab-group">
        <h4>Contrast checks</h4>
        <p className="ui-lab-meta">
          <span>WCAG AA normal text needs ≥ 4.5. Large text ≥ 3. Category labels used as small text may need bold/large treatment if below 4.5.</span>
        </p>
        {failing.length ? (
          <p className="ui-lab-v2-contrast-note">{failing.length} pair(s) below AA normal — review in Figma (often OK as large/bold chart labels).</p>
        ) : (
          <p className="ui-lab-v2-contrast-note">All sampled pairs meet AA normal.</p>
        )}
        <div className="ui-lab-v2-contrast-table">
          {contrasts.map((row) => (
            <div key={`${row.mode}-${row.name}`} className="ui-lab-v2-contrast-row" data-pass={row.aaNormal ? 'true' : 'false'}>
              <i style={{ background: row.background }}>
                <b style={{ color: row.foreground }}>Aa</b>
              </i>
              <div>
                <strong>{row.name}</strong>
                <span>{row.mode} · {row.ratio}:1 · {row.aaNormal ? 'AA pass' : 'AA fail'} · large {row.aaLarge ? 'pass' : 'fail'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Existing → V2 mapping</h4>
        <div className="ui-lab-v2-map-table">
          {EXISTING_TO_V2.map((row) => (
            <button key={row.existing + row.proposed} type="button" data-status={row.status} onClick={() => copyText(row.proposed || row.existing)}>
              <code>{row.existing}</code>
              <span>{row.status}</span>
              <code>{row.proposed || '— retire —'}</code>
              <em>{row.detail}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Hardcoded & unused</h4>
        <ul className="ui-lab-findings">
          {HARDCODED_AND_UNUSED.map((item) => (
            <li key={item.where + item.detail} data-severity={item.kind === 'hardcoded' ? 'warning' : 'info'}>
              <strong>{item.kind}: {item.where}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ui-lab-group">
        <h4>Figma Free export (three single-mode collections)</h4>
        <p className="ui-lab-meta">
          <code>Primitives · Semantic / Light · Semantic / Dark</code>
          <span>For Figma Starter plans without variable modes. Both semantic collections alias the same Primitives set via {'{Primitives…}'} references. Import Primitives first.</span>
        </p>
        <pre className="ui-lab-json">{freeExportPreview}</pre>
      </div>

      <div className="ui-lab-group">
        <h4>Dual-mode JSON export (kept for later)</h4>
        <p className="ui-lab-meta">
          <code>Tokens Studio / DTCG-style + Light/Dark modes</code>
          <span>Includes primitive aliases, Light/Dark $themes, mapping, and contrast metadata. Use when your Figma plan supports modes.</span>
        </p>
        <pre className="ui-lab-json">{exportPreview}</pre>
      </div>
    </section>
  );
}

function SemanticGroups({ mode }: { mode: Mode }) {
  const groups = [
    'background-surface',
    'text',
    'border',
    'interactive',
    'brand',
    'financial-status',
    'chart',
    'category',
  ];
  return (
    <>
      {groups.map((group) => {
        const tokens = SEMANTIC.filter((token) => token.group === group);
        if (!tokens.length) return null;
        return (
          <div key={group} className="ui-lab-color-group">
            <h4>{group}</h4>
            <div className="ui-lab-swatch-list">
              {tokens.map((token) => {
                const resolved = resolveSemantic(token.path, mode);
                const ref = typeof token.ref === 'string' ? token.ref : token.ref[mode];
                return (
                  <button key={token.path} type="button" className="ui-lab-swatch" onClick={() => copyText(token.path)}>
                    <span className="ui-lab-swatch-chip" style={{ background: resolved }} />
                    <span className="ui-lab-swatch-copy">
                      <code>{token.path}</code>
                      <strong>{resolved}</strong>
                      <em>{ref}</em>
                      {token.note ? <small>{token.note}</small> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}

const COMPARE_ROWS: Array<{ role: string; existingLight: string; existingDark: string; proposed: string }> = [
  { role: 'Page', existingLight: '#f4f3f7', existingDark: '#0c0b10', proposed: 'semantic.color.page' },
  { role: 'Surface', existingLight: '#ffffff', existingDark: '#16141c', proposed: 'semantic.color.surface' },
  { role: 'Text primary', existingLight: '#171918', existingDark: '#f4f5f3', proposed: 'semantic.color.text-primary' },
  { role: 'Text secondary', existingLight: '#68706c', existingDark: '#aeb5b1', proposed: 'semantic.color.text-secondary' },
  { role: 'Border', existingLight: 'rgba(18,22,20,.10)', existingDark: 'rgba(255,255,255,.10)', proposed: 'semantic.color.border' },
  { role: 'Action', existingLight: '#020202', existingDark: '#f3f4f2', proposed: 'semantic.color.action' },
  { role: 'Brand', existingLight: '#6b4fd4', existingDark: '#c4b0ff', proposed: 'semantic.color.brand' },
  { role: 'Positive', existingLight: '#0e9a42', existingDark: '#3dce74', proposed: 'semantic.color.positive' },
  { role: 'Negative', existingLight: '#ff6542', existingDark: '#ff7d64', proposed: 'semantic.color.negative' },
  { role: 'Warning', existingLight: '#9a7600', existingDark: '#eeba0b', proposed: 'semantic.color.warning' },
  { role: 'Chart income', existingLight: '#af69fa', existingDark: '#c084fc', proposed: 'semantic.chart.income' },
  { role: 'Category maintenance', existingLight: '#e27613', existingDark: '#ff9638', proposed: 'semantic.category.maintenance' },
];

function ComparisonTable() {
  return (
    <div className="ui-lab-v2-compare">
      <div className="ui-lab-v2-compare-head">
        <span>Role</span>
        <span>Existing light</span>
        <span>Existing dark</span>
        <span>Proposed light</span>
        <span>Proposed dark</span>
      </div>
      {COMPARE_ROWS.map((row) => {
        const light = resolveSemantic(row.proposed, 'light');
        const dark = resolveSemantic(row.proposed, 'dark');
        return (
          <div key={row.role} className="ui-lab-v2-compare-row">
            <strong>{row.role}</strong>
            <span><i style={{ background: row.existingLight }} />{row.existingLight}</span>
            <span><i style={{ background: row.existingDark }} />{row.existingDark}</span>
            <span><i style={{ background: light }} />{light}</span>
            <span><i style={{ background: dark }} />{dark}</span>
          </div>
        );
      })}
    </div>
  );
}
