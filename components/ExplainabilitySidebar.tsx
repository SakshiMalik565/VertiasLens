'use client';

import React from 'react';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Info,
  Scale
} from 'lucide-react';
import { ScoreBreakdown } from '../types';

interface ExplainabilitySidebarProps {
  scoring: ScoreBreakdown;
  topPositiveFactors: string[];
  topNegativeFactors: string[];
  verdictReason: string;
}

export default function ExplainabilitySidebar({
  scoring,
  topPositiveFactors,
  topNegativeFactors,
  verdictReason,
}: ExplainabilitySidebarProps) {
  
  const scoreFactors = [
    { label: 'Market Position', weight: '25%', contrib: scoring.marketPosition, max: 25, raw: scoring.rawScores.marketPosition, color: 'bg-blue-500' },
    { label: 'Financial Health', weight: '25%', contrib: scoring.financialHealth, max: 25, raw: scoring.rawScores.financialHealth, color: 'bg-emerald-500' },
    { label: 'Growth Signals', weight: '20%', contrib: scoring.growthSignals, max: 20, raw: scoring.rawScores.growthSignals, color: 'bg-cyan-500' },
    { label: 'Risk Mitigation', weight: '20%', contrib: scoring.riskMitigation, max: 20, raw: scoring.rawScores.riskMitigation, color: 'bg-orange-500' },
    { label: 'News Sentiment', weight: '10%', contrib: scoring.newsSentiment, max: 10, raw: scoring.rawScores.newsSentiment, color: 'bg-amber-500' },
  ];

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl bg-panel-glass shadow-lg flex flex-col justify-between h-full space-y-4">
      {/* 1. Score Contribution Breakdown */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5 border-b border-slate-800/60 pb-2">
          <Scale className="h-4 w-4" />
          Score Contribution Breakdown
        </h3>

        <div className="space-y-3">
          {scoreFactors.map((factor, idx) => {
            const percentage = (factor.contrib / factor.max) * 100;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-300 font-sans">
                    {factor.label}{' '}
                    <span className="text-[9px] font-mono text-slate-500">
                      ({factor.weight})
                    </span>
                  </span>
                  <span className="font-mono font-bold text-slate-100">
                    +{factor.contrib.toFixed(1)}{' '}
                    <span className="text-[9px] text-slate-500 font-normal">
                      / {factor.max} pts
                    </span>
                  </span>
                </div>
                <div className="relative h-2 bg-slate-950 rounded-full overflow-hidden flex items-stretch">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${factor.color}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[8px] font-mono text-slate-500">
                  <span>Raw: {factor.raw}/100</span>
                  <span>Contribution weight: {factor.weight}</span>
                </div>
              </div>
            );
          })}

          {/* Score sum total */}
          <div className="pt-2 border-t border-slate-800/60 flex justify-between items-baseline font-mono">
            <span className="text-xs font-bold text-slate-400">Total Conviction Score</span>
            <span className="text-lg font-bold text-blue-400">
              {scoring.total.toFixed(1)}{' '}
              <span className="text-xs font-normal text-slate-500">/ 100</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Top Thesis Pros & Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3 pt-2 border-t border-slate-800/60">
        {/* Pros */}
        <div className="space-y-2">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1">
            <ThumbsUp className="h-3 w-3" />
            Top Positive Catalysts
          </h4>
          <ul className="space-y-1.5">
            {topPositiveFactors.map((pro, idx) => (
              <li key={idx} className="text-[10.5px] text-slate-300 font-sans leading-relaxed flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1 flex-shrink-0"></span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="space-y-2 lg:pt-2">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-red-400 flex items-center gap-1">
            <ThumbsDown className="h-3 w-3" />
            Key Risk Headwinds
          </h4>
          <ul className="space-y-1.5">
            {topNegativeFactors.map((con, idx) => (
              <li key={idx} className="text-[10.5px] text-slate-300 font-sans leading-relaxed flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1 flex-shrink-0"></span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Verdict Reason Panel */}
      <div className="bg-slate-950/40 border border-slate-900 rounded-lg p-3 space-y-1.5 pt-2 border-t border-slate-800/60">
        <h4 className="text-[10px] font-mono uppercase tracking-wider text-blue-400 flex items-center gap-1">
          <Info className="h-3 w-3" />
          Synthesis Thesis Summary
        </h4>
        <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
          {verdictReason}
        </p>
      </div>
    </div>
  );
}
