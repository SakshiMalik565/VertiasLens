export const SCORING_WEIGHTS = {
  marketPosition: 0.25,
  financialHealth: 0.25,
  growthSignals: 0.20,
  riskMitigation: 0.20, // (100 - risk_score) * 0.20
  newsSentiment: 0.10,
};

export const VERDICT_THRESHOLDS = {
  STRONG_INVEST: 85,
  INVEST: 70,
  WATCHLIST: 55,
};

export const GEMINI_CONFIG = {
  DEFAULT_MODEL: 'gemini-2.0-flash',
  TEMPERATURE: 0.1,
  MAX_OUTPUT_TOKENS: 4000,
};

export const APP_METADATA = {
  NAME: 'VeritasLens',
  SUBTITLE: 'AI Deep-Due Diligence & Conviction Engine',
};
