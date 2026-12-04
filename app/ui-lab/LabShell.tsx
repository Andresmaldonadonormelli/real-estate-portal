'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_SECTION,
  LAB_NAV,
  buildHash,
  defaultVersion,
  findSection,
  parseHash,
  versionLabel,
  type LabSectionId,
  type LabVersion,
} from './nav';
import { LabThemeProvider, useLabTheme } from './shared';

export default function LabShell({
  renderSection,
}: {
  renderSection: (id: LabSectionId, version: LabVersion) => ReactNode;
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
  renderSection: (id: LabSectionId, version: LabVersion) => ReactNode;
}) {
  const { theme, setTheme } = useLabTheme();
  const [sectionId, setSectionId] = useState<LabSectionId>(DEFAULT_SECTION);
  const [version, setVersion] = useState<LabVersion>(() => defaultVersion(findSection(DEFAULT_SECTION)));
  const [navOpen, setNavOpen] = useState(false);
  const section = useMemo(() => findSection(sectionId), [sectionId]);
  const visibleVersions = section.versions;

  useEffect(() => {
    const sync = () => {
      const parsed = parseHash(window.location.hash);
      setSectionId(parsed.section);
      setVersion(parsed.version);
      const expected = buildHash(parsed.section, parsed.version);
      if (window.location.hash !== expected) {
        window.history.replaceState(null, '', expected);
      }
    };
    if (!window.location.hash) {
      const initial = findSection(DEFAULT_SECTION);
      window.history.replaceState(null, '', buildHash(initial.id, defaultVersion(initial)));
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function goSection(id: LabSectionId) {
    const next = findSection(id);
    const nextVersion = defaultVersion(next);
    window.location.hash = `${next.id}/${nextVersion}`;
    setSectionId(next.id);
    setVersion(nextVersion);
    setNavOpen(false);
  }

  function goVersion(next: LabVersion) {
    if (!section.versions.includes(next)) return;
    window.location.hash = `${section.id}/${next}`;
    setVersion(next);
  }

  return (
    <div className="ui-lab" data-theme={theme} data-lab-version={version}>
      <aside className={`ui-lab-sidebar ${navOpen ? 'is-open' : ''}`}>
        <div className="ui-lab-sidebar-brand">
          <p className="ui-lab-kicker">AM Properties</p>
          <strong>UI Lab</strong>
          <span>Public · mock data only</span>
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
                      onClick={() => goSection(item.id)}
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

      {navOpen ? (
        <button type="button" className="ui-lab-nav-backdrop" aria-label="Close navigation" onClick={() => setNavOpen(false)} />
      ) : null}

      <div className="ui-lab-main">
        <header className="ui-lab-topbar">
          <button type="button" className="ui-lab-nav-toggle" onClick={() => setNavOpen((open) => !open)}>
            Menu
          </button>
          <div className="ui-lab-topbar-copy">
            <h1>{section.label}</h1>
            {visibleVersions.length > 1 ? (
              <div className="ui-lab-version-tabs" role="tablist" aria-label={`${section.label} version`}>
                {visibleVersions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={version === item}
                    className={version === item ? 'is-active' : undefined}
                    onClick={() => goVersion(item)}
                  >
                    {versionLabel(item)}
                  </button>
                ))}
              </div>
            ) : null}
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

        <div className="ui-lab-content">{renderSection(sectionId, version)}</div>
      </div>
    </div>
  );
}
