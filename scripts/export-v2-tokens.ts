import { writeFileSync } from 'fs';
import { buildV2FigmaExport, buildV2FigmaFreeExport, contrastChecks } from '../app/ui-lab/foundations/v2/system';

const dual = buildV2FigmaExport();
const free = buildV2FigmaFreeExport();
writeFileSync('public/ui-lab/design-tokens-v2.json', JSON.stringify(dual, null, 2));
writeFileSync('public/ui-lab/design-tokens-v2-figma-free.json', JSON.stringify(free, null, 2));
const fails = contrastChecks().filter((c) => !c.aaNormal);
console.log('wrote public/ui-lab/design-tokens-v2.json');
console.log('wrote public/ui-lab/design-tokens-v2-figma-free.json');
console.log('contrast AA-normal fails:', fails.length);
for (const fail of fails) {
  console.log(`- ${fail.mode} · ${fail.name} · ${fail.ratio}:1`);
}
