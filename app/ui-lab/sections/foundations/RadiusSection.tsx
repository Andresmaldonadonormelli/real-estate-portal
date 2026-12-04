'use client';

import { RADIUS_TOKENS } from '../../foundations/catalog';
import { Meta, SectionHeader, ThemeSurface, copyText } from '../../shared';

export default function RadiusSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        system="current"
        title="Radius"
        description="Current corner-radius tokens. Included in the Colors foundations JSON export."
      />

      <div className="ui-lab-group">
        <h4>Corner radius</h4>
        <Meta source="--radius-* in design-tokens.css" used="Legacy --radius / --radius-lg alias the control tokens." />
        <ThemeSurface>
          <div className="ui-lab-radius-grid">
            {RADIUS_TOKENS.map((token) => (
              <button key={token.name} type="button" className="ui-lab-radius-card" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ borderRadius: `var(${token.name})` }} />
                <code>{token.name}</code>
                <span>{token.value}</span>
                {token.note ? <em>{token.note}</em> : null}
              </button>
            ))}
          </div>
        </ThemeSurface>
      </div>
    </section>
  );
}
