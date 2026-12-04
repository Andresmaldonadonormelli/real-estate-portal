'use client';

import { PlaceholderNote, SectionHeader } from '../../shared';

export default function IconographySection() {
  return (
    <section className="ui-lab-section">
      <SectionHeader
        system="current"
        title="Iconography"
        description="Placeholder for the shared Lucide icon set, sizes, and stroke rules used across the portal."
      />
      <PlaceholderNote
        title="Coming next"
        detail="Catalog current icon sizes and usages from product surfaces without inventing a new icon system. Production icons stay unchanged."
      />
    </section>
  );
}
