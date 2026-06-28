export interface CompanyProfile {
  name: string;
  ticker: string;
  description: string;
  sector: string;
  industry: string;
  ceo: string;
  website: string;
  employees?: number;
}

export interface FinancialData {
  revenueYoYGrowth: number;       // e.g. 0.15 for 15%
  netProfitMargin: number;        // e.g. 0.12 for 12%
  debtToEquity: number;           // debt / equity ratio
  freeCashFlowYoY: number;        // e.g. 0.08 for 8%
  peRatio?: number;
  pbRatio?: number;
  currentRatio?: number;
  quickRatio?: number;
  financialStatements?: {
    incomeStatementLoaded: boolean;
    balanceSheetLoaded: boolean;
    cashFlowLoaded: boolean;
  };
}

export interface NewsItem {
  title: string;
  source: string;
  date: string;                   // ISO date string
  sentiment: 'positive' | 'negative' | 'neutral';
  link?: string;
}

export interface EvidencePoint {
  conclusion: string;             // The qualitative insight (e.g., "Industry Moat is strong")
  evidence: string;               // The hard data or proof (e.g., "Controls 45% of the mobile operating system market share")
  source: string;                 // Origin of the claim (e.g., "MarketPositionNode / Statista 2025")
  reasoning: string;              // Rationale connecting evidence to conclusion
}

export interface AnalysisModule {
  score: number;                  // Score out of 100
  explanation: string;            // Why this score was given
  evidence: EvidencePoint[];      // Supporting evidence points
  keyTakeaways: string[];         // Bullet points summary
}

export interface ScoreBreakdown {
  marketPosition: number;         // Weighted contribution (not raw score)
  financialHealth: number;        // Weighted contribution
  growthSignals: number;          // Weighted contribution
  riskMitigation: number;         // Weighted contribution
  newsSentiment: number;          // Weighted contribution
  total: number;                  // Sum of all contributions (0-100)
  rawScores: {
    marketPosition: number;       // Raw score out of 100
    financialHealth: number;
    growthSignals: number;
    riskMitigation: number;
    newsSentiment: number;
  };
}

export interface ConfidenceResult {
  level: 'High' | 'Medium' | 'Low';
  percentage: number;
  checks: {
    text: string;
    passed: boolean;
    impact: number;               // Score impact (e.g., +20 or -15)
  }[];
}

export type Verdict = 'INVEST' | 'WATCHLIST' | 'PASS';

export interface ResearchMetadata {
  executionTimeMs: number;
  nodesExecuted: string[];
  sourcesUsed: string[];
  evidenceCount: number;
  lastUpdated: string;
  providerStatuses?: {
    alphaVantage: 'Online' | 'Offline' | 'Error';
    gemini: 'Online' | 'Offline' | 'High Demand' | 'Error';
    mock: 'Active';
  };
  isSimulationMode?: boolean;
  fallbackReason?: string;
  geminiCallsPerformed?: number;
}

export interface ResearchReport {
  companyProfile: CompanyProfile;
  news: NewsItem[];
  financials: FinancialData;
  financialHealth: AnalysisModule;
  marketPosition: AnalysisModule;
  competitorAnalysis: AnalysisModule;
  growthSignals: AnalysisModule;
  riskFactors: AnalysisModule;
  scoring: ScoreBreakdown;
  confidence: ConfidenceResult;
  verdict: Verdict;
  verdictReason: string;
  topPositiveFactors?: string[];
  topNegativeFactors?: string[];
  timestamp: string;
  metadata?: ResearchMetadata;
}

export type NodeStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface GraphProgress {
  nodeName: string;
  status: NodeStatus;
  timestamp: string;
  message?: string;
}
