'use client';

import React from 'react';
import { CheckCircle, PlayCircle, Circle, AlertCircle } from 'lucide-react';
import { NodeStatus } from '../types';

interface Step {
  id: string;
  label: string;
}

const GRAPH_STEPS: Step[] = [
  { id: 'InputNode', label: 'Initialize' },
  { id: 'CompanyProfileNode', label: 'Company Profile' },
  { id: 'NewsNode', label: 'News & Sentiment' },
  { id: 'FinancialDataNode', label: 'Financial Statements' },
  { id: 'MarketPositionNode', label: 'Market Moat' },
  { id: 'CompetitorAnalysisNode', label: 'Peer Benchmark' },
  { id: 'GrowthNode', label: 'Growth Vectors' },
  { id: 'RiskNode', label: 'Downside Risks' },
  { id: 'DecisionNode', label: 'Scoring Engine' },
  { id: 'ReportNode', label: 'Final Synthesis' },
];

interface ProgressTimelineProps {
  activeNode: string | null;
  completedNodes: string[];
  failedNode: string | null;
}

export default function ProgressTimeline({
  activeNode,
  completedNodes,
  failedNode,
}: ProgressTimelineProps) {
  const getStepStatus = (stepId: string): NodeStatus => {
    if (failedNode === stepId) return 'failed';
    if (activeNode === stepId) return 'running';
    if (completedNodes.includes(stepId)) return 'completed';
    return 'idle';
  };

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl bg-panel-glass shadow-lg">
      <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
        LangGraph Execution Flow
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {GRAPH_STEPS.map((step, idx) => {
          const status = getStepStatus(step.id);
          
          return (
            <div
              key={step.id}
              className={`p-2.5 rounded-lg border flex items-center gap-2.5 transition-all duration-300 ${
                status === 'completed'
                  ? 'bg-emerald-950/10 border-emerald-900/30 text-emerald-300'
                  : status === 'running'
                  ? 'bg-blue-950/15 border-blue-500/50 text-blue-200 animate-node-pulse font-medium shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                  : status === 'failed'
                  ? 'bg-red-950/10 border-red-900/50 text-red-300'
                  : 'bg-slate-950/20 border-slate-900/60 text-slate-500'
              }`}
            >
              <div className="flex-shrink-0">
                {status === 'completed' ? (
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />
                ) : status === 'running' ? (
                  <PlayCircle className="h-4.5 w-4.5 text-blue-400 animate-spin" style={{ animationDuration: '3s' }} />
                ) : status === 'failed' ? (
                  <AlertCircle className="h-4.5 w-4.5 text-red-400" />
                ) : (
                  <Circle className="h-4.5 w-4.5 text-slate-700" />
                )}
              </div>
              <div className="min-w-0 flex-grow">
                <p className="text-[10px] font-mono text-slate-500 leading-none">
                  STEP {String(idx + 1).padStart(2, '0')}
                </p>
                <p className="text-xs truncate font-sans mt-0.5 tracking-wide">
                  {step.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
