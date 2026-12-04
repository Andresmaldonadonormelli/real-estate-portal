'use client';

import { useMemo } from 'react';
import {
  TRACKING_V2,
  TYPE_V2_GROUP_LABELS,
  TYPE_V2_MAPPING,
  TYPE_V2_NOTES,
  TYPE_V2_STYLES,
  buildTypographyV2Export,
  type TypeV2Style,
} from '../../foundations/v2/typography';
import { Collapsible, Meta, SectionHeader, ThemeSurface, copyText, downloadJson } from '../../shared';

const GROUPS: TypeV2Style['group'][] = ['financial', 'heading', 'body', 'small', 'caption'];

export default function TypographyV2Section() {
  const exportPreview = useMemo(() => JSON.stringify(buildTypographyV2Export(), null, 2), []);

  return (
    <section className="ui-lab-section ui-lab-type-v2">
      <SectionHeader
        system="proposed"
        title="Typography V2"
        description="Proposed Inter text styles — separate from Foundations → Typography (current). Not applied to production. Import into Figma via Tokens Studio as native Text Styles."
        actions={
          <>
            <button
              type="button"
              className="ui-lab-export"
              onClick={() => downloadJson(buildTypographyV2Export(), 'am-properties-design-tokens-typography-v2.json')}
            >
              Download Typography V2 JSON
            </button>
            <a className="ui-lab-export-link" href="/ui-lab/design-tokens-typography-v2.json" target="_blank" rel="noreferrer">
              Open JSON
            </a>
          </>
        }
      />

      <Collapsible title="Direction" defaultOpen>
        <ul className="ui-lab-findings">
          {TYPE_V2_NOTES.map((note) => (
            <li key={note.title} data-severity={note.severity}>
              <strong>{note.title}</strong>
              <span>{note.detail}</span>
            </li>
          ))}
        </ul>
      </Collapsible>

      <div className="ui-lab-group">
        <h4>Letter-spacing tokens</h4>
        <Meta source="tracking.tight-4 … tracking.normal" used="Percent of font size. CSS equivalent uses em (−4% → −0.04em)." />
        <ThemeSurface>
          <div className="ui-lab-type-v2-tracking">
            {TRACKING_V2.map((token) => (
              <button key={token.name} type="button" onClick={() => copyText(token.name)} title="Copy token">
                <code>{token.name}</code>
                <strong>{token.percent}%</strong>
                <span>{token.em}</span>
              </button>
            ))}
          </div>
        </ThemeSurface>
      </div>

      {GROUPS.map((group) => {
        const styles = TYPE_V2_STYLES.filter((style) => style.group === group);
        return (
          <div key={group} className="ui-lab-group">
            <h4>{TYPE_V2_GROUP_LABELS[group]}</h4>
            <ThemeSurface>
              <div className="ui-lab-type-v2-scale">
                {styles.map((style) => (
                  <article key={style.id} className="ui-lab-type-v2-row">
                    <p
                      className="ui-lab-type-v2-sample"
                      style={{
                        fontFamily: 'Inter, var(--font-family-primary)',
                        fontSize: style.fontSize,
                        lineHeight: `${style.lineHeight}px`,
                        fontWeight: style.fontWeight,
                        letterSpacing: `${style.letterSpacingPercent / 100}em`,
                        fontVariantNumeric: style.tabularNums ? 'tabular-nums' : undefined,
                      }}
                    >
                      {style.sample}
                    </p>
                    <div className="ui-lab-type-v2-meta">
                      <div className="ui-lab-type-scale-title">
                        <strong>
                          {TYPE_V2_GROUP_LABELS[style.group]}/{style.name}
                        </strong>
                        {style.tabularNums ? <em>tnum</em> : null}
                      </div>
                      <code>{style.id}</code>
                      <span>
                        {style.fontSize}/{style.lineHeight}/{style.fontWeight}/{style.letterSpacingPercent}%
                        {style.mobileFontSize != null
                          ? ` · mobile ${style.mobileFontSize}/${style.mobileLineHeight}`
                          : ''}
                      </span>
                      {style.note ? <p className="ui-lab-type-note">{style.note}</p> : null}
                      {style.mobileFontSize != null ? (
                        <p
                          className="ui-lab-type-v2-mobile-sample"
                          style={{
                            fontFamily: 'Inter, var(--font-family-primary)',
                            fontSize: style.mobileFontSize,
                            lineHeight: `${style.mobileLineHeight}px`,
                            fontWeight: style.fontWeight,
                            letterSpacing: `${style.letterSpacingPercent / 100}em`,
                            fontVariantNumeric: style.tabularNums ? 'tabular-nums' : undefined,
                          }}
                        >
                          Mobile · {style.sample}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </ThemeSurface>
          </div>
        );
      })}

      <Collapsible title="Existing → V2 mapping">
        <Meta source="Current Foundations typography roles" used="Consolidate aliases and snap hardcoded sizes to the proposed styles." />
        <div className="ui-lab-type-token-table" role="table">
          <div className="ui-lab-type-token-head" role="row">
            <span role="columnheader">Existing</span>
            <span role="columnheader">Status</span>
            <span role="columnheader">Proposed</span>
          </div>
          {TYPE_V2_MAPPING.map((row) => (
            <button
              key={row.existing + row.proposed}
              type="button"
              className="ui-lab-type-token-row"
              role="row"
              data-status={row.status}
              onClick={() => copyText(row.proposed)}
              title="Copy proposed id"
            >
              <code role="cell">{row.existing}</code>
              <span role="cell">{row.status}</span>
              <span role="cell">
                <code>{row.proposed}</code>
                <em className="ui-lab-type-note">{row.detail}</em>
              </span>
            </button>
          ))}
        </div>
      </Collapsible>

      <Collapsible title="JSON export preview">
        <Meta
          source="buildTypographyV2Export()"
          used="Tokens Studio composite typography tokens + primitives. Same payload as the download button."
        />
        <pre className="ui-lab-json">{exportPreview}</pre>
      </Collapsible>
    </section>
  );
}
