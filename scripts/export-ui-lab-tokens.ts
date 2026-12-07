/**
 * Regenerate all UI Lab Current + Archive JSON exports.
 * Keeps foundations/v2/* modules as reference data (not advertised in UI).
 *
 * Usage: npx tsx scripts/export-ui-lab-tokens.ts
 */
import { spawnSync } from 'child_process';

const scripts = [
  'scripts/export-color-tokens.ts',
  'scripts/export-typography-tokens.ts',
  'scripts/export-layout-tokens.ts',
];

for (const script of scripts) {
  const result = spawnSync('npx', ['--yes', 'tsx', script], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
