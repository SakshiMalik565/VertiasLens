import { Annotation } from '@langchain/langgraph';
import { 
  CompanyProfile, 
  FinancialData, 
  NewsItem, 
  AnalysisModule, 
  ScoreBreakdown, 
  ConfidenceResult, 
  Verdict, 
  ResearchMetadata 
} from '../types';

/**
 * Definition of the LangGraph state.
 * All specialist nodes read from and write to this state.
 */
export const VeritasState = Annotation.Root({
  // Initial inputs
  companyName: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
  ticker: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
  isTicker: Annotation<boolean>({
    reducer: (x, y) => y ?? x,
    default: () => false,
  }),

  // Raw data fetched by providers
  profileData: Annotation<CompanyProfile | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  newsData: Annotation<NewsItem[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
  financialData: Annotation<FinancialData | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),

  // Domain qualitative evaluations
  financialHealth: Annotation<AnalysisModule | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  marketPosition: Annotation<AnalysisModule | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  competitorAnalysis: Annotation<AnalysisModule | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  growthSignals: Annotation<AnalysisModule | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  riskFactors: Annotation<AnalysisModule | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),

  // Scoring engine outputs
  scoring: Annotation<ScoreBreakdown | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  confidence: Annotation<ConfidenceResult | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  verdict: Annotation<Verdict | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  verdictReason: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
  topPositiveFactors: Annotation<string[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),
  topNegativeFactors: Annotation<string[]>({
    reducer: (x, y) => y ?? x,
    default: () => [],
  }),

  // Execution metadata
  metadata: Annotation<ResearchMetadata | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),
  nodesExecuted: Annotation<string[]>({
    reducer: (x, y) => [...x, ...y],
    default: () => [],
  }),

  // General error handling
  error: Annotation<string | null>({
    reducer: (x, y) => y ?? x,
    default: () => null,
  }),

  // Cached search context for downstream node reuse
  searchContext: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => '',
  }),
});

// Infer types from the state annotation
export type VeritasState = typeof VeritasState.State;
