import { writeFileSync } from 'fs';
import { buildLayoutFoundationsExport } from '../app/ui-lab/foundations/layoutAudit';
import {
  buildLayoutV2Export,
  buildLayoutV2NumbersExport,
  buildLayoutV2ShadowsExport,
} from '../app/ui-lab/foundations/v2/layoutSystem';

writeFileSync('public/ui-lab/design-tokens-layout.json', JSON.stringify(buildLayoutFoundationsExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout.json');

writeFileSync('public/ui-lab/design-tokens-layout-v2.json', JSON.stringify(buildLayoutV2Export(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout-v2.json');

writeFileSync('public/ui-lab/design-tokens-layout-v2-numbers.json', JSON.stringify(buildLayoutV2NumbersExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout-v2-numbers.json');

writeFileSync('public/ui-lab/design-tokens-layout-v2-shadows.json', JSON.stringify(buildLayoutV2ShadowsExport(), null, 2));
console.log('wrote public/ui-lab/design-tokens-layout-v2-shadows.json');
