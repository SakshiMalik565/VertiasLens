# VeritasLens — Project Structure

Every folder and file in the repository, with its purpose and responsibility.

```
veritas-lens/
│
├── app/                          # Next.js App Router root
│   ├── api/
│   │   └── research/
│   │       └── route.ts          # GET /api/research — validates input, runs LangGraph, returns ResearchReport
│   ├── globals.css               # Global CSS reset and Tailwind base imports
│   ├── layout.tsx                # Root HTML shell with metadata and font loading
│   └── page.tsx                  # Home page — renders the SearchBar and triggers the Dashboard
│
├── adapters/                     # Data provider adapters (Adapter Pattern)
│   ├── AlphaVantageProvider.ts   # Alpha Vantage REST API — OVERVIEW and BALANCE_SHEET endpoints
│   ├── GeminiGroundingProvider.ts # Gemini grounded web search — profile, financials, and news extraction
│   └── MockDataProvider.ts       # High-fidelity simulation data for AAPL, MSFT, TSLA; generic defaults for unknowns
│
├── components/                   # React UI components (client-side)
│   ├── Dashboard.tsx             # Main report layout — assembles all widgets, simulation mode banner
│   ├── SearchBar.tsx             # Company search input with ticker detection and loading state
│   ├── MetricCards.tsx           # Conviction meter, AI Debate cards, Research Terminal metadata grid
│   ├── AnalysisTabs.tsx          # Tabbed view of all five analyst dimension reports
│   ├── AIDebate.tsx              # Bull Case vs Bear Case vs Judge verdict presentation
│   ├── EvidenceTimeline.tsx      # Chronological evidence points with source attribution
│   ├── ExplainabilitySidebar.tsx # Confidence checks breakdown and scoring weights legend
│   ├── ProgressTimeline.tsx      # Live node execution progress indicator during analysis
│   └── RiskMatrix.tsx            # 2×2 risk impact/probability heat map
│
├── config/
│   └── index.ts                  # Unified env loader (parses .env.local for CLI), exports config object,
│                                 # prints Environment Status at startup
│
├── constants/
│   └── index.ts                  # SCORING_WEIGHTS, VERDICT_THRESHOLDS, GEMINI_CONFIG, APP_METADATA
│
├── interfaces/
│   └── index.ts                  # ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider
│                                 # — the contracts all adapters must implement
│
├── langgraph/
│   ├── graph.ts                  # Compiles the StateGraph DAG with all nodes and edges
│   ├── state.ts                  # VeritasState annotation — all channels the nodes read/write
│   └── nodes/
│       └── index.ts              # All 10 LangGraph node functions (InputNode → ReportNode)
│
├── lib/
│   └── gemini.ts                 # Gemini SDK wrapper — geminiClient, generateJSON, performGroundedSearch,
│                                 # searchContextCache, geminiCallsCount, retry/timeout logic
│
├── services/
│   └── dataProvider.ts           # DataProviderService coordinator — iterates adapters, circuit breaker,
│                                 # structured logging, fallback reason tracking
│
├── types/
│   └── index.ts                  # All shared TypeScript interfaces and types
│                                 # (CompanyProfile, FinancialData, ResearchReport, etc.)
│
├── utils/
│   ├── scoring.ts                # calculateWeightedScore() and mapVerdict() — pure functions
│   ├── confidence.ts             # calculateConfidence() — checks data quality and assigns level
│   └── simulationData.ts        # Realistic mock data for AAPL, MSFT, TSLA and generic defaults
│
├── validators/
│   └── index.ts (inferred)       # validateInput() — sanitises company name / ticker input
│
├── prompts/                      # (if present) Prompt templates referenced by LangGraph nodes
│
├── scripts/
│   └── package.ts                # ZIP packaging script for submission — excludes node_modules, .next, .env.local
│
├── tests/
│   └── test-graph.ts             # Integration test harness — runs AAPL, MSFT, TSLA, ZZZINVALID
│                                 # through the full pipeline and prints structured scoring output.
│                                 # Demonstrates LangGraph works, scoring works, and fallbacks work.
│                                 # Run with: npx tsx tests/test-graph.ts
│
├── public/                       # Static assets (favicon, images)
│
├── .env.example                  # Template for environment variables (no secrets)
├── .gitignore                    # Ignores node_modules, .next, .env*, *.tsbuildinfo
├── ARCHITECTURE.md               # Deep-dive: system diagram, LangGraph DAG, adapter pattern,
│                                 # provider chain, scoring formula, data flow
├── LLM_CHAT_LOGS.md              # BONUS: AI-assisted build session log — prompts, decisions, quality ratings
├── PROJECT_STRUCTURE.md          # This file — every folder and file explained
├── README.md                     # Overview, quick-start, feature list, example runs, deployment guide
├── SUBMISSION_CHECKLIST.md       # Pre-submission readiness checklist
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS / Tailwind setup
├── eslint.config.mjs             # ESLint configuration (Next.js + TypeScript rules)
├── tsconfig.json                 # TypeScript compiler options
└── package.json                  # Dependencies and npm scripts
```

---

## Key Architectural Layers

```
┌────────────────────┐
│   UI (components/) │  ← Purely presentational React components
├────────────────────┤
│  API (app/api/)    │  ← Thin Next.js route; orchestration only
├────────────────────┤
│ Orchestration      │  ← LangGraph DAG (langgraph/)
│ (LangGraph)        │
├────────────────────┤
│ Reasoning (lib/)   │  ← Gemini SDK wrapper; JSON extraction; caching
├────────────────────┤
│ Coordination       │  ← DataProviderService; circuit breaker; logging
│ (services/)        │
├────────────────────┤
│ Data (adapters/)   │  ← Alpha Vantage, Gemini, Mock — same interface
├────────────────────┤
│ Config (config/)   │  ← Env loading; startup status; shared constants
└────────────────────┘
```
