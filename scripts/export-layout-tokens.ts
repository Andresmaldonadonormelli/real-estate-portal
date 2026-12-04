import { writeFileSync } from 'fs';
import { buildLayoutFoundationsExport } from '../app/ui-lab/foundations/layoutAudit';

const payload = buildLayoutFoundationsExport();
writeFileSync('public/ui-lab/design-tokens-layout.json', JSON.stringify(payload, null, 2));
console.log('wrote public/ui-lab/design-tokens-layout.json');
