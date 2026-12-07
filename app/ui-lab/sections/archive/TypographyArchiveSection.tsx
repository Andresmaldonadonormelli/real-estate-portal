'use client';

import { useMemo } from 'react';
import {
  V1_HARDCODED_TYPE_SIZES,
  V1_LETTER_SPACING_USAGE,
  V1_TYPE_FINDINGS,
  V1_TYPE_SCALE,
  buildArchiveTypographyExport,
} from '../../foundations/archive/v1Typography';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson } from '../../shared';

export default function TypographyArchiveSection() {
  const exportPreview = useMemo(() => JSON.stringify(buildArchiveTypographyExport(), null, 2), []);

  return (
    <section className="ui-lab-section ui-lab-typography">
      <SectionHeader
        description="Archived Typography V1 — page title 36px, compact 13px, unitless line-heights, no tracking tokens. Current uses production Typography V2."
        actions={
          <>
            <button
              type="button"
              className="ui-lab-export"
              onClick={() => downloadJson(buildArchiveTypographyExport(), 'am-properties-design-tokens-archive-typography-v1.json')}
            >
              Download archive typography JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens-archive-typography-v1.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      <Collapsible title="Why archived" defaultOpen>
        <Meta source="Pre Typography V2 production apply" used="Historical reference only." />
        <ul className="ui-lab-findings">
          {V1_TYPE_FINDINGS.map((finding) => (
            <li key={finding.title} data-severity={finding.severity}>
              <strong>{finding.title}</strong>
              <span>{finding.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>V1 type scale</h4>
        <ThemeSurface>
          <div className="ui-lab-type-scale">
            {V1_TYPE_SCALE.map((role) => (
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
                        <code>{role.lineToken}</code>
                        <span>{role.line}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Weight</dt>
                      <dd>
                        <code>{role.weightToken}</code>
                        <span>{role.weight}</span>
                      </dd>
                    </div>
                  </dl>
                  {role.note ? <p className="ui-lab-type-note">{role.note}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </ThemeSurface>
      </div>

      <Collapsible title="V1 letter spacing (not tokenized)">
        <div className="ui-lab-type-token-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Value</span>
            <span role="columnheader">Approx. uses</span>
            <span role="columnheader">Where</span>
          </div>
          {V1_LETTER_SPACING_USAGE.map((row) => (
            <div key={row.value} className="ui-lab-type-token-row static" role="row">
              <code role="cell">{row.value}</code>
              <span role="cell">{row.count}</span>
              <span role="cell">{row.roleHint}</span>
            </div>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="V1 hardcoded font sizes">
        <div className="ui-lab-type-token-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Size</span>
            <span role="columnheader">Hits</span>
            <span role="columnheader">Examples</span>
          </div>
          {V1_HARDCODED_TYPE_SIZES.map((row) => (
            <div key={row.value} className="ui-lab-type-token-row static" role="row">
              <code role="cell">{row.value}</code>
              <span role="cell">{row.count}</span>
              <span role="cell">{row.examples.join(' · ')}</span>
            </div>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="Archive JSON preview">
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}
