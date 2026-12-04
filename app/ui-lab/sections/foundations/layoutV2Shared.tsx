'use client';

import {
  buildLayoutV2Export,
  buildLayoutV2NumbersExport,
  buildLayoutV2ShadowsExport,
} from '../../foundations/v2/layoutSystem';
import { NEUTRAL, resolveSemantic } from '../../foundations/v2/system';
import { Collapsible, Meta, copyText, downloadJson, useLabTheme } from '../../shared';

export function LayoutV2DownloadActions() {
  return (
    <>
      <button
        type="button"
        className="ui-lab-export"
        onClick={() => downloadJson(buildLayoutV2Export(), 'am-properties-design-tokens-layout-v2.json')}
      >
        Download Layout V2 JSON
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout-v2.json" target="_blank" rel="noreferrer">
        Open Layout V2
      </a>
      <button
        type="button"
        className="ui-lab-export-link"
        onClick={() => downloadJson(buildLayoutV2NumbersExport(), 'am-properties-design-tokens-layout-v2-numbers.json')}
      >
        Numbers (Tokens Studio)
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout-v2-numbers.json" target="_blank" rel="noreferrer">
        Open numbers
      </a>
      <button
        type="button"
        className="ui-lab-export-link"
        onClick={() => downloadJson(buildLayoutV2ShadowsExport(), 'am-properties-design-tokens-layout-v2-shadows.json')}
      >
        Shadows (Tokens Studio)
      </button>
      <a className="ui-lab-export-link" href="/ui-lab/design-tokens-layout-v2-shadows.json" target="_blank" rel="noreferrer">
        Open shadows
      </a>
    </>
  );
}

/** Proposed specimen surface using Color V2 semantics (not production CSS vars). */
export function LayoutV2Surface({ children }: { children: React.ReactNode }) {
  const { theme } = useLabTheme();
  const mode = theme === 'dark' ? 'dark' : 'light';
  return (
    <div
      className="ui-lab-layout-v2-surface"
      data-mode={mode}
      style={{
        background: resolveSemantic('semantic.color.surface', mode),
        color: resolveSemantic('semantic.color.text-primary', mode),
        borderColor: resolveSemantic('semantic.color.border', mode),
        fontFamily: 'Inter, var(--font-family-primary)',
      }}
    >
      {children}
    </div>
  );
}

export function useLayoutV2Colors() {
  const { theme } = useLabTheme();
  const mode = theme === 'dark' ? 'dark' : 'light';
  return {
    mode,
    page: resolveSemantic('semantic.color.page', mode),
    surface: resolveSemantic('semantic.color.surface', mode),
    surfaceSubtle: resolveSemantic('semantic.color.surface-subtle', mode),
    text: resolveSemantic('semantic.color.text-primary', mode),
    textSecondary: resolveSemantic('semantic.color.text-secondary', mode),
    border: resolveSemantic('semantic.color.border', mode),
    borderStrong: resolveSemantic('semantic.color.border-strong', mode),
    focus: resolveSemantic('semantic.color.focus', mode),
    brand: resolveSemantic('semantic.color.brand', mode),
    onBrand: resolveSemantic('semantic.color.on-brand', mode),
    neutralChip: mode === 'light' ? NEUTRAL['100'] : NEUTRAL['800'],
  };
}

export function LayoutV2JsonPreviews() {
  return (
    <>
      <Collapsible title="Combined Layout V2 JSON preview">
        <Meta source="buildLayoutV2Export()" used="Specs + migration mappings for all four foundations." />
        <pre className="ui-lab-json">{JSON.stringify(buildLayoutV2Export(), null, 2)}</pre>
      </Collapsible>
      <Collapsible title="Tokens Studio numbers preview">
        <Meta source="buildLayoutV2NumbersExport()" used="spacing · sizing · radius · borderWidth number variables." />
        <pre className="ui-lab-json">{JSON.stringify(buildLayoutV2NumbersExport(), null, 2)}</pre>
      </Collapsible>
      <Collapsible title="Tokens Studio shadows preview">
        <Meta source="buildLayoutV2ShadowsExport()" used="Light/Dark boxShadow effect styles." />
        <pre className="ui-lab-json">{JSON.stringify(buildLayoutV2ShadowsExport(), null, 2)}</pre>
      </Collapsible>
    </>
  );
}

export function CopyChip({ label, detail, onCopy }: { label: string; detail: string; onCopy: string }) {
  return (
    <button type="button" className="ui-lab-layout-v2-chip" onClick={() => copyText(onCopy)} title="Copy token">
      <code>{label}</code>
      <span>{detail}</span>
    </button>
  );
}
