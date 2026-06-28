import { ScoreBreakdown, Verdict } from '../types';
import { SCORING_WEIGHTS, VERDICT_THRESHOLDS } from '../constants';

/**
 * Calculates the weighted conviction score out of 100 based on individual analyst raw scores.
 */
export function calculateWeightedScore(
  marketScore: number,
  financialScore: number,
  growthScore: number,
  riskScore: number, // 0 to 100, where 100 is high risk
  newsSentimentScore: number // 0 to 100
): ScoreBreakdown {
  
  // Calculate weighted contributions
  const marketWeighted = marketScore * SCORING_WEIGHTS.marketPosition;
  const financialWeighted = financialScore * SCORING_WEIGHTS.financialHealth;
  const growthWeighted = growthScore * SCORING_WEIGHTS.growthSignals;
  
  // Risk Inverse: lower risk is better, meaning higher mitigation
  const riskMitigationRaw = 100 - riskScore;
  const riskWeighted = riskMitigationRaw * SCORING_WEIGHTS.riskMitigation;
  
  const newsWeighted = newsSentimentScore * SCORING_WEIGHTS.newsSentiment;

  const total = marketWeighted + financialWeighted + growthWeighted + riskWeighted + newsWeighted;

  return {
    marketPosition: Math.round(marketWeighted * 10) / 10,
    financialHealth: Math.round(financialWeighted * 10) / 10,
    growthSignals: Math.round(growthWeighted * 10) / 10,
    riskMitigation: Math.round(riskWeighted * 10) / 10,
    newsSentiment: Math.round(newsWeighted * 10) / 10,
    total: Math.round(total * 10) / 10,
    rawScores: {
      marketPosition: marketScore,
      financialHealth: financialScore,
      growthSignals: growthScore,
      riskMitigation: riskScore,
      newsSentiment: newsSentimentScore,
    },
  };
}

/**
 * Determines the final investment recommendation category based on the total conviction score.
 */
export function mapVerdict(totalScore: number): Verdict {
  if (totalScore >= VERDICT_THRESHOLDS.STRONG_INVEST) {
    return 'INVEST'; // Maps to Strong Invest in display
  }
  if (totalScore >= VERDICT_THRESHOLDS.INVEST) {
    return 'INVEST';
  }
  if (totalScore >= VERDICT_THRESHOLDS.WATCHLIST) {
    return 'WATCHLIST';
  }
  return 'PASS';
}
