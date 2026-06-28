 
import { NextRequest, NextResponse } from 'next/server';
import { validateInput } from '../../../validators';
import { veritasGraph } from '../../../langgraph/graph';
import { dataProvider } from '../../../services/dataProvider';
import { ResearchReport } from '../../../types';
import { resetGeminiCallsCount, geminiCallsCount } from '../../../lib/gemini';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const companyName = searchParams.get('companyName');

  // 1. Input Validation
  const validation = validateInput(companyName || '');
  if (!validation.isValid) {
    return NextResponse.json(
      { error: validation.error || 'Invalid search input.' },
      { status: 400 }
    );
  }

  const startTime = performance.now();
  dataProvider.resetSources();
  resetGeminiCallsCount();

  try {
    // 2. Execute the LangGraph workflow
    const graphInputs = {
      companyName: validation.normalizedInput,
      ticker: validation.isTicker ? validation.normalizedInput.toUpperCase() : '',
      isTicker: validation.isTicker,
      nodesExecuted: [],
    };

    console.log(`[VeritasAPI] Launching LangGraph for query: "${validation.normalizedInput}"`);
    const finalState = await veritasGraph.invoke(graphInputs);

    // If an error was written to the graph state, throw it
    if (finalState.error) {
      throw new Error(finalState.error);
    }

    const endTime = performance.now();
    const durationMs = Math.round(endTime - startTime);

    // 3. Assemble and compile the final report object from state
    if (!finalState.profileData) {
      throw new Error('Analysis completed but failed to generate company profile.');
    }

    const report: ResearchReport = {
      companyProfile: finalState.profileData,
      news: finalState.newsData || [],
      financials: finalState.financialData || {
        revenueYoYGrowth: 0,
        netProfitMargin: 0,
        debtToEquity: 0,
        freeCashFlowYoY: 0,
      },
      financialHealth: finalState.financialHealth || {
        score: 50,
        explanation: 'Financial health data unavailable.',
        evidence: [],
        keyTakeaways: [],
      },
      marketPosition: finalState.marketPosition || {
        score: 50,
        explanation: 'Market position evaluation failed.',
        evidence: [],
        keyTakeaways: [],
      },
      competitorAnalysis: finalState.competitorAnalysis || {
        score: 50,
        explanation: 'Competitor evaluation failed.',
        evidence: [],
        keyTakeaways: [],
      },
      growthSignals: finalState.growthSignals || {
        score: 50,
        explanation: 'Growth signals evaluation failed.',
        evidence: [],
        keyTakeaways: [],
      },
      riskFactors: finalState.riskFactors || {
        score: 50,
        explanation: 'Risk factors evaluation failed.',
        evidence: [],
        keyTakeaways: [],
      },
      scoring: finalState.scoring || {
        marketPosition: 0,
        financialHealth: 0,
        growthSignals: 0,
        riskMitigation: 0,
        newsSentiment: 0,
        total: 0,
        rawScores: {
          marketPosition: 0,
          financialHealth: 0,
          growthSignals: 0,
          riskMitigation: 0,
          newsSentiment: 0,
        },
      },
      confidence: finalState.confidence || {
        level: 'Medium',
        percentage: 50,
        checks: [],
      },
      verdict: finalState.verdict || 'WATCHLIST',
      verdictReason: finalState.verdictReason || 'Thesis summary unavailable.',
      topPositiveFactors: finalState.topPositiveFactors || [],
      topNegativeFactors: finalState.topNegativeFactors || [],
      timestamp: new Date().toISOString(),
      metadata: {
        executionTimeMs: durationMs,
        nodesExecuted: finalState.nodesExecuted || [],
        sourcesUsed: dataProvider.getSourcesUsed(),
        evidenceCount: finalState.metadata?.evidenceCount || 0,
        lastUpdated: new Date().toISOString(),
        providerStatuses: dataProvider.providerStatuses,
        isSimulationMode: dataProvider.isSimulationMode,
        fallbackReason: dataProvider.fallbackReason || 'N/A',
        geminiCallsPerformed: geminiCallsCount,
      },
    };

    console.log('\n============================================================');
    console.log('[Run Metadata Summary]');
    console.log(`Execution Time: ${(durationMs / 1000).toFixed(2)}s`);
    console.log(`Providers Used: ${dataProvider.getSourcesUsed().join(', ')}`);
    console.log(`Fallback Reason: ${dataProvider.fallbackReason || 'N/A'}`);
    console.log(`Gemini Calls Performed: ${geminiCallsCount}`);
    console.log('============================================================\n');

    return NextResponse.json({ report });
  } catch (err: unknown) {
    console.error('[VeritasAPI] Graph execution crashed:', (err instanceof Error ? err.message : String(err)));
    return NextResponse.json(
      { error: `Equity analysis failed: ${(err instanceof Error ? err.message : String(err))}` },
      { status: 500 }
    );
  }
}
