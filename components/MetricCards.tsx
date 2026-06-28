'use client';

import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  Layers, 
  Database, 
  CheckSquare, 
  Calendar,
  Cpu
} from 'lucide-react';
import { Verdict, ConfidenceResult, ResearchMetadata } from '../types';

interface MetricCardsProps {
  verdict: Verdict;
  score: number;
  confidence: ConfidenceResult;
  metadata?: ResearchMetadata;
  companyName: string;
  ticker: string;
}

export default function MetricCards({
  verdict,
  score,
  confidence,
  metadata,
  companyName,
  ticker,
}: MetricCardsProps) {
  
  // Renders SVG Arc properties for the score dial
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getVerdictStyles = (v: Verdict) => {
    switch (v) {
      case 'INVEST':
        return {
          bg: 'bg-emerald-950/20 border-emerald-500/30',
          text: 'text-emerald-400',
          glow: 'glow-green',
          badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
        };
      case 'WATCHLIST':
        return {
          bg: 'bg-amber-950/20 border-amber-500/30',
          text: 'text-amber-400',
          glow: 'glow-amber',
          badge: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
        };
      case 'PASS':
        return {
          bg: 'bg-red-950/20 border-red-500/30',
          text: 'text-red-400',
          glow: 'glow-red',
          badge: 'bg-red-500/20 text-red-400 border border-red-500/30',
        };
      default:
        return {
          bg: 'bg-slate-900/20 border-slate-700/30',
          text: 'text-slate-400',
          glow: 'glow-blue',
          badge: 'bg-slate-500/20 text-slate-400 border border-slate-500/30',
        };
    }
  };

  const vStyles = getVerdictStyles(verdict);

  const getConfidenceColor = (lvl: 'High' | 'Medium' | 'Low') => {
    if (lvl === 'High') return 'text-emerald-400 bg-emerald-500';
    if (lvl === 'Medium') return 'text-amber-400 bg-amber-500';
    return 'text-red-400 bg-red-500';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
      {/* 1. Final Verdict Card */}
      <div className={`p-5 rounded-xl border bg-panel-glass flex flex-col justify-between ${vStyles.bg} ${vStyles.glow} transition-all duration-300 min-h-[160px]`}>
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Investment Decision</span>
            <h2 className="text-xl font-bold font-sans text-slate-100 tracking-wide mt-0.5">{companyName}</h2>
            <span className="text-xs font-mono text-slate-400">{ticker}</span>
          </div>
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider ${vStyles.badge}`}>
            {verdict}
          </span>
        </div>
        <div className="mt-4">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Recommendation</div>
          <div className={`text-3xl font-extrabold tracking-wider font-mono ${vStyles.text} mt-0.5`}>
            {verdict}
          </div>
        </div>
      </div>

      {/* 2. Investment Score Radial Meter */}
      <div className="p-5 rounded-xl border border-slate-800/60 bg-panel-glass flex items-center justify-between min-h-[160px] shadow-lg">
        <div className="flex flex-col justify-between h-full">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Conviction Score</span>
            <span className="text-2xl font-bold font-mono text-slate-100 mt-1 block">
              {score} <span className="text-sm font-sans text-slate-500 font-normal">/ 100</span>
            </span>
          </div>
          <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 font-sans">
            <TrendingUp className="h-3 w-3 text-blue-400" />
            Weighted formula assessment
          </div>
        </div>
        <div className="relative flex items-center justify-center w-24 h-24">
          {/* SVG Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="stroke-slate-800/60"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              className={`transition-all duration-1000 ease-out ${
                score >= 85 ? 'stroke-emerald-500' : score >= 70 ? 'stroke-blue-500' : score >= 55 ? 'stroke-amber-500' : 'stroke-red-500'
              }`}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute font-mono text-lg font-bold text-slate-100">
            {score}%
          </div>
        </div>
      </div>

      {/* 3. Confidence Gauge */}
      <div className="p-5 rounded-xl border border-slate-800/60 bg-panel-glass flex flex-col justify-between min-h-[160px] shadow-lg">
        <div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Analysis Confidence</span>
          <div className="flex justify-between items-baseline mt-1">
            <span className={`text-xl font-bold font-sans ${getConfidenceColor(confidence.level).split(' ')[0]}`}>
              {confidence.level}
            </span>
            <span className="text-sm font-mono text-slate-400 font-bold">{confidence.percentage}%</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex gap-1 h-2 rounded bg-slate-950 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${getConfidenceColor(confidence.level).split(' ')[1]}`} 
              style={{ width: `${confidence.percentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1.5 uppercase">
            <span>Low</span>
            <span>Med</span>
            <span>High</span>
          </div>
        </div>

        <div className="text-[9px] text-slate-400 truncate mt-1">
          Based on {confidence.checks.filter(c => c.passed).length} positive evidence triggers.
        </div>
      </div>

      {/* 4. Research Metadata Card */}
      <div className="p-5 rounded-xl border border-slate-800/60 bg-panel-glass flex flex-col justify-between min-h-[170px] shadow-lg font-mono">
        <div>
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Research Terminal</span>
            {metadata?.isSimulationMode && (
              <span className="text-[8px] bg-amber-500/10 border border-amber-500/30 text-amber-400 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold animate-pulse">
                Simulation Mode
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[10px] mt-2.5">
            <div className="flex items-center gap-1 text-slate-500">
              <Clock className="h-3 w-3 flex-shrink-0" />
              <span>Exec Time</span>
            </div>
            <div className="text-slate-300 text-right font-semibold">
              {metadata ? `${(metadata.executionTimeMs / 1000).toFixed(2)}s` : 'N/A'}
            </div>

            <div className="flex items-center gap-1 text-slate-500">
              <Layers className="h-3 w-3 flex-shrink-0" />
              <span>Agents Run</span>
            </div>
            <div className="text-slate-300 text-right font-semibold">
              {metadata ? `${metadata.nodesExecuted.length} / 10` : 'N/A'}
            </div>

            <div className="flex items-center gap-1 text-slate-500">
              <Database className="h-3 w-3 flex-shrink-0" />
              <span>Sources</span>
            </div>
            <div className="text-slate-300 text-right font-semibold truncate max-w-[80px]" title={metadata?.sourcesUsed.join(', ')}>
              {metadata ? metadata.sourcesUsed.join(', ') : 'N/A'}
            </div>

            <div className="flex items-center gap-1 text-slate-500">
              <CheckSquare className="h-3 w-3 flex-shrink-0" />
              <span>Evidence</span>
            </div>
            <div className="text-slate-300 text-right font-semibold">
              {metadata ? `${metadata.evidenceCount} pts` : 'N/A'}
            </div>

            <div className="flex items-center gap-1 text-slate-500">
              <Cpu className="h-3 w-3 flex-shrink-0" />
              <span>AI Calls</span>
            </div>
            <div className="text-slate-300 text-right font-semibold">
              {metadata && metadata.geminiCallsPerformed !== undefined ? `${metadata.geminiCallsPerformed} reqs` : 'N/A'}
            </div>

            {/* Provider Status Indicators */}
            {metadata?.providerStatuses && (
              <div className="col-span-2 border-t border-slate-800/50 pt-1.5 mt-1.5 space-y-1">
                <div className="text-[8px] text-slate-500 uppercase tracking-widest">Adapter Node Status</div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[8px] font-mono mt-0.5">
                  <span className="flex items-center gap-1 text-slate-400">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      metadata.providerStatuses.alphaVantage === 'Online' 
                        ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' 
                        : metadata.providerStatuses.alphaVantage === 'Offline' 
                        ? 'bg-amber-500' 
                        : 'bg-red-500 animate-pulse'
                    }`}></span>
                    AlphaVantage: {metadata.providerStatuses.alphaVantage === 'Online' ? 'ON' : metadata.providerStatuses.alphaVantage === 'Offline' ? 'OFF' : 'ERR'}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      metadata.providerStatuses.gemini === 'Online' 
                        ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' 
                        : metadata.providerStatuses.gemini === 'High Demand' 
                        ? 'bg-amber-500 animate-pulse' 
                        : 'bg-red-500'
                    }`}></span>
                    Gemini: {metadata.providerStatuses.gemini === 'Online' ? 'ON' : metadata.providerStatuses.gemini === 'High Demand' ? 'DEMAND' : 'ERR'}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]"></span>
                    Mock: ACT
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="text-[8px] text-slate-500 border-t border-slate-800/50 pt-1.5 mt-2 flex items-center justify-between">
          <span className="flex items-center gap-0.5">
            <Calendar className="h-2 w-2" />
            Updated
          </span>
          <span className="text-slate-400">
            {metadata ? metadata.lastUpdated.split('T')[0] : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
}
