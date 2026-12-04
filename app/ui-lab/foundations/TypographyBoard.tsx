'use client';

import { useMemo } from 'react';
import {
  HARDCODED_TYPE_SIZES,
  LETTER_SPACING_USAGE,
  TYPE_FINDINGS,
  TYPE_SCALE,
  TYPE_TOKENS,
  buildTypographyExport,
} from './catalog';

function copyText(value: string) {
  void navigator.clipboard?.writeText(value);
}

function downloadJson(payload: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const TOKEN_GROUPS: { id: (typeof TYPE_TOKENS)[number]['group']; label: string }[] = [
  { id: 'family', label: 'Font family' },
  { id: 'size', label: 'Font sizes' },
  { id: 'line', label: 'Line heights' },
  { id: 'weight', label: 'Weights' },
  { id: 'composite', label: 'Composite font shorthands' },
  { id: 'alias', label: 'Alias tokens (no unique measure)' },
];

export default function TypographyBoard() {
  const exportPreview = useMemo(() => JSON.stringify(buildTypographyExport(), null, 2), []);

  return (
    <section className="ui-lab-section ui-lab-typography">
      <div className="ui-lab-foundations-head">
        <div>
          <h2>Typography</h2>
          <p>
            Audit of the existing type system in <code>app/design-tokens.css</code> — sizes, line heights,
            weights, and composites. No new tokens and no production changes. Download the JSON to review and
            simplify in Figma before importing text styles.
          </p>
        </div>
        <div className="ui-lab-export-actions">
          <button
            type="button"
            className="ui-lab-export"
            onClick={() => downloadJson(buildTypographyExport(), 'am-properties-design-tokens-typography.json')}
          >
            Download typography JSON
          </button>
          <a className="ui-lab-export-link" href="/ui-lab/design-tokens-typography.json" target="_blank" rel="noreferrer">
            Open /ui-lab/design-tokens-typography.json
          </a>
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Audit findings</h4>
        <Meta
          source="design-tokens.css · component CSS"
          used="Redundant aliases, missing tracking tokens, hardcoded sizes, and inconsistent line-height usage. Nothing listed here was changed."
        />
        <ul className="ui-lab-findings">
          {TYPE_FINDINGS.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ui-lab-group">
        <h4>Existing scale</h4>
        <Meta
          source="Named roles from --type-* tokens"
          used="Each row shows the role, token names, and declared values (desktop · mobile when overridden). Alias roles resolve to another role’s measures."
        />
        <div className="ui-lab-type-scale">
          {TYPE_SCALE.map((role) => (
            <article key={role.role} className="ui-lab-type-scale-row" data-kind={role.kind}>
              <p
                className="ui-lab-type-scale-sample"
                style={{
                  fontSize: role.size,
                  lineHeight: role.line,
                  fontWeight: Number(role.weight),
                }}
              >
                {role.sample}
              </p>
              <div className="ui-lab-type-scale-meta">
                <div className="ui-lab-type-scale-title">
                  <strong>{role.role}</strong>
                  {role.kind === 'alias' ? <em>alias</em> : null}
                </div>
                <dl className="ui-lab-type-scale-tokens">
                  <div>
                    <dt>Size</dt>
                    <dd>
                      <button type="button" onClick={() => copyText(role.sizeToken)} title="Copy token">
                        <code>{role.sizeToken}</code>
                      </button>
                      <span>
                        {role.size}
                        {role.mobileSize ? ` · ${role.mobileSize} mobile` : ''}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Line</dt>
                    <dd>
                      <button type="button" onClick={() => copyText(role.lineToken)} title="Copy token">
                        <code>{role.lineToken}</code>
                      </button>
                      <span>{role.line}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>
                      <button type="button" onClick={() => copyText(role.weightToken)} title="Copy token">
                        <code>{role.weightToken}</code>
                      </button>
                      <span>{role.weight}</span>
                    </dd>
                  </div>
                </dl>
                {role.aliasesTo ? (
                  <p className="ui-lab-type-note">
                    Aliases <code>{role.aliasesTo}</code>
                  </p>
                ) : null}
                {role.note ? <p className="ui-lab-type-note">{role.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Token inventory</h4>
        <Meta
          source="Every typography custom property in design-tokens.css"
          used="Declared value, resolved measure when the token is an alias, and mobile override when present. Click a name to copy."
        />
        {TOKEN_GROUPS.map((group) => {
          const rows = TYPE_TOKENS.filter((token) => token.group === group.id);
          if (!rows.length) return null;
          return (
            <div key={group.id} className="ui-lab-type-token-group">
              <h5>{group.label}</h5>
              <div className="ui-lab-type-token-table" role="table">
                <div className="ui-lab-type-token-head" role="row">
                  <span role="columnheader">Token</span>
                  <span role="columnheader">Value</span>
                  <span role="columnheader">Resolves / mobile</span>
                </div>
                {rows.map((token) => (
                  <button
                    key={token.name}
                    type="button"
                    className="ui-lab-type-token-row"
                    role="row"
                    onClick={() => copyText(token.name)}
                    title="Copy token name"
                  >
                    <code role="cell">{token.name}</code>
                    <span role="cell">{token.value}</span>
                    <span role="cell">
                      {[token.resolvesTo, token.mobileValue ? `mobile ${token.mobileValue}` : null, token.note]
                        .filter(Boolean)
                        .join(' · ') || '—'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="ui-lab-group">
        <h4>Letter spacing (not tokenized)</h4>
        <Meta
          source="Component CSS audit"
          used="There are no --tracking-* / --letter-spacing-* tokens. These are the distinct hardcoded values in use today."
        />
        <div className="ui-lab-type-token-table ui-lab-type-spacing-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Value</span>
            <span role="columnheader">Approx. uses</span>
            <span role="columnheader">Where it shows up</span>
          </div>
          {LETTER_SPACING_USAGE.map((row) => (
            <div key={row.value} className="ui-lab-type-token-row static" role="row">
              <code role="cell">{row.value}</code>
              <span role="cell">{row.count}</span>
              <span role="cell">{row.roleHint}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>Hardcoded font sizes</h4>
        <Meta
          source="Raw font-size in app/ + components/ (excl. ui-lab)"
          used="Sizes that skip --type-* tokens. Useful when deciding which steps a Figma scale should absorb."
        />
        <div className="ui-lab-type-token-table ui-lab-type-hardcoded-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Size</span>
            <span role="columnheader">Hits</span>
            <span role="columnheader">Examples</span>
          </div>
          {HARDCODED_TYPE_SIZES.map((row) => (
            <div key={row.value} className="ui-lab-type-token-row static" role="row">
              <code role="cell">{row.value}</code>
              <span role="cell">{row.count}</span>
              <span role="cell">{row.examples.join(' · ')}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ui-lab-group">
        <h4>JSON export preview</h4>
        <Meta
          source="buildTypographyExport()"
          used="Same payload as the download button: tokens, semantic roles, letter-spacing usage, hardcoded sizes, and inconsistencies. Review/simplify before Figma text styles."
        />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </div>
    </section>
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
