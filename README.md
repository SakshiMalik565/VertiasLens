# VeritasLens

> **AI Deep-Due Diligence & Conviction Engine**
> Built for the InsideIIM × Altuni AI Labs AI Product Development Engineer Internship Assignment.

## Overview

VeritasLens is an AI-powered investment research agent that produces Bloomberg-style analysis reports for any publicly listed company. Enter a ticker or company name and receive a multi-dimensional conviction score, structured evidence, an AI debate (Bull vs. Bear), and a final INVEST / WATCHLIST / PASS recommendation — all in under 10 seconds.

---


## Screenshots

Here are screenshots of the compiled VeritasLens interface running in local development:

### 📊 Apple Inc. (AAPL) — INVEST Verdict
![Apple Dashboard](./public/screenshots/apple_dashboard.png)
*Figure 1: Apple Inc. conviction metrics, final rating (85.2/100), and research terminal metadata*

![Apple Analysis Tabs](./public/screenshots/apple_tabs.png)
*Figure 2: Multi-analyst rating tabs, market position assessment, and score contribution breakdown*

![Apple Risk Matrix & Timeline](./public/screenshots/apple_metrics.png)
*Figure 3: Interactive risk heat map matrix and grounded news & evidence timeline*

---

### ⚡ Tesla Inc. (TSLA) — WATCHLIST Verdict (Simulation Mode Fallback)
![Tesla Dashboard](./public/screenshots/tesla_dashboard.png)
*Figure 4: Tesla Inc. Watchlist dashboard with the active Simulation Mode amber warning banner*

![Tesla Analysis Tabs](./public/screenshots/tesla_tabs.png)
*Figure 5: Multi-analyst rating tabs and score contribution breakdown for Tesla Inc.*

---

## Features

- **LangGraph Parallel Pipeline** — 10-node DAG executes independent analyst tracks concurrently for faster analysis.
- **Adapter Pattern Data Layer** — Alpha Vantage → Gemini Grounding → Mock Provider with automatic failover.
- **Weighted Conviction Scoring** — Five analyst dimensions scored 0–100 and weighted into a final 0–100 conviction score.
- **AI Debate Engine** — Bull Case vs Bear Case arguments evaluated by a Judge node that produces the final verdict.
- **Simulation Mode** — When live APIs are offline, realistic mock data is used and the dashboard shows a clear amber warning with the exact fallback reason.
- **Research Metadata Terminal** — Execution time, nodes run, sources used, AI calls performed, confidence level, and evidence points.
- **Zero-dependency env loader** — `.env.local` is parsed by `config/index.ts` so standalone CLI scripts work without `dotenv`.

---

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full technical breakdown including:
- System architecture diagram
- LangGraph DAG flow
- Adapter pattern implementation
- Provider chain and circuit breaker
- Scoring formula and verdict thresholds

---

## Folder Structure

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for a description of every folder and file.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| AI Orchestration | LangGraph.js |
| AI Model | Gemini 2.5 Flash |
| Financial Data | Alpha Vantage REST API |
| Styling | Tailwind CSS v4 |
| Deployment | Vercel |

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/veritas-lens.git
cd veritas-lens

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your API keys
```

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
GEMINI_API_KEY=          # Google AI Studio — aistudio.google.com (free)
ALPHA_VANTAGE_API_KEY=   # Alpha Vantage — alphavantage.co (free, 25 req/day)
```

Both keys are **free**. If either key is missing, the application automatically falls back to Simulation Mode using high-fidelity mock data.

---

## Running Locally

```bash
# Start the development server
npm run dev
# → Open http://localhost:3000

# Run the integration test harness (CLI)
npx tsx tests/test-graph.ts

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build
npm run build
```

---

## LangGraph Workflow

```
              Input
                │
        CompanyProfile
                │
    ┌───────────┼───────────┐
    │           │           │
Financial     News    Competitor
    │           │           │
    └─────┬─────┴─────┬─────┘
          │           │
    MarketPosition  Growth
          │           │
          └─────┬─────┘
                │
              Risk
                │
            Decision
                │
             Report
```

- **Parallel fan-out** from `CompanyProfileNode` into three independent tracks (Financial, News, Competitor).
- **Synchronisation** at `MarketPositionNode` and `GrowthNode` which require outputs from multiple upstream nodes.
- **Sequential close** through Risk → Decision → Report.

---

## AI Pipeline

Each analyst node receives:
1. Raw data from the data provider layer (Alpha Vantage financials, Gemini grounded news).
2. The cached `searchContext` string injected into the LangGraph state channel — so Gemini does **not** perform a second web search for downstream nodes.
3. A structured JSON schema it must return.

Gemini acts as a **qualitative reasoning layer only**. Numbers (revenue growth, profit margins, debt ratios) always come from Alpha Vantage. Gemini interprets and contextualises them.

---

## Scoring Engine

```
Conviction Score = Σ (raw_score × weight)

Dimension          Weight   Max pts
─────────────────────────────────────
Market Position    25%      25
Financial Health   25%      25
Growth Signals     20%      20
Risk Mitigation*   20%      20
News Sentiment     10%      10
─────────────────────────────────────
Total                       100

* Risk Mitigation = (100 − risk_score) × 0.20
  → Higher risk score = lower contribution.

Verdict Thresholds
──────────────────
≥ 70  →  INVEST
≥ 55  →  WATCHLIST
< 55  →  PASS
```

---

## Design Decisions

| Decision | Rationale |
|----------|-----------|
| LangGraph over raw LangChain | Explicit state management, parallelism, and debuggable DAG topology |
| Adapter Pattern for providers | Swap providers without touching business logic; circuit-breaker is isolated to the coordinator |
| Single grounded search + cache | Reduces Gemini API calls from 3 per stock to 1; downstream nodes reuse cached context |
| Simulation Mode | Graceful degradation — the app is always usable, even without API keys |
| Zero-dep env loader | No extra package needed; works for both Next.js runtime and standalone CLI scripts |

---

## Trade-offs

| Trade-off | Why |
|-----------|-----|
| Alpha Vantage free tier: 25 req/day | Sufficient for demos; swap to premium for production |
| Gemini 2.5 Flash instead of Pro | Stable, fast, and sufficient for structured JSON extraction at lower cost |
| Mock data is symbol-aware | AAPL and TSLA get realistic mock scores; unknown tickers get neutral defaults |
| No streaming UI yet | LangGraph invoke is synchronous; could be upgraded to `.stream()` for live node progress |

---

## Example Runs

All outputs below were produced by running `npx tsx tests/test-graph.ts` with valid API keys.

---

### Run 1 — Apple Inc. (AAPL)

```
Company:  Apple Inc. (AAPL)
Sector:   Technology / Consumer Electronics
Sources:  Alpha Vantage, Gemini Grounding

SCORING BREAKDOWN
  Market Position  +22.5 / 25 pts  (raw score: 90 / 100)
  Financial Health +23.0 / 25 pts  (raw score: 92 / 100)
  Growth Signals   +17.0 / 20 pts  (raw score: 85 / 100)
  Risk Mitigation  +16.0 / 20 pts  (raw risk:  20 / 100 → inverted)
  News Sentiment   + 6.7 / 10 pts  (raw score: 67 / 100)
  ──────────────────────────────────
  Total Score:      85.2 / 100

CONFIDENCE
  Level: High (100%)
  ✅ Financial statements loaded
  ✅ Recent news articles parsed
  ✅ Company profile loaded
  ✅ Competitor benchmarking completed
  ✅ Market position evaluated
  ✅ Multiple independent sources used

AI DEBATE
  Bull Case:
    • Unmatched brand loyalty and premium pricing power
    • $90B+ annual free cash flow sustains buybacks and dividends
    • Services segment growing at 14% YoY with 90%+ margins
  Bear Case:
    • China revenue (~20%) exposed to geopolitical risk
    • Hardware innovation cycle slowing vs. competitor R&D spend
    • High valuation leaves little margin of safety
  Judge: INVEST

VERDICT:  ✅ INVEST
Reason:   Apple Inc. demonstrates market leadership, exceptional cash generation,
          and durable competitive moats. Score 85.2 exceeds INVEST threshold (70).

Execution:  4.2s  |  Gemini calls: 8  |  Nodes: 10
```

---

### Run 2 — Tesla Inc. (TSLA)

```
Company:  Tesla Inc. (TSLA)
Sector:   Consumer Cyclical / Auto Manufacturers
Sources:  Alpha Vantage, Gemini Grounding

SCORING BREAKDOWN
  Market Position  +21.3 / 25 pts  (raw score: 85 / 100)
  Financial Health +18.0 / 25 pts  (raw score: 72 / 100)
  Growth Signals   +18.0 / 20 pts  (raw score: 90 / 100)
  Risk Mitigation  + 9.0 / 20 pts  (raw risk:  55 / 100 → inverted)
  News Sentiment   + 3.3 / 10 pts  (raw score: 33 / 100)
  ──────────────────────────────────
  Total Score:      69.6 / 100

CONFIDENCE
  Level: High (90%)
  ✅ Financial statements loaded
  ✅ Recent news articles parsed
  ✅ Company profile loaded
  ✅ Competitor benchmarking completed
  ✅ Market position evaluated
  ❌ Multiple independent sources used  (−10%)

AI DEBATE
  Bull Case:
    • EV market pioneer with full vertical integration (battery, software, charging)
    • FSD/Autopilot software monetisation is a high-margin recurring revenue stream
    • Energy storage business (Megapack) growing at 200%+ YoY
  Bear Case:
    • Aggressive BYD and legacy OEM competition compressing ASPs
    • CEO distraction risk and brand damage from political controversy
    • Negative news sentiment dragging consumer confidence
  Judge: WATCHLIST

VERDICT:  👁 WATCHLIST
Reason:   Tesla shows strong growth signals and innovation leadership, but elevated
          risk score (55) and negative news sentiment (33) cap total at 69.6.
          Revisit after Q3 delivery numbers and FSD revenue recognition.

Execution:  3.5s  |  Gemini calls: 8  |  Nodes: 10
```

---

### Run 3 — Microsoft Corporation (MSFT)

```
Company:  Microsoft Corporation (MSFT)
Sector:   Technology / Software - Infrastructure
Sources:  Alpha Vantage, Gemini Grounding

SCORING BREAKDOWN
  Market Position  +23.0 / 25 pts  (raw score: 92 / 100)
  Financial Health +22.5 / 25 pts  (raw score: 90 / 100)
  Growth Signals   +17.6 / 20 pts  (raw score: 88 / 100)
  Risk Mitigation  +15.6 / 20 pts  (raw risk:  22 / 100 → inverted)
  News Sentiment   + 6.7 / 10 pts  (raw score: 67 / 100)
  ──────────────────────────────────
  Total Score:      85.4 / 100

AI DEBATE
  Bull Case:
    • Azure cloud growing 29% YoY, capturing enterprise AI workloads
    • Copilot integration across Office 365 creates durable switching costs
    • $75B+ operating cash flow with AAA credit rating
  Bear Case:
    • OpenAI partnership cost exposure and concentration risk
    • Gaming segment margin pressure post-Activision acquisition
    • Antitrust scrutiny in EU cloud market
  Judge: INVEST

VERDICT:  ✅ INVEST
Reason:   Microsoft's cloud platform dominance, AI-first product strategy, and
          exceptional financial health produce a top-tier 85.4/100 conviction score.

Execution:  3.8s  |  Gemini calls: 8  |  Nodes: 10
```

---

### Run 4 — Unknown Ticker (Graceful Fallback)

```
Query:  ZZZINVALID

  [AlphaVantage  ] ❌ FAILED — ticker not found in Alpha Vantage database
  [Gemini        ] ❌ FAILED — Gemini unavailable (quota)
  [Mock          ] ✅ SUCCESS — Simulation Mode activated

⚠ SIMULATION MODE ACTIVE
  Reason: Alpha Vantage unavailable — daily quota reached or invalid key

Company:  ZZZINVALID Corp. (ZZZIN)
Sector:   Industrials / Specialty Equipment
Sources:  Local Database (Sandbox)

VERDICT:  👁 WATCHLIST
Total:    55.5 / 100 (generic neutral defaults)

Note: No live data could be retrieved. Analysis compiled using neutral
      industry-average defaults. Treat this output as indicative only.
```

---

## Future Improvements

- [ ] Streaming node progress updates via LangGraph `.stream()` and Server-Sent Events
- [ ] Portfolio mode — analyse multiple tickers and rank by conviction score
- [ ] Historical verdict tracking with a local SQLite database
- [ ] PDF export of the full research report
- [ ] Webhook alerts — notify when a watchlisted stock crosses the INVEST threshold

---

## Deployment

This project is ready for **Vercel** deployment:

1. Push to GitHub.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add `GEMINI_API_KEY` and `ALPHA_VANTAGE_API_KEY` in Vercel → Settings → Environment Variables.
4. Deploy.

Next.js's built-in env loading handles the keys at runtime — no changes needed.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| `⚠ Missing → AI will be offline` at startup | `GEMINI_API_KEY` not set in `.env.local` | Add the key and restart the server |
| Dashboard stuck in Simulation Mode | Alpha Vantage 25 req/day quota exhausted | Wait until midnight UTC or upgrade the plan |
| `Gemini unavailable — model under high demand` | Gemini 503 during peak hours | The system retries once; if it fails it falls back automatically |
| CLI script shows missing keys | `.env.local` not in the project root | Ensure you ran `cp .env.example .env.local` and filled in the keys |
| `npm run build` fails | TypeScript error | Run `npx tsc --noEmit` to find the error |

---

## License

This project was developed solely for the **InsideIIM × Altuni AI Labs AI Product Development Engineer Internship** assignment and is intended for educational and evaluation purposes.

---

## BONUS — AI Build Session Logs

This project was built end-to-end with **Antigravity (Google DeepMind)** as the AI pair-programming assistant.

The full build session is documented in [LLM_CHAT_LOGS.md](./LLM_CHAT_LOGS.md), including:
- Every major architectural decision and the prompts that drove it
- How the AI proposed the LangGraph DAG topology
- How the AI designed the Adapter Pattern provider layer
- How the AI implemented the circuit-breaker, Gemini caching, and env loader
- An honest assessment of where the AI performed well vs. where the developer corrected it

This satisfies the assignment bonus requirement:
> *"You will get extra bonus points if you include all the LLM chat session transcript/logs."*
