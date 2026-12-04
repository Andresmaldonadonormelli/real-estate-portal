import { writeFileSync } from 'fs';
import { buildV2FigmaExport, contrastChecks } from '../app/ui-lab/foundations/v2/system';

const payload = buildV2FigmaExport();
writeFileSync('public/ui-lab/design-tokens-v2.json', JSON.stringify(payload, null, 2));
const fails = contrastChecks().filter((c) => !c.aaNormal);
console.log('wrote public/ui-lab/design-tokens-v2.json');
console.log('contrast AA-normal fails:', fails.length);
for (const fail of fails) {
  console.log(`- ${fail.mode} · ${fail.name} · ${fail.ratio}:1`);
}
