'use client';

import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export interface RiskItem {
  category: string;
  title: string;
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  description: string;
}

interface RiskMatrixProps {
  risks: RiskItem[];
}

export default function RiskMatrix({ risks }: RiskMatrixProps) {
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(risks[0] || null);

  // Matrix cells structure
  // Row 0 = High Impact (columns: Low, Medium, High Likelihood)
  // Row 1 = Medium Impact
  // Row 2 = Low Impact
  const gridCells = [
    { impact: 'High', likelihood: 'Low', color: 'bg-amber-950/20 border-amber-800/40 text-amber-400' },
    { impact: 'High', likelihood: 'Medium', color: 'bg-red-950/25 border-red-800/45 text-red-400' },
    { impact: 'High', likelihood: 'High', color: 'bg-red-950/50 border-red-500/50 text-red-300 shadow-[inset_0_0_10px_rgba(239,68,68,0.2)] animate-pulse' },
    
    { impact: 'Medium', likelihood: 'Low', color: 'bg-slate-900/40 border-slate-800/50 text-slate-400' },
    { impact: 'Medium', likelihood: 'Medium', color: 'bg-amber-950/20 border-amber-800/40 text-amber-400' },
    { impact: 'Medium', likelihood: 'High', color: 'bg-red-950/25 border-red-850/45 text-red-400' },
    
    { impact: 'Low', likelihood: 'Low', color: 'bg-emerald-950/10 border-emerald-950/20 text-emerald-500' },
    { impact: 'Low', likelihood: 'Medium', color: 'bg-slate-900/40 border-slate-800/50 text-slate-400' },
    { impact: 'Low', likelihood: 'High', color: 'bg-amber-950/20 border-amber-800/40 text-amber-400' },
  ];

  // Helper to find risks in a cell
  const getRisksInCell = (impact: string, likelihood: string) => {
    return risks.filter(r => r.impact === impact && r.likelihood === likelihood);
  };

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl bg-panel-glass shadow-lg">
      <h3 className="text-xs font-mono uppercase tracking-wider text-red-400 mb-3 flex items-center gap-1.5">
        <AlertTriangle className="h-4 w-4" />
        Interactive Risk Matrix
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* The Heatmap Grid */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Y Axis Label (Impact) and Grid */}
          <div className="flex flex-row items-stretch">
            {/* Y Axis (Rotated Title) */}
            <div className="w-6 flex items-center justify-center">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest -rotate-90 origin-center whitespace-nowrap">
                Impact &rarr;
              </span>
            </div>

            {/* Grid Area */}
            <div className="flex-grow">
              <div className="grid grid-cols-3 gap-2 text-center">
                {/* Labels Header */}
                <div className="text-[9px] font-mono text-slate-500 uppercase">Low Impact</div>
                <div className="text-[9px] font-mono text-slate-500 uppercase">Med Impact</div>
                <div className="text-[9px] font-mono text-slate-500 uppercase">High Impact</div>
              </div>

              <div className="grid grid-cols-3 gap-2 aspect-square mt-1">
                {/* Cells */}
                {/* Note: Row major order from Y High to Low: 
                    Grid shows:
                    [High Imp, Low Like]  [High Imp, Med Like]  [High Imp, High Like]
                    [Med Imp, Low Like]   [Med Imp, Med Like]   [Med Imp, High Like]
                    [Low Imp, Low Like]   [Low Imp, Med Like]   [Low Imp, High Like]
                */}
                {[
                  { imp: 'High', lik: 'Low' }, { imp: 'High', lik: 'Medium' }, { imp: 'High', lik: 'High' },
                  { imp: 'Medium', lik: 'Low' }, { imp: 'Medium', lik: 'Medium' }, { imp: 'Medium', lik: 'High' },
                  { imp: 'Low', lik: 'Low' }, { imp: 'Low', lik: 'Medium' }, { imp: 'Low', lik: 'High' }
                ].map((coord, idx) => {
                  const cellConfig = gridCells.find(c => c.impact === coord.imp && c.likelihood === coord.lik)!;
                  const cellRisks = getRisksInCell(coord.imp, coord.lik);

                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col justify-center items-center rounded border p-2 text-[10px] font-mono transition-all duration-300 ${cellConfig.color}`}
                    >
                      {/* Cell Coordinate Info */}
                      <span className="absolute top-1 left-1.5 text-[8px] text-slate-600/70">
                        {coord.imp[0]}{coord.lik[0]}
                      </span>

                      {/* Risk Markers */}
                      <div className="flex flex-wrap gap-1 justify-center items-center">
                        {cellRisks.length > 0 ? (
                          cellRisks.map((risk, rIdx) => (
                            <button
                              key={rIdx}
                              onClick={() => setSelectedRisk(risk)}
                              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold transition-all shadow-md ${
                                selectedRisk?.title === risk.title
                                  ? 'bg-white text-slate-900 ring-2 ring-blue-500 scale-125'
                                  : 'bg-slate-900 border border-slate-700 hover:scale-110'
                              }`}
                              title={risk.title}
                            >
                              {rIdx + 1}
                            </button>
                          ))
                        ) : (
                          <span className="text-[8px] text-slate-700/40">Clean</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* X Axis Label */}
              <div className="text-center mt-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                Likelihood &rarr;
              </div>
            </div>
          </div>
        </div>

        {/* Selected Risk Detail Panel */}
        <div className="lg:col-span-5 bg-slate-950/40 border border-slate-900 rounded-lg p-3 flex flex-col justify-between min-h-[220px]">
          {selectedRisk ? (
            <div>
              <div className="flex justify-between items-start gap-1">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {selectedRisk.category}
                </span>
                <span className={`text-[8px] font-mono font-bold px-1 rounded ${
                  selectedRisk.impact === 'High' && selectedRisk.likelihood === 'High'
                    ? 'text-red-400 bg-red-950/40 border border-red-900/30'
                    : selectedRisk.impact === 'High' || selectedRisk.likelihood === 'High'
                    ? 'text-amber-400 bg-amber-950/40 border border-amber-900/30'
                    : 'text-slate-400 bg-slate-900 border border-slate-800'
                }`}>
                  Imp: {selectedRisk.impact} | Like: {selectedRisk.likelihood}
                </span>
              </div>
              <h4 className="text-sm font-bold font-sans text-slate-100 mt-2">
                {selectedRisk.title}
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-2">
                {selectedRisk.description}
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 py-10">
              <ShieldCheck className="h-8 w-8 text-emerald-500 mb-2 opacity-60" />
              <span className="text-[10px] font-mono uppercase tracking-wider">No Material Risks Identified</span>
            </div>
          )}

          {selectedRisk && (
            <div className="text-[9px] text-slate-500 border-t border-slate-900 pt-2 mt-4 font-mono">
              Click grid points to view specific risk profiles.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
