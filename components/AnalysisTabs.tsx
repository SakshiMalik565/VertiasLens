'use client';

import React, { useState } from 'react';
import { 
  BarChart2, 
  Users, 
  LineChart, 
  TrendingUp, 
  AlertOctagon,
  FileText,
  BookmarkCheck
} from 'lucide-react';
import { AnalysisModule } from '../types';

interface AnalysisTabsProps {
  marketPosition: AnalysisModule;
  competitorAnalysis: AnalysisModule;
  financialHealth: AnalysisModule;
  growthSignals: AnalysisModule;
  riskFactors: AnalysisModule;
}

type TabKey = 'market' | 'competitors' | 'financials' | 'growth' | 'risk';

export default function AnalysisTabs({
  marketPosition,
  competitorAnalysis,
  financialHealth,
  growthSignals,
  riskFactors,
}: AnalysisTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('market');

  const tabs = [
    { key: 'market', label: 'Market Position', icon: BarChart2, data: marketPosition, color: 'text-blue-400' },
    { key: 'competitors', label: 'Competitors', icon: Users, data: competitorAnalysis, color: 'text-purple-400' },
    { key: 'financials', label: 'Financial Health', icon: LineChart, data: financialHealth, color: 'text-emerald-400' },
    { key: 'growth', label: 'Growth Signals', icon: TrendingUp, data: growthSignals, color: 'text-cyan-400' },
    { key: 'risk', label: 'Risk Factors', icon: AlertOctagon, data: riskFactors, color: 'text-red-400' },
  ];

  const activeData = tabs.find(t => t.key === activeTab)!;

  const getScoreColor = (score: number, key: string) => {
    if (key === 'risk') {
      // Risk is inverse: lower risk score is better
      if (score >= 70) return 'text-red-400 border-red-500/30 bg-red-950/20';
      if (score >= 40) return 'text-amber-400 border-amber-500/30 bg-amber-950/20';
      return 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20';
    }
    if (score >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20';
    if (score >= 70) return 'text-blue-400 border-blue-500/30 bg-blue-950/20';
    if (score >= 55) return 'text-amber-400 border-amber-500/30 bg-amber-950/20';
    return 'text-red-400 border-red-500/30 bg-red-950/20';
  };

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl bg-panel-glass shadow-lg flex flex-col min-h-[460px]">
      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-800 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabKey)}
              className={`flex items-center gap-2 px-5 py-3.5 border-b-2 text-xs font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                isActive
                  ? 'border-blue-500 text-blue-400 bg-slate-950/40'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              <span className={`ml-1 px-1.5 py-0.5 text-[9px] rounded-md border ${getScoreColor(tab.data.score, tab.key)}`}>
                {tab.key === 'risk' ? `Risk: ${tab.data.score}` : `${tab.data.score}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Header Summary */}
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="text-lg font-bold font-sans text-slate-100 flex items-center gap-2">
                <activeData.icon className={`h-5 w-5 ${activeData.color}`} />
                {activeData.label} Assessment
              </h3>
              <p className="text-xs font-mono text-slate-500 mt-0.5">
                Evaluated score: {activeData.data.score} / 100
              </p>
            </div>
            <div className={`px-3 py-1.5 rounded-lg border text-sm font-mono font-bold ${getScoreColor(activeData.data.score, activeData.key)}`}>
              {activeData.key === 'risk' 
                ? (activeData.data.score >= 70 ? 'CRITICAL RISK' : activeData.data.score >= 40 ? 'MODERATE RISK' : 'LOW RISK')
                : (activeData.data.score >= 85 ? 'OUTSTANDING' : activeData.data.score >= 70 ? 'STRONG' : activeData.data.score >= 55 ? 'WATCH' : 'UNDERPERFORM')
              }
            </div>
          </div>

          {/* Qualitative Explanation */}
          <p className="text-xs text-slate-300 leading-relaxed font-sans mt-4 bg-slate-950/20 p-4 border border-slate-900 rounded-lg shadow-inner">
            {activeData.data.explanation}
          </p>

          {/* Key Takeaways Grid */}
          <div className="mt-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
              <BookmarkCheck className="h-3.5 w-3.5 text-blue-400" />
              Key Analyst Takeaways
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeData.data.keyTakeaways.map((item, idx) => (
                <div key={idx} className="bg-slate-950/15 border border-slate-900/60 rounded-lg p-3 relative flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-blue-500 leading-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Source Transparency Evidence Cards */}
          <div className="mt-5 border-t border-slate-900 pt-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1">
              <FileText className="h-3.5 w-3.5 text-blue-400" />
              Citations & Grounded Evidence
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeData.data.evidence.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-950/20 border border-slate-900/80 hover:border-slate-800 rounded-xl p-4 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-baseline gap-1">
                      <span className="text-[11px] font-bold text-blue-400 leading-snug">
                        {item.conclusion}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 uppercase flex-shrink-0 bg-slate-900 px-1 rounded border border-slate-800/80">
                        {item.source}
                      </span>
                    </div>
                    <p className="text-[10px] text-emerald-400/90 italic font-mono leading-relaxed mt-2 bg-emerald-950/5 border border-emerald-900/20 p-2 rounded">
                      &quot;{item.evidence}&quot;
                    </p>
                  </div>
                  <div className="text-[10px] text-slate-400 leading-relaxed mt-3 border-t border-slate-900 pt-2">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block">Analyst Reasoning:</span>
                    {item.reasoning}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Small footer guidelines */}
        <div className="text-[9px] text-slate-500 font-mono mt-5 border-t border-slate-900 pt-2 text-right">
          Interactive report generated using modular LangGraph nodes.
        </div>
      </div>
    </div>
  );
}
