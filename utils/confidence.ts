import { ConfidenceResult } from '../types';

/**
 * Calculates the analysis confidence rating based on data availability, source count, and checklist completion.
 */
export function calculateConfidence(
  incomeLoaded: boolean,
  balanceLoaded: boolean,
  cashFlowLoaded: boolean,
  hasNews: boolean,
  hasProfile: boolean,
  hasCompetitors: boolean,
  hasMarket: boolean,
  sourcesCount: number
): ConfidenceResult {
  
  const checks = [
    { 
      text: 'Financial statements successfully loaded', 
      passed: incomeLoaded || balanceLoaded, 
      impact: 20 
    },
    { 
      text: 'Recent news articles parsed', 
      passed: hasNews, 
      impact: 20 
    },
    { 
      text: 'Company profile metadata loaded', 
      passed: hasProfile, 
      impact: 20 
    },
    { 
      text: 'Competitor benchmarking completed', 
      passed: hasCompetitors, 
      impact: 15 
    },
    { 
      text: 'Market position evaluation completed', 
      passed: hasMarket, 
      impact: 15 
    },
    { 
      text: 'Multiple independent sources utilized', 
      passed: sourcesCount > 1, 
      impact: 10 
    },
  ];

  const percentage = checks.reduce((sum, check) => sum + (check.passed ? check.impact : 0), 0);
  
  let level: 'High' | 'Medium' | 'Low' = 'Low';
  if (percentage >= 80) {
    level = 'High';
  } else if (percentage >= 55) {
    level = 'Medium';
  }

  return {
    level,
    percentage,
    checks,
  };
}
