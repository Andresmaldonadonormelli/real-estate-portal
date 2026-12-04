'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_SECTION,
  LAB_NAV,
  findSection,
  systemLabel,
  type LabSectionId,
} from './nav';
import { LabThemeProvider, useLabTheme } from './shared';

function readHashSection(): LabSectionId {
  if (typeof window === 'undefined') return DEFAULT_SECTION;
  const raw = window.location.hash.replace(/^#/, '');
  return findSection(raw).id;
}

export default function LabShell({
  renderSection,
}: {
  renderSection: (id: LabSectionId) => ReactNode;
}) {
  return (
    <LabThemeProvider>
      <LabShellInner renderSection={renderSection} />
    </LabThemeProvider>
  );
}

function LabShellInner({
  renderSection,
}: {
  renderSection: (id: LabSectionId) => ReactNode;
}) {
  const { theme, setTheme } = useLabTheme();
  const [sectionId, setSectionId] = useState<LabSectionId>(DEFAULT_SECTION);
  const [navOpen, setNavOpen] = useState(false);
  const section = useMemo(() => findSection(sectionId), [sectionId]);

  useEffect(() => {
    const sync = () => setSectionId(readHashSection());
    if (!window.location.hash) {
      window.history.replaceState(null, '', `#${DEFAULT_SECTION}`);
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function go(id: LabSectionId) {
    window.location.hash = id;
    setSectionId(id);
    setNavOpen(false);
  }

  return (
    <div className="ui-lab" data-theme={theme}>
      <aside className={`ui-lab-sidebar ${navOpen ? 'is-open' : ''}`}>
        <div className="ui-lab-sidebar-brand">
          <p className="ui-lab-kicker">AM Properties</p>
          <strong>UI Lab</strong>
          <span>Public · mock data only</span>
        </div>

        <div className="ui-lab-system-legend" aria-label="Design system legend">
          <span data-system="current">Current</span>
          <span data-system="proposed">Proposed</span>
          <span data-system="archive">Archived</span>
        </div>

        <nav className="ui-lab-nav" aria-label="UI Lab">
          {LAB_NAV.map((group) => (
            <div key={group.id} className="ui-lab-nav-group">
              <p>{group.label}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={item.id === sectionId ? 'is-active' : undefined}
                      data-system={item.system}
                      onClick={() => go(item.id)}
                    >
                      <span>{item.label}</span>
                      {item.status && item.status !== 'ready' ? (
                        <em>{item.status === 'partial' ? 'Partial' : 'Soon'}</em>
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {navOpen ? <button type="button" className="ui-lab-nav-backdrop" aria-label="Close navigation" onClick={() => setNavOpen(false)} /> : null}

      <div className="ui-lab-main">
        <header className="ui-lab-topbar">
          <button type="button" className="ui-lab-nav-toggle" onClick={() => setNavOpen((open) => !open)}>
            Menu
          </button>
          <div className="ui-lab-topbar-copy">
            <p className="ui-lab-kicker">{systemLabel(section.system)} design system</p>
            <h1>{section.label}</h1>
          </div>
          <div className="ui-lab-theme-toggle" role="group" aria-label="Color theme">
            <button type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>
              Light
            </button>
            <button type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>
              Dark
            </button>
          </div>
        </header>

        <div className="ui-lab-content">{renderSection(sectionId)}</div>
      </div>
    </div>
  );
}
