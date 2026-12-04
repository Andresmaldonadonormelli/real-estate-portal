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

  return (
    <section className="ui-lab-section">
      <SectionHeader
        description="Current borders, dividers, focus rings, and elevation shadows. Combined layout JSON also covers spacing and radius."
        actions={<LayoutDownloadActions />}
      />

      <div className="ui-lab-group">
        <h4>Borders — findings</h4>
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
              <code>1px solid var(--border-color)</code>
            </div>
            <div className="ui-lab-border-sample" style={{ borderWidth: 'var(--border-width)', borderColor: 'var(--color-border-strong)' }}>
              <strong>Strong</strong>
              <code>1px solid var(--border-strong)</code>
            </div>
          </div>
        </ThemeSurface>
      </div>

      <div className="ui-lab-group">
        <h4>Focus rings</h4>
        <Meta source="--focus-ring → --color-focus → --color-brand" used={`Live theme: ${theme}. Product also invents box-shadow focus rings.`} />
        <TokenTable tokens={focusTokens} />
      </div>

      <div className="ui-lab-group">
        <h4>Shadows — findings</h4>
        <FindingsList findings={SHADOW_FINDINGS} />
      </div>

      <div className="ui-lab-group">
        <h4>Shadow tokens</h4>
        <Meta source="--shadow-*" used="Light card shadows appear at ≥768px; dark always elevated." />
        <ThemeSurface>
          <div className="ui-lab-shadow-grid">
            {shadows.map((token) => (
              <div key={token.name} className="ui-lab-shadow-card" style={{ boxShadow: `var(${token.name})` }}>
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

      <Collapsible title="Shadow aliases">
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
