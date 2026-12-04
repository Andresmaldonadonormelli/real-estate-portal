'use client';

import { SPACE_TOKENS } from '../../foundations/catalog';
import { Meta, SectionHeader, ThemeSurface, copyText } from '../../shared';

export default function SpacingSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        system="current"
        title="Spacing & sizing"
        description="Current --space-* scale from design-tokens.css. Included in the Colors foundations JSON export — no separate spacing file yet."
      />

      <div className="ui-lab-group">
        <h4>Space scale</h4>
        <Meta source="--space-1 … --space-10" used="4px base step. Control heights and other sizing tokens remain on product surfaces; this lists the shared space ladder." />
        <ThemeSurface>
          <div className="ui-lab-space-row">
            {SPACE_TOKENS.map((token) => (
              <button key={token.name} type="button" className="ui-lab-space-chip" onClick={() => copyText(token.name)} title="Copy token">
                <i style={{ width: `var(${token.name})` }} />
                <code>{token.name}</code>
                <span>{token.value}</span>
              </button>
            ))}
          </div>
        </ThemeSurface>
      </div>
    </section>
  );
}
