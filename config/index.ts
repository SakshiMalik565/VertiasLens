 
import * as path from 'path';
import * as fs from 'fs';

// ---------------------------------------------------------------------------
// Unified environment loader
// ---------------------------------------------------------------------------
// Next.js automatically loads .env.local before module initialisation.
// When running standalone CLI scripts (e.g. npx tsx tests/test-graph.ts),
// Node has no such loader, so we parse the files ourselves.
// We only inject a key when it is NOT already defined, preserving Next.js
// precedence and avoiding double-loading in the web server.
// ---------------------------------------------------------------------------
if (typeof window === 'undefined') {
  const envFiles = ['.env.local', '.env'];

  for (const file of envFiles) {
    const filePath = path.resolve(/*turbopackIgnore: true*/ process.cwd(), file);
    if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
      try {
        const content = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf-8');
        content.split(/\r?\n/).forEach((line) => {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) return;

          const eqIdx = trimmed.indexOf('=');
          if (eqIdx === -1) return;

          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');

          if (key && val && !process.env[key]) {
            process.env[key] = val;
          }
        });
      } catch (err: unknown) {
        console.warn(`[VeritasConfig] Could not parse env file "${file}": ${(err instanceof Error ? err.message : String(err))}`);
      }
    }
  }
}

export const config = {
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  alphaVantageApiKey: process.env.ALPHA_VANTAGE_API_KEY || '',
  isDev: process.env.NODE_ENV !== 'production',
};

// ---------------------------------------------------------------------------
// Startup provider availability report (server-side only, logged once)
// ---------------------------------------------------------------------------
if (typeof window === 'undefined') {
  console.log('\n============================================================');
  console.log('VeritasLens — Environment Status');
  console.log(`  Gemini:        ${config.geminiApiKey ? '✅ Configured' : '⚠️  Missing → AI will be offline'}`);
  console.log(`  Alpha Vantage: ${config.alphaVantageApiKey ? '✅ Configured' : '⚠️  Missing → Stock APIs will be offline'}`);
  console.log('  Mock Provider: Always Available (Simulation fallback)');
  console.log('============================================================\n');
}
