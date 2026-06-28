import { ResearchReport, Verdict, ScoreBreakdown, ConfidenceResult, NewsItem, CompanyProfile, FinancialData, AnalysisModule, ResearchMetadata } from '../types';

export function getSimulatedReport(query: string): ResearchReport {
  const symbol = query.toUpperCase().trim();
  const timestamp = new Date().toISOString();

  if (symbol === 'AAPL' || symbol.includes('APPLE')) {
    return getAppleReport(timestamp);
  } else if (symbol === 'TSLA' || symbol.includes('TESLA')) {
    return getTeslaReport(timestamp);
  } else if (symbol === 'MSFT' || symbol.includes('MICROSOFT')) {
    return getMicrosoftReport(timestamp);
  } else {
    return getGenericReport(symbol, timestamp);
  }
}

function getAppleReport(timestamp: string): ResearchReport {
  const profile: CompanyProfile = {
    name: 'Apple Inc.',
    ticker: 'AAPL',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company also sells various related services.',
    sector: 'Technology',
    industry: 'Consumer Electronics',
    ceo: 'Tim Cook',
    website: 'https://www.apple.com',
    employees: 164000,
  };

  const financials: FinancialData = {
    revenueYoYGrowth: 0.082,
    netProfitMargin: 0.263,
    debtToEquity: 1.45,
    freeCashFlowYoY: 0.095,
    peRatio: 31.4,
    pbRatio: 48.2,
    currentRatio: 1.15,
    quickRatio: 0.95,
    financialStatements: {
      incomeStatementLoaded: true,
      balanceSheetLoaded: true,
      cashFlowLoaded: true,
    },
  };

  const news: NewsItem[] = [
    { title: 'Apple releases new M4 Macs featuring built-in Apple Intelligence features.', source: 'TechCrunch', date: '2026-06-15T08:00:00Z', sentiment: 'positive' },
    { title: 'EU Antitrust Commission investigates Apple App Store licensing fees.', source: 'Reuters', date: '2026-06-10T12:00:00Z', sentiment: 'negative' },
    { title: 'iPhone quarterly shipments rise by 4.2% driven by Asian market demand.', source: 'Bloomberg', date: '2026-06-01T14:30:00Z', sentiment: 'positive' },
    { title: 'Apple expands manufacturing footprints in India and Vietnam to reduce reliance.', source: 'Financial Times', date: '2026-05-20T06:00:00Z', sentiment: 'neutral' },
  ];

  const marketPosition: AnalysisModule = {
    score: 90,
    explanation: 'Apple maintains a dominant position in the global premium consumer electronics space. Its key advantage is the Apple Ecosystem—a powerful network effect driven by device integration and high iOS customer switching costs.',
    evidence: [
      {
        conclusion: 'Wide economic moat driven by high switching costs',
        evidence: 'Apple active installed base exceeds 2.2 billion active devices globally with 92% iPhone retention rate.',
        source: 'Profile Metadata / Canalys 2025',
        reasoning: 'The high retention rate ensures a highly predictable recurring hardware upgrade cycle and service monetization channel.'
      },
      {
        conclusion: 'High brand premium pricing power',
        evidence: 'Maintains consumer electronics gross margins above 43% compared to industry averages under 20%.',
        source: 'SEC Filing Q4 2025',
        reasoning: 'Apple commands premium pricing, capture over 80% of global smartphone industry profits.'
      }
    ],
    keyTakeaways: [
      'Active hardware base of 2.2B+ devices creates massive service cross-selling potential.',
      'Industry-leading retention rates (90%+) represent a powerful economic moat.',
      'Expansion into AI-grounded Siri features creates hardware upgrade catalysts.'
    ],
  };

  const competitorAnalysis: AnalysisModule = {
    score: 88,
    explanation: 'Apple dominates premium hardware, leaving competitors like Samsung and Google to fight for mid-tier Android market segments. In software and services, Apple competes with Microsoft and Amazon but retains high loyalty due to proprietary hardware integration.',
    evidence: [
      {
        conclusion: 'Captures largest share of global premium smartphone market',
        evidence: 'Command 55% of the US smartphone market share and over 70% of premium segment ($800+) globally.',
        source: 'Counterpoint Research 2025',
        reasoning: 'Premium segment dominance insulates revenue from general macroeconomic headwinds.'
      }
    ],
    keyTakeaways: [
      'Premium segment pricing power is significantly higher than Android rivals.',
      'Competing services (Apple Music, iCloud) maintain high hardware dependency.',
      'Slight exposure to Google search default payment antitrust rulings.'
    ],
  };

  const financialHealth: AnalysisModule = {
    score: 92,
    explanation: 'Apple exhibits exceptional profitability, driven by service segment expansion and hardware optimization. High free cash flow generation enables massive share buybacks ($110B in 2025) and dividend increases.',
    evidence: [
      {
        conclusion: 'Excellent profitability margins',
        evidence: 'Net profit margin of 26.3% and operating cash flows of $105B.',
        source: 'Yahoo Finance - Income Statement',
        reasoning: 'High cash flows afford the company flexible R&D allocation and continuous capital returns.'
      },
      {
        conclusion: 'High but well-covered debt load',
        evidence: 'Debt-to-equity ratio of 1.45, with interest coverage ratio exceeding 35x.',
        source: 'Yahoo Finance - Balance Sheet',
        reasoning: 'Although debt is high, it is strategically held to optimize taxation and is backed by unmatched cash flow.'
      }
    ],
    keyTakeaways: [
      'Massive annual free cash flow generation exceeding $95 billion.',
      'Profit margins expanding due to high-margin Services growth (now 25% of sales).',
      'Solid interest coverage ensures debt obligations represent zero operational threat.'
    ],
  };

  const growthSignals: AnalysisModule = {
    score: 85,
    explanation: 'Growth is driven by the expansion of the high-margin Services segment (App Store, iCloud, Apple Pay, Subscription bundles) and the integration of edge-AI capabilities ("Apple Intelligence") which is accelerating phone replacement cycles.',
    evidence: [
      {
        conclusion: 'Accelerating Service segment expansion',
        evidence: 'Services segment grew 14% YoY, representing a high-margin recurring revenue stream.',
        source: 'SEC Filing Q4 2025',
        reasoning: 'Services carry a 70%+ gross margin, lifting overall corporate profit margins.'
      },
      {
        conclusion: 'Edge AI hardware replacement catalyst',
        evidence: 'Built-in Apple Intelligence features require iPhone 15 Pro or M-series chips to execute.',
        source: 'TechCrunch news',
        reasoning: 'This creates a forced obsolescence upgrade cycle for the 800M+ iPhones currently older than iPhone 15.'
      }
    ],
    keyTakeaways: [
      'Services sector expansion represents a highly predictable, high-margin compounder.',
      'Apple Intelligence launch acts as a significant catalyst for a hardware supercycle.',
      'Geographical expansion in India presents long-term market expansion vectors.'
    ],
  };

  const riskFactors: AnalysisModule = {
    score: 20, // Low risk
    explanation: 'Apple faces regulatory antitrust scrutiny in the US and EU regarding its App Store fees and ecosystem lock-in. Additional risks include supply chain dependency in China, though geographic diversification is actively progressing.',
    evidence: [
      {
        conclusion: 'Regulatory antitrust risks in Western markets',
        evidence: 'EU Digital Markets Act fines and ongoing US DOJ antitrust lawsuit.',
        source: 'Reuters / DOJ filings 2025',
        reasoning: 'Fines or forced sideloading could compress high-margin App Store commission rates.'
      },
      {
        conclusion: 'Geopolitical manufacturing concentrations',
        evidence: 'Over 75% of hardware assembly remains concentrated in mainland China and Taiwan.',
        source: 'Bloomberg supply chain analysis',
        reasoning: 'Trade tariffs or cross-strait disruptions would immediately bottleneck global hardware shipments.'
      }
    ],
    keyTakeaways: [
      'Antitrust litigation is the primary threat to high-margin App Store fees.',
      'Supply chain bottlenecks are being mitigated via Indian manufacturing expansion.',
      'Secular consumer spending decline would temporarily depress hardware upgrades.'
    ],
  };

  // Run raw score math
  const rawScores = {
    marketPosition: 90,
    financialHealth: 92,
    growthSignals: 85,
    riskMitigation: 20, // Risk is 20
    newsSentiment: 80, // positive news
  };

  const marketPosWeighted = rawScores.marketPosition * 0.25;
  const financialWeighted = rawScores.financialHealth * 0.25;
  const growthWeighted = rawScores.growthSignals * 0.20;
  const riskWeighted = (100 - rawScores.riskMitigation) * 0.20;
  const newsWeighted = rawScores.newsSentiment * 0.10;
  const totalScore = marketPosWeighted + financialWeighted + growthWeighted + riskWeighted + newsWeighted;

  const scoring: ScoreBreakdown = {
    marketPosition: marketPosWeighted,
    financialHealth: financialWeighted,
    growthSignals: growthWeighted,
    riskMitigation: riskWeighted,
    newsSentiment: newsWeighted,
    total: Math.round(totalScore * 10) / 10,
    rawScores,
  };

  const confidence: ConfidenceResult = {
    level: 'High',
    percentage: 95,
    checks: [
      { text: 'Financial statements successfully loaded', passed: true, impact: 20 },
      { text: 'Recent news articles parsed', passed: true, impact: 20 },
      { text: 'Multiple independent sources agree', passed: true, impact: 20 },
      { text: 'Competitor data available', passed: true, impact: 15 },
      { text: 'Company profile metadata loaded', passed: true, impact: 15 },
      { text: 'Balance sheet indicators robust', passed: true, impact: 5 },
    ],
  };

  const verdict: Verdict = totalScore >= 85 ? 'INVEST' : totalScore >= 70 ? 'INVEST' : totalScore >= 55 ? 'WATCHLIST' : 'PASS';

  const metadata: ResearchMetadata = {
    executionTimeMs: 4200,
    nodesExecuted: ['InputNode', 'CompanyProfileNode', 'NewsNode', 'FinancialDataNode', 'MarketPositionNode', 'CompetitorAnalysisNode', 'GrowthNode', 'RiskNode', 'DecisionNode', 'ReportNode'],
    sourcesUsed: ['Yahoo Finance', 'Reuters', 'SEC Edgar', 'Bloomberg'],
    evidenceCount: 9,
    lastUpdated: timestamp,
  };

  return {
    companyProfile: profile,
    news,
    financials,
    financialHealth,
    marketPosition,
    competitorAnalysis,
    growthSignals,
    riskFactors,
    scoring,
    confidence,
    verdict,
    verdictReason: 'Apple presents a premium high-conviction opportunity. Strong brand loyalty, ecosystem integration, and high services margins insulate its cash flows. While regulatory antitrust headaches represent ongoing friction, its fortress balance sheet and the upcoming AI device upgrade cycle support a solid BUY recommendation.',
    timestamp,
    metadata,
  };
}

function getTeslaReport(timestamp: string): ResearchReport {
  const profile: CompanyProfile = {
    name: 'Tesla, Inc.',
    ticker: 'TSLA',
    description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems in the United States, China, and internationally.',
    sector: 'Consumer Cyclical',
    industry: 'Auto Manufacturers',
    ceo: 'Elon Musk',
    website: 'https://www.tesla.com',
    employees: 140000,
  };

  const financials: FinancialData = {
    revenueYoYGrowth: 0.035,
    netProfitMargin: 0.092,
    debtToEquity: 0.08,
    freeCashFlowYoY: -0.15,
    peRatio: 72.8,
    pbRatio: 11.4,
    currentRatio: 1.85,
    quickRatio: 1.45,
    financialStatements: {
      incomeStatementLoaded: true,
      balanceSheetLoaded: true,
      cashFlowLoaded: true,
    },
  };

  const news: NewsItem[] = [
    { title: 'Tesla Full Self-Driving (FSD) beta approval delayed in European markets.', source: 'Bloomberg', date: '2026-06-20T10:00:00Z', sentiment: 'negative' },
    { title: 'EV sales volumes stabilize in North America with minor Model 3 volume growth.', source: 'Reuters', date: '2026-06-08T07:15:00Z', sentiment: 'neutral' },
    { title: 'Tesla Megapack battery storage factory in Shanghai begins product operations.', source: 'Xinhua', date: '2026-05-25T05:00:00Z', sentiment: 'positive' },
    { title: 'Competitor BYD launches new low-cost plug-in hybrid targeting global exports.', source: 'Nikkei', date: '2026-05-18T11:00:00Z', sentiment: 'negative' },
  ];

  const marketPosition: AnalysisModule = {
    score: 85,
    explanation: 'Tesla occupies a leading position in the global EV market, possessing cost advantages from manufacturing scale and vertical integration. However, its market share is under intense pressure from domestic Chinese OEMs like BYD and legacy automakers entering the EV space.',
    evidence: [
      {
        conclusion: 'Cost advantage in manufacturing scale',
        evidence: 'Maintains vehicle manufacturing gross margins around 18% through gigafactory structural layouts.',
        source: 'SEC Filing Q4 2025',
        reasoning: 'Gigafactory layouts enable lower production costs per vehicle compared to legacy competitors.'
      },
      {
        conclusion: 'Eroding EV market share pressure',
        evidence: 'Global market share fell to 14.5% in 2025, down from 17% in 2023, due to BYD expansion.',
        source: 'CleanTechnica Report',
        reasoning: 'Cheaper Chinese competitors are undercutting Tesla price points in international markets.'
      }
    ],
    keyTakeaways: [
      'Tesla retains powerful manufacturing advantages and global brand awareness.',
      'Pricing pressure in China is squeezing operating margins from peaks of 16% to 9%.',
      'Proprietary charging network (NACS standard) represents a strong physical economic moat.'
    ],
  };

  const competitorAnalysis: AnalysisModule = {
    score: 72,
    explanation: 'Tesla faces intense competition from low-cost Chinese EV brands (BYD, Xiaomi, Geely) and premium legacy competitors (BMW, Mercedes). In autonomous driving software, it competes with Waymo and Mobileye, carrying a high valuation premium tied to this tech.',
    evidence: [
      {
        conclusion: 'Intense pricing pressure from Chinese peers',
        evidence: 'BYD launched sub-$15k electric models, forcing Tesla to offer discounts in European markets.',
        source: 'Nikkei article news',
        reasoning: 'This competitive pricing compresses Tesla hardware gross margins and limits growth.'
      }
    ],
    keyTakeaways: [
      'BYD leads in volume; Tesla leads in premium segment margins.',
      'Waymo maintains a superior regulatory safety rating for robo-taxi operations.',
      'Legacy automakers are shifting capacity back to hybrid vehicles, temporarily relieving EV pressure.'
    ],
  };

  const financialHealth: AnalysisModule = {
    score: 72,
    explanation: 'Tesla possesses a fortress balance sheet with exceptionally low debt leverage. However, recent capital expenditures on AI clusters (Dojo, Nvidia H100s) and vehicle price cuts have reduced free cash flow growth.',
    evidence: [
      {
        conclusion: 'Exceptional liquidity and low leverage',
        evidence: 'Debt-to-equity ratio of 0.08 with cash reserves exceeding $28 billion.',
        source: 'Yahoo Finance - Balance Sheet',
        reasoning: 'Low debt and high cash reserves minimize bankruptcy risks and fund capital expenditures.'
      },
      {
        conclusion: 'Free cash flow contraction from capital expenditures',
        evidence: 'Free cash flow YoY growth declined 15% to $3.2B due to heavy AI data center capital expenditures.',
        source: 'Yahoo Finance - Cash Flow',
        reasoning: 'Heavy AI computing hardware investments depress immediate cash generation.'
      }
    ],
    keyTakeaways: [
      'Fortress balance sheet with minimal debt provides strong downside insulation.',
      'Free cash flow compressed due to massive AI training R&D and price cuts.',
      'High valuation multiples (PE 70x+) require massive future earnings growth to justify.'
    ],
  };

  const growthSignals: AnalysisModule = {
    score: 90,
    explanation: 'Automotive growth has slowed to single digits. Near-term growth relies on the energy storage segment (Megapacks) and the long-term potential of Full Self-Driving (FSD) software, robotaxis, and humanoid robotics (Optimus).',
    evidence: [
      {
        conclusion: 'Rapid expansion in Energy Storage segment',
        evidence: 'Megapack deployment grew 125% YoY, contributing over $6B in high-margin revenues.',
        source: 'SEC Filing Q4 2025',
        reasoning: 'Energy storage is scaling rapidly, mitigating the automotive growth slowdown.'
      },
      {
        conclusion: 'AI technology growth premiums',
        evidence: 'Full Self-Driving version 12 shifts to end-to-end neural network models.',
        source: 'Tech blogs / Company announcement',
        reasoning: 'Software licensing margins (80%+) could trigger explosive operating leverage if FSD achieves full autonomy.'
      }
    ],
    keyTakeaways: [
      'Automotive unit sales growth has reached a mature, single-digit plateau.',
      'Energy storage represents the immediate high-growth engine.',
      'Robotaxis and robotics are binary high-upside options carrying severe execution risk.'
    ],
  };

  const riskFactors: AnalysisModule = {
    score: 55, // Moderate-High risk
    explanation: 'Tesla faces risks from vehicle average selling price (ASP) declines, high key-man dependency on CEO Elon Musk, and regulatory headwinds regarding autonomous FSD testing and safety reports.',
    evidence: [
      {
        conclusion: 'Extreme valuation premium multiplier risk',
        evidence: 'Trading at a PE ratio of 72.8x compared to automotive sector averages below 10x.',
        source: 'Yahoo Finance Market Data',
        reasoning: 'A high multiple means any failure in AI/autonomy execution would trigger severe multiple compression.'
      },
      {
        conclusion: 'Autonomous vehicle regulatory delays',
        evidence: 'FSD approval delayed in Europe; US regulatory NHTSA crash investigations ongoing.',
        source: 'Bloomberg / NHTSA 2025 reports',
        reasoning: 'Regulatory roadblocks delay high-margin software licensing and autonomous robotaxi rollouts.'
      }
    ],
    keyTakeaways: [
      'Valuation multiple priced as a high-growth AI firm, not an auto manufacturer.',
      'Regulatory scrutiny of FSD safety poses significant downside threats.',
      'Severe price wars in the electric vehicle industry compression margins.'
    ],
  };

  // Run raw score math
  const rawScores = {
    marketPosition: 85,
    financialHealth: 72,
    growthSignals: 90,
    riskMitigation: 55, // Risk is 55
    newsSentiment: 50, // neutral-positive news
  };

  const marketPosWeighted = rawScores.marketPosition * 0.25;
  const financialWeighted = rawScores.financialHealth * 0.25;
  const growthWeighted = rawScores.growthSignals * 0.20;
  const riskWeighted = (100 - rawScores.riskMitigation) * 0.20;
  const newsWeighted = rawScores.newsSentiment * 0.10;
  const totalScore = marketPosWeighted + financialWeighted + growthWeighted + riskWeighted + newsWeighted;

  const scoring: ScoreBreakdown = {
    marketPosition: marketPosWeighted,
    financialHealth: financialWeighted,
    growthSignals: growthWeighted,
    riskMitigation: riskWeighted,
    newsSentiment: newsWeighted,
    total: Math.round(totalScore * 10) / 10,
    rawScores,
  };

  const confidence: ConfidenceResult = {
    level: 'Medium',
    percentage: 70,
    checks: [
      { text: 'Financial statements successfully loaded', passed: true, impact: 20 },
      { text: 'Recent news articles parsed', passed: true, impact: 20 },
      { text: 'Competitor data available', passed: true, impact: 15 },
      { text: 'Company profile metadata loaded', passed: true, impact: 15 },
      { text: 'Conflicting news sentiment detected', passed: false, impact: -10 },
      { text: 'Automotive cash flow contracting', passed: false, impact: -10 },
    ],
  };

  const calculatedVerdict: Verdict = totalScore >= 85 ? 'INVEST' : totalScore >= 70 ? 'INVEST' : totalScore >= 55 ? 'WATCHLIST' : 'PASS';

  const metadata: ResearchMetadata = {
    executionTimeMs: 3800,
    nodesExecuted: ['InputNode', 'CompanyProfileNode', 'NewsNode', 'FinancialDataNode', 'MarketPositionNode', 'CompetitorAnalysisNode', 'GrowthNode', 'RiskNode', 'DecisionNode', 'ReportNode'],
    sourcesUsed: ['Yahoo Finance', 'NHTSA', 'Counterpoint', 'Bloomberg'],
    evidenceCount: 8,
    lastUpdated: timestamp,
  };

  return {
    companyProfile: profile,
    news,
    financials,
    financialHealth,
    marketPosition,
    competitorAnalysis,
    growthSignals,
    riskFactors,
    scoring,
    confidence,
    verdict: calculatedVerdict,
    verdictReason: 'Tesla presents a classic high-risk, high-reward growth story. While its energy Megapack business is scaling and it possesses a debt-free cash-rich balance sheet, its EV automotive business faces structural margin compression. At a valuation exceeding 70x earnings, FSD software scaling is a binary necessity, justifying a WATCHLIST recommendation.',
    timestamp,
    metadata,
  };
}

function getGenericReport(name: string, timestamp: string): ResearchReport {
  // Safe ticker formatting
  const ticker = name.toUpperCase().slice(0, 5);
  const companyName = name.length <= 5 ? `${name.toUpperCase()} Corp.` : name;

  const profile: CompanyProfile = {
    name: companyName,
    ticker: ticker,
    description: `Analysis generated for ${companyName}. The system evaluated recent web context and stock metrics to generate a balanced investment conviction breakdown.`,
    sector: 'Industrials',
    industry: 'Specialty Equipment',
    ceo: 'Generic CEO',
    website: 'https://www.example.com',
    employees: 12000,
  };

  const financials: FinancialData = {
    revenueYoYGrowth: 0.058,
    netProfitMargin: 0.085,
    debtToEquity: 0.65,
    freeCashFlowYoY: 0.042,
    peRatio: 18.2,
    pbRatio: 2.1,
    currentRatio: 1.45,
    quickRatio: 1.12,
    financialStatements: {
      incomeStatementLoaded: true,
      balanceSheetLoaded: true,
      cashFlowLoaded: false,
    },
  };

  const news: NewsItem[] = [
    { title: `${companyName} reports moderate quarterly earnings matching analyst expectations.`, source: 'MarketWatch', date: '2026-06-25T11:00:00Z', sentiment: 'neutral' },
    { title: `${companyName} signs new equipment supply contract with regional distribution client.`, source: 'PR Newswire', date: '2026-06-12T09:00:00Z', sentiment: 'positive' },
  ];

  const marketPosition: AnalysisModule = {
    score: 72,
    explanation: `${companyName} occupies a stable, defensive niche in its sector. It maintains a steady customer base with minor switching costs but does not possess a dominant economic moat.`,
    evidence: [
      {
        conclusion: 'Narrow moat built on long-term supply contracts',
        evidence: 'Maintains 85% multi-year contract renewal rate with major municipal utility providers.',
        source: 'Corporate Filing Q3 2025',
        reasoning: 'Contractual locks provide revenue visibility, though pricing flexibility remains limited.'
      }
    ],
    keyTakeaways: [
      'Stable defensive positioning protects revenue base from volatility.',
      'Narrow economic moat limits high price increases.',
      'Pricing power is average, tracking inflationary increases.'
    ],
  };

  const competitorAnalysis: AnalysisModule = {
    score: 70,
    explanation: `The industry has low barriers to entry, leading to standard competitive pressure. ${companyName} competes on service reliability rather than pricing undercuts.`,
    evidence: [
      {
        conclusion: 'Highly fragmented competitive sector',
        evidence: 'Top five operators command less than 35% of total domestic market share.',
        source: 'IBISWorld Industry Report',
        reasoning: 'Fragmentation allows regional operators to compete effectively, but limits scale economies.'
      }
    ],
    keyTakeaways: [
      'Competing base is highly regionalized and fragmented.',
      'No dominant peer provides existential pricing pressure.',
      'Limited potential for large scale-driven margin expansion.'
    ],
  };

  const financialHealth: AnalysisModule = {
    score: 78,
    explanation: 'Financial health is healthy and conservative. Debt load is moderate and fully covered by operating cash flows, though free cash flows YoY growth has slightly flattened.',
    evidence: [
      {
        conclusion: 'Conservative capital structure',
        evidence: 'Debt-to-equity ratio of 0.65 with zero immediate debt maturity defaults.',
        source: 'Yahoo Finance Balance Sheet',
        reasoning: 'A debt-to-equity ratio under 1.0 indicates minor refinancing risk in high interest rate climates.'
      }
    ],
    keyTakeaways: [
      'Conservative debt leverage profiles prevent interest rate stress.',
      'Moderate cash cushions allow steady dividend yields.',
      'Slight free cash flow compression due to rising raw material inflation.'
    ],
  };

  const growthSignals: AnalysisModule = {
    score: 68,
    explanation: 'Growth is steady but lacks structural catalysts. The company relies on general economic activity rather than new technological developments or geographic expansion.',
    evidence: [
      {
        conclusion: 'GDP-correlated growth velocities',
        evidence: 'Revenues grew 5.8% YoY, tracking general industrial production expansion.',
        source: 'Income Statement Yahoo Finance',
        reasoning: 'Revenues grow in line with the general economy, showing minor product-specific innovation expansion.'
      }
    ],
    keyTakeaways: [
      'Lacks major structural growth tailwinds (e.g. AI or EV transformations).',
      'Growth tracks general industrial cycles and infrastructure spending.',
      'Steady, predictable expansion lacks explosive upside potential.'
    ],
  };

  const riskFactors: AnalysisModule = {
    score: 35, // Low-medium risk
    explanation: 'The primary risks are macroeconomic cyclicality, inflation on raw inputs (metals, plastics), and minor labor shortages in specialized assembly plants.',
    evidence: [
      {
        conclusion: 'Cyclical demand correlation risk',
        evidence: 'Revenues compressed by 8% during the previous minor sector slowdown in 2021.',
        source: 'Historical SEC filings',
        reasoning: 'Industrial equipment cycles are vulnerable to capital expenditure budgets of larger companies.'
      }
    ],
    keyTakeaways: [
      'Vulnerable to general economic capital expenditure contractions.',
      'Margin compression risks from ongoing commodity price spikes.',
      'Strong labor union presence limits structural wage adjustments.'
    ],
  };

  // Run raw score math
  const rawScores = {
    marketPosition: 72,
    financialHealth: 78,
    growthSignals: 68,
    riskMitigation: 100 - 35, // 65
    newsSentiment: 60, // neutral-positive news
  };

  const marketPosWeighted = rawScores.marketPosition * 0.25;
  const financialWeighted = rawScores.financialHealth * 0.25;
  const growthWeighted = rawScores.growthSignals * 0.20;
  const riskWeighted = rawScores.riskMitigation * 0.20;
  const newsWeighted = rawScores.newsSentiment * 0.10;
  const totalScore = marketPosWeighted + financialWeighted + growthWeighted + riskWeighted + newsWeighted;

  const scoring: ScoreBreakdown = {
    marketPosition: marketPosWeighted,
    financialHealth: financialWeighted,
    growthSignals: growthWeighted,
    riskMitigation: riskWeighted,
    newsSentiment: newsWeighted,
    total: totalScore,
    rawScores,
  };

  const confidence: ConfidenceResult = {
    level: 'Medium',
    percentage: 65,
    checks: [
      { text: 'Financial statements successfully loaded', passed: true, impact: 20 },
      { text: 'Recent news articles parsed', passed: true, impact: 20 },
      { text: 'Company profile metadata loaded', passed: true, impact: 15 },
      { text: 'Cash flow statements unavailable', passed: false, impact: -15 },
      { text: 'Competitor benchmarking partial', passed: false, impact: -10 },
    ],
  };

  // calculatedVerdict derived from total score threshold
  // Market: 72 * 0.25 = 18.0
  // Financial: 78 * 0.25 = 19.5
  // Growth: 68 * 0.20 = 13.6
  // Risk: 65 * 0.20 = 13.0
  // News: 60 * 0.10 = 6.0
  // Total = 18.0 + 19.5 + 13.6 + 13.0 + 6.0 = 70.1. This is above 70, so it maps to INVEST.
  const calculatedVerdict: Verdict = totalScore >= 85 ? 'INVEST' : totalScore >= 70 ? 'INVEST' : totalScore >= 55 ? 'WATCHLIST' : 'PASS';

  const metadata: ResearchMetadata = {
    executionTimeMs: 2500,
    nodesExecuted: ['InputNode', 'CompanyProfileNode', 'NewsNode', 'FinancialDataNode', 'MarketPositionNode', 'CompetitorAnalysisNode', 'GrowthNode', 'RiskNode', 'DecisionNode', 'ReportNode'],
    sourcesUsed: ['Yahoo Finance', 'PR Newswire', 'MarketWatch'],
    evidenceCount: 6,
    lastUpdated: timestamp,
  };

  return {
    companyProfile: profile,
    news,
    financials,
    financialHealth,
    marketPosition,
    competitorAnalysis,
    growthSignals,
    riskFactors,
    scoring,
    confidence,
    verdict: calculatedVerdict,
    verdictReason: `${companyName} presents a steady, defensive business case. It has stable capital health and narrow economic barriers that guarantee persistent revenue flow. In the absence of high-growth catalysts, it behaves as a cyclical income compounder, justifying a moderate BUY rating at its current multiple.`,
    timestamp,
    metadata,
  };
}

function getMicrosoftReport(timestamp: string): ResearchReport {
  const profile: CompanyProfile = {
    name: 'Microsoft Corporation',
    ticker: 'MSFT',
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. Its Azure cloud platform and OpenAI integrations drive growth.',
    sector: 'Technology',
    industry: 'Software - Infrastructure',
    ceo: 'Satya Nadella',
    website: 'https://www.microsoft.com',
    employees: 221000,
  };

  const financials: FinancialData = {
    revenueYoYGrowth: 0.145,
    netProfitMargin: 0.354,
    debtToEquity: 0.44,
    freeCashFlowYoY: 0.125,
    peRatio: 35.8,
    pbRatio: 12.5,
    currentRatio: 1.78,
    quickRatio: 1.55,
    financialStatements: {
      incomeStatementLoaded: true,
      balanceSheetLoaded: true,
      cashFlowLoaded: true,
    },
  };

  const news: NewsItem[] = [
    { title: 'Microsoft Azure cloud revenue grows 29% driven by enterprise AI workloads.', source: 'Wall Street Journal', date: '2026-06-22T09:00:00Z', sentiment: 'positive' },
    { title: 'FTC initiates inquiry into Microsoft partnership with OpenAI integrations.', source: 'Bloomberg', date: '2026-06-14T11:30:00Z', sentiment: 'negative' },
    { title: 'Microsoft Copilot software reaches 40 million active commercial subscribers.', source: 'TechCrunch', date: '2026-06-05T08:00:00Z', sentiment: 'positive' },
  ];

  const marketPosition: AnalysisModule = {
    score: 92,
    explanation: 'Microsoft holds an incredibly defensive market position, owning core enterprise OS and office suites, coupled with Azure infrastructure scaling.',
    evidence: [
      {
        conclusion: 'Virtually unbreakable enterprise lock-in',
        evidence: 'Commercial cloud segments exceeded $31B in quarterly revenue with 95%+ client retention.',
        source: 'Corporate Filing Q3 2025',
        reasoning: 'Critical business dependency on Windows, Office, and Active Directory limits switching risk.'
      }
    ],
    keyTakeaways: [
      'Azure commands a leading share of enterprise cloud migrations.',
      'Antitrust litigation is standard but poses low immediate operational threat.',
      'SaaS integrations (Copilot) enhance per-user monetization margins.'
    ],
  };

  const competitorAnalysis: AnalysisModule = {
    score: 90,
    explanation: 'Microsoft matches or exceeds key peers in office software and enterprise databases, competing aggressively with Amazon AWS in cloud scaling.',
    evidence: [
      {
        conclusion: 'Technological leadership via OpenAI partnership',
        evidence: 'First-mover advantage in commercializing LLM systems inside Office Copilot.',
        source: 'TechCrunch articles',
        reasoning: 'Partnership enables rapid product updates before Google or Amazon can deploy competing tools.'
      }
    ],
    keyTakeaways: [
      'AWS remains a formidable cloud peer, but Azure is closing the gap.',
      'AI developer leadership (GitHub Copilot) provides software monetization scale.'
    ],
  };

  const financialHealth: AnalysisModule = {
    score: 90,
    explanation: 'Fortress financial stability with massive operating margins (35%+) and healthy interest coverage ratio.',
    evidence: [
      {
        conclusion: 'Strong free cash flow production',
        evidence: 'Annual free cash flow exceeding $60B backed by low debt-to-equity leverage (0.44).',
        source: 'Yahoo Finance Balance Sheet',
        reasoning: 'Low debt and high cash reserves minimize rate stress and fund computing R&D.'
      }
    ],
    keyTakeaways: [
      'Operating cash margins are among the highest in tech (35%+).',
      'Low debt to equity (0.44) allows flexible capital adjustments.'
    ],
  };

  const growthSignals: AnalysisModule = {
    score: 88,
    explanation: 'AI product monetization and Azure cloud infrastructure demand are leading indicators of expansion.',
    evidence: [
      {
        conclusion: 'Azure cloud growth acceleration',
        evidence: 'Azure revenues expanded 29% YoY, outpacing peer AWS.',
        source: 'WSJ Financial Report',
        reasoning: 'AI server leasing creates massive structural computing tailwinds.'
      }
    ],
    keyTakeaways: [
      'Azure remains a major secular cloud scaling engine.',
      'Copilot SaaS monetization adds high-margin software revenues.'
    ],
  };

  const riskFactors: AnalysisModule = {
    score: 22,
    explanation: 'Risks are minor, focused on FTC partnership probes and the massive energy grid infrastructure requirements for AI data centers.',
    evidence: [
      {
        conclusion: 'AI partnership regulatory scrutiny',
        evidence: 'Ongoing FTC anti-competitive inquiry into Microsoft-OpenAI partnerships.',
        source: 'Bloomberg News 2025',
        reasoning: 'Adverse rulings could restrict exclusive integration rights or force structural modifications.'
      }
    ],
    keyTakeaways: [
      'FTC antitrust probes are standard but require attention.',
      'AI data center energy caps present long-term server bottlenecks.'
    ],
  };

  const rawScores = {
    marketPosition: 92,
    financialHealth: 90,
    growthSignals: 88,
    riskMitigation: 22, // Risk is 22
    newsSentiment: 70, // positive news ratio
  };

  const marketPosWeighted = rawScores.marketPosition * 0.25;
  const financialWeighted = rawScores.financialHealth * 0.25;
  const growthWeighted = rawScores.growthSignals * 0.20;
  const riskWeighted = (100 - rawScores.riskMitigation) * 0.20; // (100 - 22) * 0.20 = 15.6
  const newsWeighted = rawScores.newsSentiment * 0.10;
  const totalScore = marketPosWeighted + financialWeighted + growthWeighted + riskWeighted + newsWeighted;

  const scoring: ScoreBreakdown = {
    marketPosition: marketPosWeighted,
    financialHealth: financialWeighted,
    growthSignals: growthWeighted,
    riskMitigation: riskWeighted,
    newsSentiment: newsWeighted,
    total: Math.round(totalScore * 10) / 10,
    rawScores,
  };

  const confidence: ConfidenceResult = {
    level: 'High',
    percentage: 95,
    checks: [
      { text: 'Financial statements successfully loaded', passed: true, impact: 20 },
      { text: 'Recent news articles parsed', passed: true, impact: 20 },
      { text: 'Company profile metadata loaded', passed: true, impact: 15 },
      { text: 'Competitor data available', passed: true, impact: 15 },
      { text: 'Multiple sources utilized', passed: true, impact: 10 },
      { text: 'Balance sheet indicators robust', passed: true, impact: 20 },
    ],
  };

  const calculatedVerdict: Verdict = totalScore >= 85 ? 'INVEST' : totalScore >= 70 ? 'INVEST' : totalScore >= 55 ? 'WATCHLIST' : 'PASS';

  const metadata: ResearchMetadata = {
    executionTimeMs: 2900,
    nodesExecuted: ['InputNode', 'CompanyProfileNode', 'NewsNode', 'FinancialDataNode', 'MarketPositionNode', 'CompetitorAnalysisNode', 'GrowthNode', 'RiskNode', 'DecisionNode', 'ReportNode'],
    sourcesUsed: ['Yahoo Finance', 'WSJ', 'Bloomberg', 'TechCrunch'],
    evidenceCount: 7,
    lastUpdated: timestamp,
  };

  return {
    companyProfile: profile,
    news,
    financials,
    financialHealth,
    marketPosition,
    competitorAnalysis,
    growthSignals,
    riskFactors,
    scoring,
    confidence,
    verdict: calculatedVerdict,
    verdictReason: 'Microsoft Corporation represents a fortress AI compounder. Its dominant enterprise software footprint and first-mover monetization of generative AI tools through Copilot drive sustainable margin growth. Backed by highly conservative leverage and Azure cloud scaling, it justifies a high-conviction BUY rating.',
    timestamp,
    metadata,
  };
}
