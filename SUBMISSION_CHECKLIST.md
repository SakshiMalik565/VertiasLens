# VeritasLens — Submission Checklist

Use this checklist before submitting the assignment.

---

## Required README Sections (Assignment Spec)

- [x] **Overview** — what it does
- [x] **How to run it** — setup and run steps (plus keys / env needed)
- [x] **How it works** — approach and architecture (see also ARCHITECTURE.md)
- [x] **Key decisions & trade-offs** — what was chosen and why, what was left out
- [x] **Example runs** — agent output for AAPL, TSLA, MSFT, ZZZINVALID
- [x] **What would be improved with more time** — Future Improvements section
- [x] **BONUS: LLM chat session transcript/logs** — see LLM_CHAT_LOGS.md

---

## Documentation

- [x] `README.md` — complete with all 7 required sections
- [x] `ARCHITECTURE.md` — system diagram, LangGraph DAG, adapter pattern, scoring formula, data flow
- [x] `PROJECT_STRUCTURE.md` — every folder and file documented
- [x] `LLM_CHAT_LOGS.md` — AI build session log (BONUS)
- [x] `SUBMISSION_CHECKLIST.md` — this file
- [x] `.env.example` — two empty-value keys, no secrets

---

## Code Quality

- [x] `npx tsc --noEmit` → ✅ 0 errors
- [x] `npm run build` → ✅ Clean Turbopack build, no warnings
- [x] `npm run lint` → ✅ 0 errors, 0 warnings
- [x] No hardcoded API keys in any source file
- [x] `config/index.ts` is the single source of truth for environment variables

---

## Test Coverage

- [x] `npx tsx tests/test-graph.ts` runs successfully
- [x] AAPL → INVEST (85.2 / 100)
- [x] MSFT → INVEST (85.4 / 100)
- [x] TSLA → WATCHLIST (69.6 / 100)
- [x] ZZZINVALID → graceful Simulation Mode fallback with amber banner

---

## Screenshots

- [x] Home / Search screen captured
- [x] Apple (AAPL) full analysis report captured
- [x] Tesla (TSLA) analysis with Bear case visible
- [x] Simulation Mode amber banner visible
- [x] Risk Matrix widget captured
- [x] Explainability / Evidence panel captured
- [x] Screenshots added to `README.md`

---

## Security

- [x] `.env.local` covered by `.env*` rule in `.gitignore`
- [x] No actual API keys in any committed file
- [ ] Run `git log` / `git diff` to confirm no secrets in commit history

---

## GitHub Readiness

- [ ] Repository initialised with `git init`
- [ ] All source files committed (excluding `node_modules/`, `.next/`, `.env.local`)
- [ ] `.gitignore` present and correct
- [ ] Remote repository created on GitHub
- [ ] Final push: `git push origin main`
- [ ] Repository description and topics set (e.g. `langraph`, `gemini`, `nextjs`, `typescript`, `ai-agent`)

---

## ZIP Package

Include in ZIP:
- [x] All source files (`app/`, `adapters/`, `components/`, `config/`, `constants/`, `interfaces/`, `langgraph/`, `lib/`, `prompts/`, `services/`, `tests/`, `types/`, `utils/`, `validators/`)
- [x] `README.md`, `ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `LLM_CHAT_LOGS.md`, `SUBMISSION_CHECKLIST.md`
- [x] `.env.example`, `.gitignore`, `package.json`, `tsconfig.json`, `next.config.ts`

Exclude from ZIP:
- [ ] `node_modules/`
- [ ] `.next/`
- [ ] `.env.local`

**To create ZIP (PowerShell):**
```powershell
$exclude = @('node_modules', '.next', '.env.local')
Compress-Archive -Path "e:\IIM\*" -DestinationPath "e:\VeritasLens-submission.zip" -Force
```

---

## Deployment (Vercel) — BONUS

- [ ] Project pushed to GitHub
- [ ] Project imported into [vercel.com](https://vercel.com)
- [ ] `GEMINI_API_KEY` added to Vercel → Settings → Environment Variables
- [ ] `ALPHA_VANTAGE_API_KEY` added to Vercel → Settings → Environment Variables
- [ ] Deployment URL verified and working
- [ ] URL added to submission email and README

---


