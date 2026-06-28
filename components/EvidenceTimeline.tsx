'use client';

import React from 'react';
import { Clock, Globe, DollarSign, ArrowUpRight } from 'lucide-react';
import { NewsItem, FinancialData } from '../types';

interface EvidenceTimelineProps {
  news: NewsItem[];
  financials: FinancialData;
}

interface TimelineItem {
  type: 'news' | 'financial';
  date: string;
  title: string;
  source: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  details?: string;
}

export default function EvidenceTimeline({ news, financials }: EvidenceTimelineProps) {
  // Construct timeline items
  const timelineItems: TimelineItem[] = [];

  // Add news items
  news.forEach((item) => {
    timelineItems.push({
      type: 'news',
      date: item.date,
      title: item.title,
      source: item.source,
      sentiment: item.sentiment,
    });
  });

  // Inject financial metrics as milestone events if available
  if (financials.revenueYoYGrowth !== undefined) {
    timelineItems.push({
      type: 'financial',
      date: new Date().toISOString(), // Use current date for the summary checkpoint
      title: `Revenue YoY Growth Reported: ${(financials.revenueYoYGrowth * 100).toFixed(1)}%`,
      source: 'Income Statement Checkpoint',
      sentiment: financials.revenueYoYGrowth > 0.05 ? 'positive' : financials.revenueYoYGrowth >= 0 ? 'neutral' : 'negative',
      details: `Free Cash Flow YoY Growth: ${(financials.freeCashFlowYoY * 100).toFixed(1)}% | Profit Margin: ${(financials.netProfitMargin * 100).toFixed(1)}%`,
    });
  }

  if (financials.debtToEquity !== undefined) {
    timelineItems.push({
      type: 'financial',
      date: new Date(Date.UTC(
        new Date().getUTCFullYear(),
        new Date().getUTCMonth(),
        new Date().getUTCDate() - 30
      )).toISOString(),
      title: `Balance Sheet Debt-to-Equity Evaluated: ${financials.debtToEquity.toFixed(2)}`,
      source: 'Balance Sheet Checkpoint',
      sentiment: financials.debtToEquity < 1.0 ? 'positive' : financials.debtToEquity <= 2.0 ? 'neutral' : 'negative',
      details: `Current liquidity position represents a standard debt-to-equity leverage configuration.`,
    });
  }

  // Sort timeline items (newest first)
  const sortedItems = [...timelineItems].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getSentimentBadge = (sentiment: 'positive' | 'negative' | 'neutral') => {
    switch (sentiment) {
      case 'positive':
        return 'bg-emerald-950/20 text-emerald-400 border-emerald-900/35';
      case 'negative':
        return 'bg-red-950/20 text-red-400 border-red-900/35';
      default:
        return 'bg-amber-950/20 text-amber-400 border-amber-900/35';
    }
  };

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl bg-panel-glass shadow-lg">
      <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5">
        <Clock className="h-4 w-4" />
        Evidence & News Timeline
      </h3>

      <div className="max-h-[360px] overflow-y-auto pr-1">
        {sortedItems.length > 0 ? (
          <div className="relative border-l border-slate-800 pl-4 ml-2.5 py-1 space-y-4">
            {sortedItems.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Vertical Stepper Pin */}
                <div className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full border-2 bg-slate-950 flex items-center justify-center transition-all ${
                  item.type === 'financial' 
                    ? 'border-blue-500 text-blue-400' 
                    : item.sentiment === 'positive' 
                    ? 'border-emerald-500 text-emerald-400'
                    : item.sentiment === 'negative' 
                    ? 'border-red-500 text-red-400'
                    : 'border-amber-500 text-amber-400'
                }`}>
                  {item.type === 'financial' ? (
                    <DollarSign className="h-2 w-2" />
                  ) : (
                    <Globe className="h-2 w-2" />
                  )}
                </div>

                {/* Timeline Content Card */}
                <div className="bg-slate-950/30 border border-slate-900/80 hover:border-slate-800 rounded-lg p-2.5 transition-all">
                  <div className="flex justify-between items-start gap-1">
                    <span className="text-[8px] font-mono text-slate-500">
                      {new Date(item.date).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <div className="flex gap-1 items-center">
                      <span className="text-[8px] font-mono text-slate-400">
                        {item.source}
                      </span>
                      <span className={`text-[8px] font-mono px-1 rounded border ${getSentimentBadge(item.sentiment)}`}>
                        {item.sentiment}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-xs font-semibold text-slate-200 mt-1 flex items-start gap-1 leading-snug">
                    {item.title}
                    {item.type === 'news' && (
                      <ArrowUpRight className="h-3 w-3 text-slate-500 inline flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </h4>

                  {item.details && (
                    <p className="text-[10px] text-slate-400 leading-relaxed mt-1 font-sans border-t border-slate-900/50 pt-1">
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500 font-mono text-xs">
            No news or financial statements loaded.
          </div>
        )}
      </div>
    </div>
  );
}
