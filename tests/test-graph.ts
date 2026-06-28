 
/**
 * VeritasLens — Integration Test Harness
 * ----------------------------------------
 * Runs the full LangGraph pipeline end-to-end for several companies and
 * prints a structured report to the console.
 *
 * Usage:
 *   npx tsx tests/test-graph.ts
 *
 * API keys are loaded automatically from .env.local by config/index.ts.
 * If keys are absent the pipeline falls back to the Mock Provider and
 * prints the full scoring breakdown in Simulation Mode.
 */

import { veritasGraph } from '../langgraph/graph';
import { dataProvider } from '../services/dataProvider';
import { resetGeminiCallsCount, geminiCallsCount } from '../lib/gemini';

async function runTestCase(query: string) {
  console.log('\n' + '='.repeat(60));
  console.log(`TEST RUN: "${query}"`);
  console.log('='.repeat(60));

  const startTime = performance.now();
  dataProvider.resetSources();
  resetGeminiCallsCount();

  try {
    const isTicker = /^[A-Z]{1,5}$/i.test(query);
    const inputs = {
      companyName: query,
      ticker: isTicker ? query.toUpperCase() : '',
      isTicker,
      nodesExecuted: [],
    };

    const finalState = await veritasGraph.invoke(inputs);
    const duration = ((performance.now() - startTime) / 1000).toFixed(2);

    if (finalState.error) {
      console.log(`\n[❌ FAILED] Graph terminated with error: ${finalState.error}`);
      return;
    }

    console.log(`\n[✅ SUCCESS] ${duration}s  |  Gemini calls: ${geminiCallsCount}`);
    console.log(`Company:  ${finalState.profileData?.name} (${finalState.profileData?.ticker})`);
    console.log(`Sector:   ${finalState.profileData?.sector} / ${finalState.profileData?.industry}`);
    console.log(`Sources:  ${dataProvider.getSourcesUsed().join(', ')}`);
    if (dataProvider.isSimulationMode) {
      console.log(`⚠  Simulation Mode — ${dataProvider.fallbackReason || 'live providers offline'}`);
    }

    console.log('\n--- SCORING BREAKDOWN ---');
    if (finalState.scoring) {
      const s = finalState.scoring;
      console.log(`  Market Position  +${s.marketPosition.toFixed(1)} / 25 pts  (raw ${s.rawScores.marketPosition})`);
      console.log(`  Financial Health +${s.financialHealth.toFixed(1)} / 25 pts  (raw ${s.rawScores.financialHealth})`);
      console.log(`  Growth Signals   +${s.growthSignals.toFixed(1)} / 20 pts  (raw ${s.rawScores.growthSignals})`);
      console.log(`  Risk Mitigation  +${s.riskMitigation.toFixed(1)} / 20 pts  (raw 100 − ${s.rawScores.riskMitigation})`);
      console.log(`  News Sentiment   +${s.newsSentiment.toFixed(1)} / 10 pts  (raw ${s.rawScores.newsSentiment})`);
      console.log(`  ─────────────────────────────────`);
      console.log(`  Total Score       ${s.total} / 100`);
    }

    console.log('\n--- CONFIDENCE ---');
    if (finalState.confidence) {
      const c = finalState.confidence;
      console.log(`  ${c.level} confidence (${c.percentage}%)`);
      c.checks.forEach(ck =>
        console.log(`  [${ck.passed ? '✅' : '❌'}] ${ck.text} (${ck.impact > 0 ? '+' : ''}${ck.impact}%)`)
      );
    }

    console.log('\n--- VERDICT ---');
    console.log(`  Decision: ${finalState.verdict}`);
    console.log(`  Reason:   ${finalState.verdictReason}`);

  } catch (err: unknown) {
    console.error(`\n[❌ CRITICAL] ${(err instanceof Error ? err.message : String(err))}`);
  }
}

async function main() {
  await runTestCase('AAPL');       // Apple — expected: INVEST
  await runTestCase('MSFT');       // Microsoft — expected: INVEST
  await runTestCase('TSLA');       // Tesla — expected: WATCHLIST
  await runTestCase('ZZZINVALID'); // Invalid ticker — expected: graceful fallback
}

main().catch(console.error);
