import { writeFileSync } from 'fs';
import { buildFigmaExport } from '../app/ui-lab/foundations/catalog';
import { buildArchiveColorsExport } from '../app/ui-lab/foundations/archive/v1Colors';

writeFileSync('public/ui-lab/design-tokens.json', JSON.stringify(buildFigmaExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens.json');

writeFileSync('public/ui-lab/design-tokens-archive-colors-v1.json', JSON.stringify(buildArchiveColorsExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-archive-colors-v1.json');
