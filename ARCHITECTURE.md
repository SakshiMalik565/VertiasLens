# VeritasLens — Architecture

This document describes the technical architecture of VeritasLens in depth.

---

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Browser                          │
│          Next.js App Router (React 19)              │
│  SearchBar → Dashboard → MetricCards → RiskMatrix   │
└───────────────────────┬─────────────────────────────┘
                        │  GET /api/research?companyName=AAPL
                        ▼
┌─────────────────────────────────────────────────────┐
│             Next.js API Route                       │
│          app/api/research/route.ts                  │
│  • Input validation                                 │
│  • Reset provider state & Gemini call counter       │
│  • Invoke LangGraph                                 │
│  • Assemble ResearchReport from final state         │
└───────────────────────┬─────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────┐
│              LangGraph Execution Engine             │
│            langgraph/graph.ts (DAG)                 │
│                                                     │
│  Input → CompanyProfile → [Financial ║ News ║       │
│  Competitor] → [MarketPosition ║ Growth] →          │
│  Risk → Decision → Report                           │
└──────────┬────────────────────────────┬─────────────┘
           │                            │
           ▼                            ▼
┌──────────────────┐        ┌───────────────────────┐
│  Data Provider   │        │   Gemini 2.5 Flash     │
│  Coordinator     │        │   (qualitative layer)  │
│  services/       │        │   lib/gemini.ts        │
│  dataProvider.ts │        │   • JSON extraction    │
│                  │        │   • Grounded search    │
│  Circuit Breaker │        │   • Retry + timeout    │
│  + Fallback log  │        └───────────────────────┘
└──────┬───────────┘
       │  Adapter Pattern
  ┌────┴─────────────────────────────┐
  │                                  │
  ▼                                  ▼
Alpha Vantage REST             Mock Provider
(primary financials)           (always available)
```

---

## LangGraph DAG Flow

```mermaid
graph TD
    A([__start__]) --> B[InputNode]
    B --> C[CompanyProfileNode]
    C --> D[FinancialDataNode]
    C --> E[NewsNode]
    C --> F[CompetitorAnalysisNode]
    D --> G[MarketPositionNode]
    E --> G
    F --> G
    E --> H[GrowthNode]
    F --> H
    G --> I[RiskNode]
    H --> I
    I --> J[DecisionNode]
    J --> K[ReportNode]
    K --> L([__end__])
```

### Node Responsibilities

| Node | Input | Output |
|------|-------|--------|
| `InputNode` | Raw query string | Normalised ticker / company name |
| `CompanyProfileNode` | Ticker | `CompanyProfile`, `searchContext` |
| `FinancialDataNode` | Ticker + context | `FinancialData`, `financialHealth` score |
| `NewsNode` | Company name + context | `NewsItem[]`, `newsSentiment` score |
| `CompetitorAnalysisNode` | Company name + context | `competitorAnalysis` score |
| `MarketPositionNode` | All three above | `marketPosition` score |
| `GrowthNode` | News + Competitor | `growthSignals` score |
| `RiskNode` | Market + Growth | `riskFactors` score |
| `DecisionNode` | All scores | `scoring`, `confidence`, `verdict`, AI Debate |
| `ReportNode` | Full state | Final `ResearchReport` assembly |

---

## Adapter Pattern

All three providers implement the same interfaces defined in `interfaces/index.ts`:

```typescript
interface ICompanyProfileProvider {
  getProfile(companyName: string, ticker?: string): Promise<CompanyProfile>;
}
interface IFinancialDataProvider {
  getFinancials(ticker: string): Promise<FinancialData>;
}
interface INewsDataProvider {
  getNews(companyName: string, ticker?: string): Promise<NewsItem[]>;
}
```

This means the `DataProviderService` coordinator can iterate providers with identical method calls regardless of which adapter is active. Swapping a provider requires only registering it in the constructor arrays — zero changes to any consumer.

---

## Provider Chain & Circuit Breaker

```
getProfile()
  │
  ├─ AlphaVantage → SUCCESS → return ✅
  │                 FAIL    → mark status = Error
  │
  ├─ Gemini ──────→ isLive() == false → SKIP (circuit open) ⏭
  │                 FAIL             → mark status = Error
  │
  └─ Mock ─────────→ SUCCESS → return ✅  (Simulation Mode active)
```

**Circuit breaker rule**: Once a provider returns a non-retriable error (401, 403, quota exceeded), its `providerStatus` is set to `Error`. All subsequent data-gathering steps (financials, news) skip it immediately via the `isLive()` check. This eliminates redundant failed HTTP calls and reduces latency significantly.

---

## Gemini Caching Strategy

```
CompanyProfileNode
  └─ performGroundedSearch("AAPL comprehensive data...")
       └─ Result saved to searchContextCache["COMPREHENSIVE_AAPL"]

FinancialDataNode
  └─ searchContextCache.get("COMPREHENSIVE_AAPL")  ← Cache HIT, no web search
       └─ generateJSON(financialPrompt + context)

NewsNode
  └─ searchContextCache.get("COMPREHENSIVE_AAPL")  ← Cache HIT, no web search
       └─ generateJSON(newsPrompt + context)
```

**Result**: Exactly **1 grounded web search** per stock, regardless of how many downstream nodes need context. All other Gemini calls are JSON-extraction-only (no web access), which is faster and cheaper.

---

## Scoring Formula

```
Conviction Score = Σ (dimension_raw_score × weight)

Where:
  Market Position  = raw_score × 0.25   → max 25 pts
  Financial Health = raw_score × 0.25   → max 25 pts
  Growth Signals   = raw_score × 0.20   → max 20 pts
  Risk Mitigation  = (100 − raw_risk) × 0.20  → max 20 pts
  News Sentiment   = raw_score × 0.10   → max 10 pts

Verdict:
  ≥ 70  →  INVEST
  ≥ 55  →  WATCHLIST
  < 55  →  PASS
```

Risk is inverted — a raw risk score of 80 (high risk) contributes only `(100 − 80) × 0.20 = 4 pts`, while a score of 20 (low risk) contributes `(100 − 20) × 0.20 = 16 pts`.

---

## Data Flow

```
1. Browser sends GET /api/research?companyName=Apple

2. Route validates input, resets state, invokes LangGraph

3. InputNode normalises → { companyName: "Apple", ticker: "" }

4. CompanyProfileNode:
   a. DataProviderService tries AlphaVantage (3s timeout)
   b. On failure, tries GeminiGroundingProvider
      → fires ONE grounded web search
      → caches result in searchContextCache
      → extracts profile via generateJSON
   c. On failure, tries MockDataProvider
   d. Writes profile + searchContext to LangGraph state

5. Parallel fan-out:
   FinancialDataNode  → reads searchContextCache["COMPREHENSIVE_AAPL"]
   NewsNode           → reads searchContextCache["COMPREHENSIVE_AAPL"]
   CompetitorNode     → reads searchContextCache["COMPREHENSIVE_AAPL"]
   All three call generateJSON (no extra web search)

6. MarketPositionNode, GrowthNode synthesise upstream scores

7. RiskNode evaluates macro and company-specific risks

8. DecisionNode:
   a. Calculates weighted conviction score
   b. Runs AI Debate (Bull vs Bear vs Judge)
   c. Determines verdict and confidence level

9. ReportNode assembles the final ResearchReport object

10. API Route packages metadata (execution time, gemini calls, fallback reason)
    and returns JSON to the browser

11. Dashboard renders conviction meter, risk matrix, evidence timeline,
    AI debate cards, and research terminal
```
