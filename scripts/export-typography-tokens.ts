import { writeFileSync } from 'fs';
import { buildTypographyExport } from '../app/ui-lab/foundations/catalog';
import { buildTypographyV2Export } from '../app/ui-lab/foundations/v2/typography';

const current = buildTypographyExport();
writeFileSync('public/ui-lab/design-tokens-typography.json', JSON.stringify(current, null, 2));
console.log('wrote public/ui-lab/design-tokens-typography.json');

const proposed = buildTypographyV2Export();
writeFileSync('public/ui-lab/design-tokens-typography-v2.json', JSON.stringify(proposed, null, 2));
console.log('wrote public/ui-lab/design-tokens-typography-v2.json');
