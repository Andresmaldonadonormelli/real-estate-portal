'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ThemeMode } from './foundations/catalog';
import { systemLabel, type LabSystem } from './nav';

type LabThemeContextValue = {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

const LabThemeContext = createContext<LabThemeContextValue | null>(null);

const THEME_KEY = 'ui-lab-theme';

export function LabThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') setThemeState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((current) => (current === 'light' ? 'dark' : 'light')),
    }),
    [theme]
  );

  return <LabThemeContext.Provider value={value}>{children}</LabThemeContext.Provider>;
}

export function useLabTheme() {
  const ctx = useContext(LabThemeContext);
  if (!ctx) throw new Error('useLabTheme must be used within LabThemeProvider');
  return ctx;
}

export function downloadJson(payload: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function copyText(value: string) {
  void navigator.clipboard?.writeText(value);
}

export function SectionHeader({
  title,
  description,
  system,
  actions,
}: {
  title: string;
  description: string;
  system: LabSystem;
  actions?: ReactNode;
}) {
  return (
    <div className="ui-lab-section-head">
      <div>
        <div className="ui-lab-section-kicker">
          <span data-system={system}>{systemLabel(system)}</span>
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {actions ? <div className="ui-lab-export-actions">{actions}</div> : null}
    </div>
  );
}

export function Meta({ source, used }: { source: string; used: string }) {
  return (
    <p className="ui-lab-meta">
      <code>{source}</code>
      <span>{used}</span>
    </p>
  );
}

export function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ui-lab-state">
      <span>{label}</span>
      {children}
    </div>
  );
}

export function Collapsible({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="ui-lab-collapse" open={defaultOpen}>
      <summary>{title}</summary>
      <div className="ui-lab-collapse-body">{children}</div>
    </details>
  );
}

export function PlaceholderNote({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="ui-lab-placeholder">
      <strong>{title}</strong>
      <p>{detail}</p>
    </div>
  );
}

export function ThemeSurface({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`ui-lab-surface ${className}`.trim()}>{children}</div>;
}

export function FramePreview({ view, height }: { view: string; height?: number }) {
  const { theme } = useLabTheme();
  return (
    <figure className="ui-lab-frame">
      <figcaption>{theme === 'light' ? 'Light' : 'Dark'} · mock data</figcaption>
      <iframe
        title={`${view} ${theme}`}
        src={`/ui-lab/embed?theme=${theme}&view=${view}`}
        style={height ? { height } : undefined}
      />
    </figure>
  );
}
