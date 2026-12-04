'use client';

import { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { PageAction, ProductSelect, SecondaryButton, SegmentedControl, UnderlineTabs } from '@/components/common/ProductControls';
import PropertyPicker from '@/components/common/PropertyPicker';
import NotificationBell from '@/components/dashboard/NotificationBell';
import { Button } from '@/components/ui/Button';
import { LAB_PROPERTIES } from '../../fixtures';
import {
  FramePreview,
  Meta,
  PlaceholderNote,
  SectionHeader,
  State,
  ThemeSurface,
} from '../../shared';

function noop() {}

const reviewButton = {
  padding: '10px 14px',
  border: 0,
  borderRadius: 'var(--radius-pill)',
  background: 'var(--accent)',
  color: 'var(--accent-contrast)',
  cursor: 'pointer',
} as const;

export function ButtonsSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        title="Buttons"
        description="Shared Button and product action classes from the application — not duplicated lab implementations."
      />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Page action</h4>
          <Meta source="components/common/ProductControls.tsx · components/ui/Button.tsx" used="Ledger, properties, utilities page actions." />
          <div className="ui-lab-states">
            <State label="Default"><PageAction onClick={noop}>Add transaction</PageAction></State>
            <State label="Disabled"><PageAction onClick={noop} disabled>Add transaction</PageAction></State>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Primary button</h4>
          <Meta source="components/ui/Button.tsx" used="DocumentsTab import action." />
          <div className="ui-lab-states">
            <State label="Default"><Button onClick={noop}>Import</Button></State>
            <State label="Disabled"><Button onClick={noop} disabled>Import</Button></State>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Secondary</h4>
          <Meta source="ProductControls · Button" used="SecondaryButton and Button secondary variants." />
          <div className="ui-lab-states">
            <State label="SecondaryButton"><SecondaryButton onClick={noop}>Cancel</SecondaryButton></State>
            <State label="Button secondary"><Button variant="secondary" onClick={noop}>Cancel</Button></State>
            <State label="Disabled"><SecondaryButton onClick={noop} disabled>Cancel</SecondaryButton></State>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Destructive</h4>
          <Meta source="Button · account/transaction CSS" used="Destructive Button plus product outline/text classes." />
          <div className="ui-lab-states">
            <State label="Button"><Button variant="destructive" onClick={noop}>Archive</Button></State>
            <State label="Outline"><button type="button" className="product-destructive-outline">Archive utility</button></State>
            <State label="Text"><button type="button" className="transaction-archive-button">Delete transaction</button></State>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Accent actions</h4>
          <Meta source="workspace-common · transaction-modal · dashboard-workspace · account" used="Shared accent fills used across the product." />
          <div className="ui-lab-states">
            <State label="Primary"><button type="button" className="primary-action" style={reviewButton}>Continue</button></State>
            <State label="Save"><button type="button" className="workspace-primary-button">Save</button></State>
            <State label="Save disabled"><button type="button" className="workspace-primary-button" disabled>Save</button></State>
            <State label="Post"><button type="button" className="quick-add-submit">Post</button></State>
            <State label="Add"><button type="button" className="pulse-add-button"><Plus size={18} /><span>Add</span><ChevronDown size={16} aria-hidden="true" /></button></State>
            <State label="Actions"><span className="actions-page-cta">Review</span></State>
          </div>
        </div>
      </ThemeSurface>
    </section>
  );
}

export function ButtonsArchiveSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader description="Unused or superseded button variants. Not part of the current control set." />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Quiet / secondary pill</h4>
          <Meta source="Button quiet · .secondary-pill" used="Limited or no current callers." />
          <div className="ui-lab-states">
            <State label="Quiet"><Button variant="quiet" onClick={noop}>View</Button></State>
            <State label="Secondary pill"><button type="button" className="secondary-pill">Filter</button></State>
          </div>
        </div>
      </ThemeSurface>
    </section>
  );
}

export function InputsFormsSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader title="Inputs & forms" description="Shared inputs, search fields, and form controls from the product." />
      <PlaceholderNote title="Planned" detail="Wire ProductSelect, ledger search, and account form fields here using the real shared components and mock values only." />
    </section>
  );
}

export function SelectionControlsSection() {
  const [ledger, setLedger] = useState('');
  const [overview, setOverview] = useState('');
  const [utilities, setUtilities] = useState<string[]>(['triskett']);
  const [extra, setExtra] = useState('0');
  const [view, setView] = useState<'table' | 'months'>('table');

  function toggleUtility(id: string) {
    setUtilities((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <section className="ui-lab-section">
      <SectionHeader
        title="Selection controls"
        description="Property pickers, selects, and segmented option groups from the live product components."
      />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Ledger property picker</h4>
          <Meta source="components/common/PropertyPicker.tsx" used="Ledger wide-screen select; mobile sheet below." />
          <div className="ui-lab-row"><PropertyPicker value={ledger} properties={LAB_PROPERTIES} onChange={setLedger} /></div>
        </div>
        <div className="ui-lab-group">
          <h4>Overview select</h4>
          <Meta source="ProductSelect · app/page.tsx" used="Overview desktop filter." />
          <div className="ui-lab-row">
            <ProductSelect aria-label="Property" value={overview} onChange={(event) => setOverview(event.target.value)}>
              <option value="">All properties</option>
              {LAB_PROPERTIES.map((property) => (
                <option key={property.id} value={property.id}>{property.address}</option>
              ))}
            </ProductSelect>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Utility property list</h4>
          <Meta source="utilities-workspace.css" used="Multi-select property list on utilities." />
          <div className="utility-property-picker">
            {LAB_PROPERTIES.map((property) => (
              <label key={property.id} className={`utility-property-option ${utilities.includes(property.id) ? 'selected' : ''}`}>
                <input type="checkbox" checked={utilities.includes(property.id)} onChange={() => toggleUtility(property.id)} />
                <span>{property.address}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Mortgage amounts</h4>
          <Meta source="SegmentedControl · improve-controls.css" used="PropertyImprove extra principal options." />
          <SegmentedControl
            value={extra}
            onChange={setExtra}
            label="Extra monthly principal"
            className="improve-mortgage-options"
            options={[
              { value: '0', label: '$0' },
              { value: '20', label: '+$20' },
              { value: '50', label: '+$50' },
              { value: '100', label: '+$100' },
              { value: 'custom', label: 'Custom' },
            ]}
          />
        </div>
        <div className="ui-lab-group">
          <h4>Ledger view toggle</h4>
          <Meta source="LedgerTab · ledger-workspace-clean.css" used="Table / months aria-pressed toggle." />
          <div className="ledger-view-toggle" role="group" aria-label="Ledger view">
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button>
            <button type="button" aria-pressed={view === 'months'} onClick={() => setView('months')}>Months</button>
          </div>
        </div>
      </ThemeSurface>

      <div className="ui-lab-group">
        <h4>Mobile property picker</h4>
        <Meta source="PropertyPicker embed" used="Same shared component in a 390px frame. Mock properties only." />
        <div className="ui-lab-embed-grid">
          <FramePreview view="picker-open" />
          <FramePreview view="picker" height={140} />
          <FramePreview view="chips" height={120} />
        </div>
      </div>
    </section>
  );
}

export function TabsNavigationSection() {
  const [section, setSection] = useState('overview');
  const [chart, setChart] = useState('cash');
  const [portfolio, setPortfolio] = useState('properties');
  const [ledger, setLedger] = useState<'ledger' | 'statements' | 'documents'>('ledger');
  const sections = [
    { value: 'overview', label: 'Overview' },
    { value: 'improve', label: 'Improve' },
    { value: 'units', label: 'Units' },
    { value: 'documents', label: 'Documents' },
  ] as const;

  return (
    <section className="ui-lab-section">
      <SectionHeader
        title="Tabs & navigation"
        description="Shared segmented controls and underline tabs used across property, portfolio, and ledger."
      />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Property sections</h4>
          <Meta source="SegmentedControl · property-workspace.css" used="properties/[id] subnav." />
          <SegmentedControl value={section} onChange={setSection} label="Property sections" className="property-subnav" options={sections} />
        </div>
        <div className="ui-lab-group">
          <h4>Chart modes</h4>
          <Meta source="property-chart-modes" used="Rules ready; not yet mounted on a page." />
          <SegmentedControl
            value={chart}
            onChange={setChart}
            label="Chart mode"
            className="property-chart-modes"
            options={[
              { value: 'cash', label: 'Cash' },
              { value: 'income', label: 'Income' },
              { value: 'expenses', label: 'Expenses' },
            ]}
          />
        </div>
        <div className="ui-lab-group">
          <h4>Underline tabs</h4>
          <Meta source="UnderlineTabs · Tabs.tsx" used="Portfolio and ledger section tabs." />
          <UnderlineTabs
            primary
            value={portfolio}
            onChange={setPortfolio}
            label="Portfolio sections"
            options={[
              { value: 'properties', label: 'Properties' },
              { value: 'units', label: 'Units' },
              { value: 'improve', label: 'Improve' },
            ]}
          />
          <div className="ui-lab-stack">
            <UnderlineTabs
              primary
              value={ledger}
              onChange={setLedger}
              label="Transaction sections"
              className="ledger-v230-tabs"
              options={[
                { value: 'ledger', label: 'Transactions' },
                { value: 'statements', label: 'Statements' },
                { value: 'documents', label: 'Documents' },
              ]}
            />
          </div>
        </div>
      </ThemeSurface>
    </section>
  );
}

export function TabsArchiveSection() {
  const [legacy, setLegacy] = useState('table');
  return (
    <section className="ui-lab-section">
      <SectionHeader description="Superseded navigation patterns that still ship in CSS but are unused." />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Older segmented class</h4>
          <Meta source="components/shared/workspace-common.css" used="No component renders .segmented today." />
          <div className="segmented" role="group" aria-label="Unused segmented">
            <button type="button" className={legacy === 'table' ? 'active' : ''} onClick={() => setLegacy('table')}>Table</button>
            <button type="button" className={legacy === 'months' ? 'active' : ''} onClick={() => setLegacy('months')}>Months</button>
          </div>
        </div>
      </ThemeSurface>
    </section>
  );
}

export function BadgesIndicatorsSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        title="Badges & indicators"
        description="Status chips from portfolio, units, transactions, and account — real product classes."
      />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Portfolio unit status</h4>
          <Meta source="property-preview.css · PortfolioLists" used="Vacant uses negative." />
          <div className="ui-lab-badges">
            <span className="portfolio-unit-status" data-kind="occupied">Occupied</span>
            <span className="portfolio-unit-status" data-kind="ending">Lease ending</span>
            <span className="portfolio-unit-status" data-kind="vacant">Vacant · 18 days</span>
            <span className="portfolio-unit-status" data-kind="move-in">Move-in</span>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Unit page status</h4>
          <Meta source="property-workspace-foundations.css · PropertyUnits" used="Vacant uses warning." />
          <div className="ui-lab-badges">
            <span className="unit-status occupied">Occupied</span>
            <span className="unit-status vacant">Vacant</span>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Transaction status</h4>
          <Meta source="transaction-modal.css" used="pending, review, confirmed." />
          <div className="ui-lab-badges">
            <span className="transaction-status-chip" data-status="pending">Pending</span>
            <span className="transaction-status-chip" data-status="review">Needs review</span>
            <span className="transaction-status-chip" data-status="confirmed">Confirmed</span>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Lease state</h4>
          <Meta source="PropertyUnits · workspace-common.css" used="Lease text at 76% opacity." />
          <div className="ui-lab-badges">
            <span className="unit-lease-summary good"><small className="lease-state-badge good">42 days left</small></span>
            <span className="unit-lease-summary warning"><small className="lease-state-badge warning">Ends today</small></span>
            <span className="unit-lease-summary danger"><small className="lease-state-badge danger">Expired</small></span>
          </div>
        </div>
        <div className="ui-lab-group">
          <h4>Sandbox</h4>
          <Meta source="account.css · ConnectedAccounts" used="Sandbox Test Bank badge." />
          <div className="ui-lab-badges"><em className="sandbox-badge">Sandbox</em></div>
        </div>
      </ThemeSurface>
    </section>
  );
}

export function DropdownsTooltipsSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader title="Dropdowns & tooltips" description="Menus, popovers, and chart tooltips from shared product surfaces." />
      <PlaceholderNote title="Planned" detail="Connected-account menus and chart tooltips will be mounted here with mock data only." />
    </section>
  );
}

export function ModalsDrawersSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        title="Modals & drawers"
        description="Notification drawer and other shared overlays. Mock feed only — no live portfolio."
      />
      <ThemeSurface>
        <div className="ui-lab-group">
          <h4>Notification bell & drawer</h4>
          <Meta source="NotificationBell · NotificationFeed" used="Same components as the portal identity bell and Notifications page." />
          <div className="ui-lab-stage">
            <NotificationBell contain startOpen />
          </div>
        </div>
      </ThemeSurface>
      <PlaceholderNote title="More drawers soon" detail="Transaction detail, property edit, and filter sheets can be added as framed previews without changing production." />
    </section>
  );
}

export function TablesSection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader title="Tables" description="Ledger and statement table patterns from shared product CSS." />
      <PlaceholderNote title="Planned" detail="Mount ledger feed rows and statement metrics with fixtures only." />
    </section>
  );
}
