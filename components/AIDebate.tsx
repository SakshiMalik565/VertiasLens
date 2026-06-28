'use client';

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Gavel, 
  Scale
} from 'lucide-react';
import { Verdict } from '../types';

interface AIDebateProps {
  bullCase: string[];
  bearCase: string[];
  verdict: Verdict;
  reason: string;
}

export default function AIDebate({
  bullCase,
  bearCase,
  verdict,
  reason,
}: AIDebateProps) {
  
  const getVerdictStyles = (v: Verdict) => {
    switch (v) {
      case 'INVEST':
        return {
          text: 'text-emerald-400',
          border: 'border-emerald-500/40',
          bg: 'bg-emerald-950/20',
          glow: 'glow-green',
          badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
        };
      case 'WATCHLIST':
        return {
          text: 'text-amber-400',
          border: 'border-amber-500/40',
          bg: 'bg-amber-950/20',
          glow: 'glow-amber',
          badge: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
        };
      case 'PASS':
        return {
          text: 'text-red-400',
          border: 'border-red-500/40',
          bg: 'bg-red-950/20',
          glow: 'glow-red',
          badge: 'bg-red-500/20 text-red-400 border border-red-500/30',
        };
      default:
        return {
          text: 'text-slate-400',
          border: 'border-slate-700/40',
          bg: 'bg-slate-900/20',
          glow: 'glow-blue',
          badge: 'bg-slate-500/20 text-slate-400 border border-slate-500/30',
        };
    }
  };

  const vStyles = getVerdictStyles(verdict);

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 rounded-xl bg-panel-glass shadow-lg overflow-hidden flex flex-col">
      {/* Panel Header */}
      <div className="border-b border-slate-800/80 px-4 py-3 bg-slate-950/30 flex justify-between items-center">
        <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
          <Scale className="h-4 w-4" />
          Adversarial AI Debate & Synthesis
        </h3>
        <span className="text-[9px] font-mono text-slate-500 uppercase">
          Agent consensus model
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-slate-800/60">
        {/* 1. Bull Case (Optimistic Growth Agent) */}
        <div className="p-5 border-r border-slate-800/60 bg-gradient-to-br from-emerald-950/5 to-transparent space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <TrendingUp className="h-4.5 w-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider leading-none text-slate-400">Argument A</h4>
              <h3 className="text-sm font-bold font-sans mt-0.5 text-slate-100">Bull Case (Growth & Moat Specialist)</h3>
            </div>
          </div>
          
          <ul className="space-y-2.5 pl-1">
            {bullCase.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-300 font-sans leading-relaxed flex items-start gap-2 group">
                <span className="flex-shrink-0 w-5 h-5 rounded bg-emerald-950/40 border border-emerald-900/40 font-mono text-[10px] text-emerald-400 flex items-center justify-center font-bold mt-0.5 group-hover:bg-emerald-500 group-hover:text-slate-900 transition-all">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Bear Case (Conservative Risk Agent) */}
        <div className="p-5 bg-gradient-to-br from-red-950/5 to-transparent space-y-4">
          <div className="flex items-center gap-2 text-red-400">
            <div className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20">
              <TrendingDown className="h-4.5 w-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider leading-none text-slate-400">Argument B</h4>
              <h3 className="text-sm font-bold font-sans mt-0.5 text-slate-100">Bear Case (Downside & Macro Specialist)</h3>
            </div>
          </div>

          <ul className="space-y-2.5 pl-1">
            {bearCase.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-300 font-sans leading-relaxed flex items-start gap-2 group">
                <span className="flex-shrink-0 w-5 h-5 rounded bg-red-950/40 border border-red-900/40 font-mono text-[10px] text-red-400 flex items-center justify-center font-bold mt-0.5 group-hover:bg-red-500 group-hover:text-slate-900 transition-all">
                  -
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. The Judge's Verdict Card */}
      <div className="p-5 bg-slate-950/30 flex flex-col md:flex-row items-start md:items-center gap-5 justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border flex items-center justify-center ${vStyles.bg} ${vStyles.border} ${vStyles.glow}`}>
            <Gavel className={`h-6 w-6 ${vStyles.text}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none">Investment Decision</span>
              <span className={`text-[8px] font-mono font-bold px-1.5 rounded uppercase tracking-wider leading-none ${vStyles.badge}`}>
                {verdict}
              </span>
            </div>
            <h4 className="text-sm font-bold font-sans text-slate-200 mt-1">
              Arbitrated Verdict: <span className={vStyles.text}>{verdict}</span>
            </h4>
          </div>
        </div>

        <div className="flex-grow max-w-xl md:border-l md:border-slate-800 md:pl-5">
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block mb-0.5">Synthesis Reasoning:</span>
            {reason}
          </p>
        </div>
      </div>
    </div>
  );
}
