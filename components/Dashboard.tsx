'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  Terminal, 
  Cpu, 
  AlertCircle,
  Activity
} from 'lucide-react';
import SearchBar from './SearchBar';
import ProgressTimeline from './ProgressTimeline';
import MetricCards from './MetricCards';
import AnalysisTabs from './AnalysisTabs';
import RiskMatrix, { RiskItem } from './RiskMatrix';
import EvidenceTimeline from './EvidenceTimeline';
import ExplainabilitySidebar from './ExplainabilitySidebar';
import AIDebate from './AIDebate';
import { ResearchReport } from '../types';

// Import high-fidelity simulation profiles to enable instant UI prototyping
import { getSimulatedReport } from '../utils/simulationData';

export default function Dashboard() {
  const [, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [failedStep, setFailedStep] = useState<string | null>(null);
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const executeResearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    setIsLoading(true);
    setError(null);
    setReport(null);
    setFailedStep(null);
    setCompletedSteps([]);
    setCurrentStep('InputNode');

    // Define steps for visual progress
    const steps = [
      'InputNode',
      'CompanyProfileNode',
      'NewsNode',
      'FinancialDataNode',
      'MarketPositionNode',
      'CompetitorAnalysisNode',
      'GrowthNode',
      'RiskNode',
      'DecisionNode',
      'ReportNode'
    ];

    // Kick off animation loop in the background (ticks every 400ms, total 4 seconds)
    const runProgressAnimation = async () => {
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(steps[i]);
        await new Promise(resolve => setTimeout(resolve, 400));
        setCompletedSteps(prev => [...prev, steps[i]]);
      }
    };

    const animationPromise = runProgressAnimation();

    try {
      // 1. Attempt to call our actual backend API
      const response = await fetch(`/api/research?companyName=${encodeURIComponent(searchQuery)}`);
      
      if (!response.ok) {
        throw new Error('API server returned error. Running simulation fallback...');
      }

      const data = await response.json();
      
      // Wait for visual progress timeline to complete before rendering report
      await animationPromise;

      setReport(data.report);
      setCurrentStep(null);
      setIsLoading(false);

    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      console.warn('Backend API connection failed, initiating client-side simulation:', errMsg);
      
      const simulatedData = getSimulatedReport(searchQuery);
      
      // Wait for visual progress timeline to complete
      await animationPromise;

      if (simulatedData.verdict === 'PASS' && searchQuery.toUpperCase() === 'FAIL') {
        setFailedStep('DecisionNode');
        setError('Research failed at Scoring Node: Insufficient fundamental data available to issue a verdict.');
        setIsLoading(false);
      } else {
        setReport(simulatedData);
        setCurrentStep(null);
        setIsLoading(false);
      }
    }
  };

  // Convert report risks into structured components
  const getRiskItems = (): RiskItem[] => {
    if (!report) return [];
    
    // Attempt to map details from riskFactors evidence points
    return report.riskFactors.evidence.map(e => {
      // Parse coordinates or assign defaults based on conclusion keywords
      let likelihood: 'High' | 'Medium' | 'Low' = 'Medium';
      let impact: 'High' | 'Medium' | 'Low' = 'Medium';

      if (e.conclusion.toLowerCase().includes('high') || e.conclusion.toLowerCase().includes('antitrust') || e.conclusion.toLowerCase().includes('lawsuit')) {
        likelihood = 'High';
        impact = 'High';
      } else if (e.conclusion.toLowerCase().includes('debt') || e.conclusion.toLowerCase().includes('leverage')) {
        likelihood = 'Low';
        impact = 'High';
      } else if (e.conclusion.toLowerCase().includes('competit') || e.conclusion.toLowerCase().includes('peer')) {
        likelihood = 'High';
        impact = 'Medium';
      } else if (e.conclusion.toLowerCase().includes('operational') || e.conclusion.toLowerCase().includes('chain')) {
        likelihood = 'Medium';
        impact = 'Medium';
      }

      return {
        category: 'Macro/Regulatory',
        title: e.conclusion,
        likelihood,
        impact,
        description: e.reasoning
      };
    });
  };

  return (
    <div className="flex-grow flex flex-col space-y-6 max-w-7xl w-full mx-auto px-4 py-6 terminal-grid scanline relative">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800/80 pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></div>
            <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">VeritasLens Equity Terminal</span>
          </div>
          <h1 className="text-2xl font-bold font-sans text-slate-100 mt-1 flex items-center gap-2">
            <Cpu className="h-6 w-6 text-blue-500" />
            VeritasLens <span className="text-xs font-mono font-normal text-slate-500">v1.2.0</span>
          </h1>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            AI-Driven Deep Diligence & Multi-Agent Conviction Analysis
          </p>
        </div>

        {/* System Status Indicators */}
        <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded border border-slate-800">
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
            <span>MODEL: GEMINI-2.5</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded border border-slate-800">
            <Terminal className="h-3.5 w-3.5 text-blue-500" />
            <span>LANGGRAPH: ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="w-full">
        <SearchBar onSearch={executeResearch} isLoading={isLoading} />
      </div>

      {/* Loader timeline visible during active search */}
      {isLoading && (
        <div className="transition-all duration-300">
          <ProgressTimeline 
            activeNode={currentStep} 
            completedNodes={completedSteps} 
            failedNode={failedStep} 
          />
        </div>
      )}

      {/* Error Warnings */}
      {error && (
        <div className="bg-red-950/20 border border-red-900/40 p-4 rounded-xl text-red-300 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-red-400">Execution Error</p>
            <p className="text-xs mt-1 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Primary Dashboard Area */}
      {report ? (
        <div className="space-y-6 transition-all duration-500">
          {report.metadata?.isSimulationMode && (
            <div className="w-full bg-amber-500/5 border border-amber-500/20 p-3 rounded-lg text-amber-400 text-xs font-mono flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_#f59e0b]"></span>
                <span>
                  <strong>[⚠ SIMULATION MODE ACTIVE]</strong> Analysis generated using sandbox data. 
                  {report.metadata?.fallbackReason && (
                    <span className="ml-1.5 text-slate-400">
                      Reason: <span className="text-amber-300 font-semibold">{report.metadata.fallbackReason}</span>
                    </span>
                  )}
                </span>
              </div>
              <span className="text-[9px] bg-amber-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Sandbox</span>
            </div>
          )}
          {/* Row 1: Summary Metrics Card Grid */}
          <MetricCards
            verdict={report.verdict}
            score={report.scoring.total}
            confidence={report.confidence}
            metadata={report.metadata}
            companyName={report.companyProfile.name}
            ticker={report.companyProfile.ticker}
          />

          {/* Adversarial AI Debate Panel */}
          <AIDebate
            bullCase={report.topPositiveFactors || []}
            bearCase={report.topNegativeFactors || []}
            verdict={report.verdict}
            reason={report.verdictReason}
          />

          {/* Row 2: Double Column Detailed Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Hand: Analysis Tabs & Risk Matrix */}
            <div className="lg:col-span-8 flex flex-col space-y-6">
              <AnalysisTabs
                marketPosition={report.marketPosition}
                competitorAnalysis={report.competitorAnalysis}
                financialHealth={report.financialHealth}
                growthSignals={report.growthSignals}
                riskFactors={report.riskFactors}
              />

              <RiskMatrix risks={getRiskItems()} />
            </div>

            {/* Right Hand: Explainability Panel & Sources Timeline */}
            <div className="lg:col-span-4 flex flex-col space-y-6">
              <ExplainabilitySidebar
                scoring={report.scoring}
                topPositiveFactors={report.topPositiveFactors || report.growthSignals.keyTakeaways}
                topNegativeFactors={report.topNegativeFactors || report.riskFactors.keyTakeaways}
                verdictReason={report.verdictReason}
              />

              <EvidenceTimeline news={report.news} financials={report.financials} />
            </div>
          </div>
        </div>
      ) : (
        !isLoading && (
          <div className="flex-grow flex flex-col items-center justify-center border border-dashed border-slate-800/80 rounded-2xl py-20 px-4 text-center bg-slate-900/10 min-h-[300px]">
            <Building2 className="h-12 w-12 text-slate-600 mb-3 opacity-60" />
            <h2 className="text-base font-bold text-slate-300">Equity Diligence Console</h2>
            <p className="text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
              Enter a company ticker symbol or corporate name above to trigger the LangGraph analysis pipeline.
            </p>
            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => executeResearch('AAPL')}
                className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] font-mono text-slate-300 rounded transition-all"
              >
                Analyze Apple (AAPL)
              </button>
              <button
                onClick={() => executeResearch('TSLA')}
                className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10.5px] font-mono text-slate-300 rounded transition-all"
              >
                Analyze Tesla (TSLA)
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
