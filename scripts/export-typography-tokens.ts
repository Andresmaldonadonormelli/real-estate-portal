import { writeFileSync } from 'fs';
import { buildTypographyExport } from '../app/ui-lab/foundations/catalog';
import { buildArchiveTypographyExport } from '../app/ui-lab/foundations/archive/v1Typography';

writeFileSync('public/ui-lab/design-tokens-typography.json', JSON.stringify(buildTypographyExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-typography.json');

writeFileSync(
  'public/ui-lab/design-tokens-archive-typography-v1.json',
  JSON.stringify(buildArchiveTypographyExport(), null, 2)
);
console.log('wrote public/ui-lab/design-tokens-archive-typography-v1.json');
