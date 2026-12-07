import { writeFileSync } from 'fs';
import {
  buildLayoutFoundationsExport,
  buildLayoutNumbersExport,
  buildLayoutShadowsExport,
} from '../app/ui-lab/foundations/layoutAudit';
import { buildArchiveLayoutExport } from '../app/ui-lab/foundations/archive/v1Layout';

writeFileSync('public/ui-lab/design-tokens-layout.json', JSON.stringify(buildLayoutFoundationsExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout.json');

writeFileSync('public/ui-lab/design-tokens-layout-numbers.json', JSON.stringify(buildLayoutNumbersExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout-numbers.json');

writeFileSync('public/ui-lab/design-tokens-layout-shadows.json', JSON.stringify(buildLayoutShadowsExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout-shadows.json');

writeFileSync('public/ui-lab/design-tokens-archive-layout-v1.json', JSON.stringify(buildArchiveLayoutExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-archive-layout-v1.json');
