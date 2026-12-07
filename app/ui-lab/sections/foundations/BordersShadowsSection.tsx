'use client';

import {
  BORDER_FINDINGS,
  HARDCODED_SHADOWS,
  LAYOUT_BORDERS,
  LAYOUT_SHADOWS,
  SHADOW_FINDINGS,
} from '../../foundations/layoutAudit';
import { Collapsible, Meta, SectionHeader, ThemeSurface, useLabTheme } from '../../shared';
import {
  FindingsList,
  HardcodedTable,
  LayoutDownloadActions,
  LayoutJsonPreview,
  TokenTable,
} from './layoutShared';

export default function BordersShadowsSection() {
  const { theme } = useLabTheme();
  const borderWidths = LAYOUT_BORDERS.filter((token) => token.group === 'border-width');
  const borderColors = LAYOUT_BORDERS.filter((token) => token.group === 'border-color' || token.group === 'border-alias');
  const focusTokens = LAYOUT_BORDERS.filter((token) => token.group === 'focus');
  const shadows = LAYOUT_SHADOWS.filter((token) => token.group === 'shadow');
  const shadowAliases = LAYOUT_SHADOWS.filter((token) => token.group === 'shadow-alias');
  const coreShadows = shadows.filter((token) =>
    ['--shadow-none', '--shadow-sm', '--shadow-md', '--shadow-lg'].includes(token.name)
  );

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Current Layout V2 borders, focus rings, and elevation (none / sm / md / lg). Specimens use production CSS variables."
        actions={<LayoutDownloadActions />}
      />

      <div className="ui-lab-group">
        <h4>Borders — notes</h4>
        <FindingsList findings={BORDER_FINDINGS} />
      </div>

      <div className="ui-lab-group">
        <h4>Border width & colors</h4>
        <Meta source="--border-width · --color-border*" used="Dividers are almost always 1px solid var(--border-color)." />
        <TokenTable tokens={[...borderWidths, ...borderColors]} />
        <ThemeSurface>
          <div className="ui-lab-border-samples">
            <div className="ui-lab-border-sample" style={{ borderWidth: 'var(--border-width)', borderColor: 'var(--color-border)' }}>
              <strong>Default divider</strong>
              <code>1px solid var(--color-border)</code>
            </div>
            <div className="ui-lab-border-sample" style={{ borderWidth: 'var(--border-width)', borderColor: 'var(--color-border-strong)' }}>
              <strong>Strong</strong>
              <code>1px solid var(--color-border-strong)</code>
            </div>
          </div>
        </ThemeSurface>
      </div>

      <div className="ui-lab-group">
        <h4>Focus rings</h4>
        <Meta source="--focus-outline-* · --focus-ring" used={`Live theme: ${theme}. Prefer outline 2px + offset 2px.`} />
        <ThemeSurface>
          <button
            type="button"
            style={{
              padding: '12px 20px',
              borderRadius: 'var(--radius-control)',
              border: '1px solid var(--color-border)',
              background: 'var(--color-surface-subtle)',
              color: 'var(--color-text-primary)',
              outline: '2px solid var(--color-focus)',
              outlineOffset: 'var(--focus-outline-offset)',
              font: 'var(--font-button)',
            }}
          >
            Focus specimen
          </button>
        </ThemeSurface>
        <TokenTable tokens={focusTokens} />
      </div>

      <div className="ui-lab-group">
        <h4>Shadows — notes</h4>
        <FindingsList findings={SHADOW_FINDINGS} />
      </div>

      <div className="ui-lab-group">
        <h4>Shadow scale</h4>
        <Meta source="--shadow-none / sm / md / lg" used="Cards default to none. Roles alias onto this scale." />
        <ThemeSurface>
          <div className="ui-lab-shadow-grid">
            {coreShadows.map((token) => (
              <div
                key={token.name}
                className="ui-lab-shadow-card"
                style={{
                  boxShadow: `var(${token.name})`,
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <code>{token.name}</code>
                <span>{theme === 'light' ? token.light : token.dark}</span>
              </div>
            ))}
          </div>
        </ThemeSurface>
        <div className="ui-lab-stack">
          <TokenTable tokens={shadows} columns={['token', 'light', 'dark', 'notes']} />
        </div>
      </div>

      <Collapsible title="Shadow role aliases">
        <TokenTable tokens={shadowAliases} />
      </Collapsible>

      <Collapsible title="Hardcoded shadows">
        <Meta source="box-shadow literals" used="Modals, sheets, and accents that skip --shadow-*." />
        <HardcodedTable rows={HARDCODED_SHADOWS} />
      </Collapsible>

      <LayoutJsonPreview />
    </section>
  );
}
