import { writeFileSync } from 'fs';
import { buildTypographyExport } from '../app/ui-lab/foundations/catalog';

const payload = buildTypographyExport();
writeFileSync('public/ui-lab/design-tokens-typography.json', JSON.stringify(payload, null, 2));
console.log('wrote public/ui-lab/design-tokens-typography.json');
