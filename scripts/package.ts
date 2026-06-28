/**
 * VeritasLens — Submission Package Script
 * ----------------------------------------
 * Creates a clean ZIP file for assignment submission.
 * Excludes: node_modules/, .next/, .env.local, *.tsbuildinfo
 *
 * Usage:
 *   npx tsx scripts/package.ts
 */

import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.resolve(ROOT, '..', 'VeritasLens-submission.zip');

const EXCLUDED = [
  'node_modules',
  '.next',
  '.env.local',
  '*.tsbuildinfo',
  'scripts',
];

console.log('📦 Packaging VeritasLens for submission...');
console.log(`   Root:   ${ROOT}`);
console.log(`   Output: ${OUTPUT}`);
console.log(`   Excluding: ${EXCLUDED.join(', ')}`);

if (fs.existsSync(OUTPUT)) {
  fs.unlinkSync(OUTPUT);
  console.log('   Removed existing ZIP.');
}

// Use PowerShell Compress-Archive (Windows)
const excludePattern = EXCLUDED.map(e => `'${e}'`).join(',');
const cmd = `powershell -Command "
  $src = '${ROOT.replace(/\\/g, '\\\\')}';
  $dst = '${OUTPUT.replace(/\\/g, '\\\\')}';
  $exclude = @(${excludePattern});
  $items = Get-ChildItem -Path $src | Where-Object { $exclude -notcontains $_.Name };
  Compress-Archive -Path ($items | Select-Object -ExpandProperty FullName) -DestinationPath $dst -Force;
  Write-Host ('ZIP created: ' + (Get-Item $dst).Length + ' bytes');
"`;

try {
  const result = execSync(cmd, { encoding: 'utf-8' });
  console.log('✅', result.trim());
  console.log('\nReady to submit:', OUTPUT);
} catch (err) {
  console.error('❌ Packaging failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
}
