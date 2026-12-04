'use client';

import { useEffect, useRef, useState } from 'react';
import { BORDER_TOKENS, SHADOW_TOKENS } from '../../foundations/catalog';
import { Meta, SectionHeader, ThemeSurface, copyText, useLabTheme } from '../../shared';

export default function BordersShadowsSection() {
  const { theme } = useLabTheme();

  return (
    <section className="ui-lab-section">
      <SectionHeader
        system="current"
        title="Borders & shadows"
        description="Current border width/color tokens and elevation shadows. Included in the Colors foundations JSON export."
      />

      <div className="ui-lab-group">
        <h4>Borders</h4>
        <Meta source="--border-width + --color-border*" used="Live colors follow the global theme toggle." />
        <ThemeSurface>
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
              <button key={token.name} type="button" className="ui-lab-measure" onClick={() => copyText(token.name)} title="Copy token">
                <code>{token.name}</code>
                <span>{token.value}</span>
              </button>
            ))}
          </div>
        </ThemeSurface>
      </div>

      <div className="ui-lab-group">
        <h4>Shadows</h4>
        <Meta source="--shadow-* in design-tokens.css" used="Some light desktop shadows activate at ≥768px." />
        <ThemeSurface>
          <div className="ui-lab-shadow-grid">
            {SHADOW_TOKENS.map((token) => (
              <div key={token.name} className="ui-lab-shadow-card" style={{ boxShadow: `var(${token.name})` }}>
                <code>{token.name}</code>
                <span>{theme === 'light' ? token.light : token.dark}</span>
              </div>
            ))}
          </div>
        </ThemeSurface>
      </div>
    </section>
  );
}

function ResolvedVar({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState('');
  const { theme } = useLabTheme();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setValue(getComputedStyle(node).getPropertyValue(name).trim());
  }, [name, theme]);

  return (
    <>
      <span ref={ref} hidden style={{ color: `var(${name})` }} />
      <em>{value || '…'}</em>
    </>
  );
}
