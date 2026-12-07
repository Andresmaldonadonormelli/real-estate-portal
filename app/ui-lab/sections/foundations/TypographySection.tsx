'use client';

import { useMemo } from 'react';
import {
  HARDCODED_TYPE_SIZES,
  LETTER_SPACING_USAGE,
  TYPE_FINDINGS,
  TYPE_SCALE,
  TYPE_TOKENS,
  buildTypographyExport,
} from '../../foundations/catalog';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson } from '../../shared';

const TOKEN_GROUPS: { id: (typeof TYPE_TOKENS)[number]['group']; label: string }[] = [
  { id: 'family', label: 'Font family' },
  { id: 'tracking', label: 'Tracking' },
  { id: 'size', label: 'Font sizes' },
  { id: 'line', label: 'Line heights' },
  { id: 'weight', label: 'Weights' },
  { id: 'composite', label: 'Composite font shorthands' },
  { id: 'alias', label: 'Alias tokens (no unique measure)' },
];

export default function TypographySection() {
  const exportPreview = useMemo(() => JSON.stringify(buildTypographyExport(), null, 2), []);

  return (
    <section className="ui-lab-section ui-lab-typography">
      <SectionHeader
        title="Typography"
        description="Current production Typography V2 — Inter, page 32/38, tracking tokens, Compact→Small. Specimens use CSS vars. V1 scale is under Archive."
        actions={
          <>
            <button
              type="button"
              className="ui-lab-export"
              onClick={() => downloadJson(buildTypographyExport(), 'am-properties-design-tokens-typography.json')}
            >
              Download typography JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens-typography.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      <Collapsible title="Status & notes">
        <Meta source="design-tokens.css · Typography V2" used="Implemented in production. Archive holds V1." />
        <ul className="ui-lab-findings">
          {TYPE_FINDINGS.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Type scale</h4>
        <Meta
          source="Named roles from --type-* tokens"
          used="Samples use var(--type-*-size/line) and Inter from --font-family-primary."
        />
        <ThemeSurface>
          <div className="ui-lab-type-scale">
            {TYPE_SCALE.map((role) => (
              <article key={role.role} className="ui-lab-type-scale-row" data-kind={role.kind}>
                <p
                  className="ui-lab-type-scale-sample"
                  style={{
                    fontFamily: 'var(--font-family-primary)',
                    fontSize: `var(${role.sizeToken})`,
                    lineHeight: `var(${role.lineToken})`,
                    fontWeight: Number(role.weight),
                    letterSpacing:
                      role.role === 'Display'
                        ? 'var(--type-display-tracking)'
                        : role.role === 'Page title'
                          ? 'var(--type-page-title-tracking)'
                          : role.role === 'Section title' || role.role === 'Financial small'
                            ? 'var(--type-section-title-tracking)'
                            : role.role === 'Card title'
                              ? 'var(--type-card-title-tracking)'
                              : role.role === 'KPI'
                                ? 'var(--type-kpi-tracking)'
                                : 'var(--tracking-normal)',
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
        </ThemeSurface>
      </div>

      <Collapsible title="Token inventory">
        <Meta
          source="Every typography custom property in design-tokens.css"
          used="Declared value, resolved measure when aliased, and mobile override when present."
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
      </Collapsible>

      <Collapsible title="Tracking tokens">
        <Meta source="--tracking-* / --type-*-tracking" used="Typography V2 tokenized letter-spacing." />
        <div className="ui-lab-type-token-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Value</span>
            <span role="columnheader">Roles</span>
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
      </Collapsible>

      <Collapsible title="Hardcoded font sizes">
        <Meta source="Raw font-size in app/ + components/ (excl. ui-lab)" used="Sizes that skip --type-* tokens." />
        <div className="ui-lab-type-token-table" role="table">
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
      </Collapsible>

      <Collapsible title="JSON export preview">
        <Meta source="buildTypographyExport()" used="Same payload as the download button." />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}
