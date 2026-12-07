'use client';

import type { HardcodedHit, LayoutFinding, LayoutToken } from '../../foundations/layoutAudit';
import {
  buildLayoutFoundationsExport,
  buildLayoutNumbersExport,
  buildLayoutShadowsExport,
} from '../../foundations/layoutAudit';
import { Collapsible, Meta, copyText, downloadJson } from '../../shared';

export function LayoutDownloadActions() {
  return (
    <>
      <button
        type="button"
        className="ui-lab-export"
        onClick={() => downloadJson(buildLayoutFoundationsExport(), 'am-properties-design-tokens-layout.json')}
      >
        Download layout JSON
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout.json" target="_blank" rel="noreferrer">
        Open JSON
      </a>
      <button
        type="button"
        className="ui-lab-export-link"
        onClick={() => downloadJson(buildLayoutNumbersExport(), 'am-properties-design-tokens-layout-numbers.json')}
      >
        Numbers (Tokens Studio)
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout-numbers.json" target="_blank" rel="noreferrer">
        Open numbers
      </a>
      <button
        type="button"
        className="ui-lab-export-link"
        onClick={() => downloadJson(buildLayoutShadowsExport(), 'am-properties-design-tokens-layout-shadows.json')}
      >
        Shadows (Tokens Studio)
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout-shadows.json" target="_blank" rel="noreferrer">
        Open shadows
      </a>
    </>
  );
}

export function FindingsList({ findings }: { findings: LayoutFinding[] }) {
  return (
    <ul className="ui-lab-findings">
      {findings.map((finding) => (
        <li key={finding.title} data-severity={finding.severity}>
          <strong>{finding.title}</strong>
          <span>{finding.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export function TokenTable({
  tokens,
  columns = ['token', 'value', 'notes'],
}: {
  tokens: LayoutToken[];
  columns?: Array<'token' | 'value' | 'light' | 'dark' | 'notes'>;
}) {
  return (
    <div className="ui-lab-layout-table" role="table">
      <div className="ui-lab-layout-table-head" role="row">
        {columns.map((col) => (
          <span key={col} role="columnheader">
            {col === 'token' ? 'Token' : col === 'value' ? 'Value' : col === 'light' ? 'Light' : col === 'dark' ? 'Dark' : 'Notes'}
          </span>
        ))}
      </div>
      {tokens.map((token) => (
        <button
          key={token.name}
          type="button"
          className="ui-lab-layout-table-row"
          role="row"
          onClick={() => copyText(token.name)}
          title="Copy token"
        >
          {columns.map((col) => {
            if (col === 'token') {
              return (
                <code key={col} role="cell">
                  {token.name}
                </code>
              );
            }
            if (col === 'value') {
              return (
                <span key={col} role="cell">
                  {token.value}
                  {token.mobileValue ? ` · mobile ${token.mobileValue}` : ''}
                  {token.resolvesTo ? ` → ${token.resolvesTo}` : ''}
                </span>
              );
            }
            if (col === 'light') {
              return (
                <span key={col} role="cell">
                  {token.light || '—'}
                </span>
              );
            }
            if (col === 'dark') {
              return (
                <span key={col} role="cell">
                  {token.dark || '—'}
                </span>
              );
            }
            return (
              <span key={col} role="cell">
                {token.note || '—'}
              </span>
            );
          })}
        </button>
      ))}
    </div>
  );
}

export function HardcodedTable({ rows, valueLabel = 'Value' }: { rows: HardcodedHit[]; valueLabel?: string }) {
  return (
    <div className="ui-lab-layout-table" role="table">
      <div className="ui-lab-layout-table-head" role="row">
        <span role="columnheader">{valueLabel}</span>
        <span role="columnheader">Hits</span>
        <span role="columnheader">Examples</span>
      </div>
      {rows.map((row) => (
        <div key={row.value} className="ui-lab-layout-table-row static" role="row">
          <code role="cell">{row.value}</code>
          <span role="cell">{row.count}</span>
          <span role="cell">{row.examples.join(' · ')}</span>
        </div>
      ))}
    </div>
  );
}

export function LayoutJsonPreview() {
  const preview = JSON.stringify(buildLayoutFoundationsExport(), null, 2);
  return (
    <>
      <Collapsible title="Combined layout JSON preview">
        <Meta
          source="buildLayoutFoundationsExport()"
          used="Same payload for Spacing, Radius, and Borders & shadows downloads — four groups in one file."
        />
        <pre className="ui-lab-json">{preview}</pre>
      </Collapsible>
      <Collapsible title="Tokens Studio numbers preview">
        <Meta source="buildLayoutNumbersExport()" used="Companion file for Figma Number variables." />
        <pre className="ui-lab-json">{JSON.stringify(buildLayoutNumbersExport(), null, 2)}</pre>
      </Collapsible>
      <Collapsible title="Tokens Studio shadows preview">
        <Meta source="buildLayoutShadowsExport()" used="Companion file for Figma Effect styles." />
        <pre className="ui-lab-json">{JSON.stringify(buildLayoutShadowsExport(), null, 2)}</pre>
      </Collapsible>
    </>
  );
}
