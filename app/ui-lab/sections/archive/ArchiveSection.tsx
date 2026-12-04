'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Collapsible, Meta, SectionHeader, State, ThemeSurface } from '../../shared';

function noop() {}

export default function ArchiveSection() {
  const [legacy, setLegacy] = useState('table');

  return (
    <section className="ui-lab-section">
      <SectionHeader
        system="archive"
        title="Superseded & legacy"
        description="Styles and patterns that still ship in CSS but are unused, duplicated, or pending retirement. Not part of the current Foundations story."
      />

      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Older segmented class</h4>
          <Meta source="components/shared/workspace-common.css" used="No component renders .segmented today." />
          <div className="segmented" role="group" aria-label="Unused segmented">
            <button type="button" className={legacy === 'table' ? 'active' : ''} onClick={() => setLegacy('table')}>Table</button>
            <button type="button" className={legacy === 'months' ? 'active' : ''} onClick={() => setLegacy('months')}>Months</button>
          </div>
        </div>

        <div className="ui-lab-group">
          <h4>Quiet / secondary pill</h4>
          <Meta source="Button quiet · .secondary-pill" used="Limited or no current callers." />
          <div className="ui-lab-states">
            <State label="Quiet"><Button variant="quiet" onClick={noop}>View</Button></State>
            <State label="Secondary pill"><button type="button" className="secondary-pill">Filter</button></State>
          </div>
        </div>
      </ThemeSurface>

      <Collapsible title="Archive notes">
        <ul className="ui-lab-findings">
          <li data-severity="info">
            <strong>Current vs proposed</strong>
            <span>Production tokens stay under Foundations. Color V2 exports live only in Playground.</span>
          </li>
          <li data-severity="info">
            <strong>Vacant badge split</strong>
            <span>Portfolio vacant uses negative; unit-page vacant uses warning. Documented under Badges until unified.</span>
          </li>
          <li data-severity="info">
            <strong>Legacy color aliases</strong>
            <span>--theme-*, --bg-*, --text-*, and accent aliases remain in the Colors foundation export for migration mapping.</span>
          </li>
        </ul>
      </Collapsible>
    </section>
  );
}
