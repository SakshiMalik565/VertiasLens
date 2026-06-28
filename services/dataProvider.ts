 
import { ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider } from '../interfaces';
import { AlphaVantageProvider } from '../adapters/AlphaVantageProvider';
import { GeminiGroundingProvider } from '../adapters/GeminiGroundingProvider';
import { MockDataProvider } from '../adapters/MockDataProvider';
import { CompanyProfile, FinancialData, NewsItem } from '../types';
import { searchContextCache } from '../lib/gemini';

// ---------------------------------------------------------------------------
// Shared timeout helper (exported from lib/gemini to avoid duplication)
// ---------------------------------------------------------------------------
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, errorMsg: string): Promise<T> {
  let timeoutId: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(errorMsg)), timeoutMs);
  });
  return Promise.race([
    promise.then((val) => { clearTimeout(timeoutId); return val; }),
    timeoutPromise,
  ]);
}

// ---------------------------------------------------------------------------
// Structured provider log helper
// ---------------------------------------------------------------------------
function logProvider(label: string, status: 'SUCCESS' | 'FAILED' | 'SKIPPED', detail?: string) {
  const icon  = status === 'SUCCESS' ? '✅' : status === 'SKIPPED' ? '⏭ ' : '❌';
  const extra = detail ? ` — ${detail}` : '';
  console.log(`  [${label.padEnd(14)}] ${icon} ${status}${extra}`);
}

export class DataProviderService {
  private profileProviders: ICompanyProfileProvider[];
  private financialProviders: IFinancialDataProvider[];
  private newsProviders: INewsDataProvider[];

  private sourcesUsed: Set<string> = new Set();

  public providerStatuses = {
    alphaVantage: 'Online' as 'Online' | 'Offline' | 'Error',
    gemini: 'Online' as 'Online' | 'Offline' | 'High Demand' | 'Error',
    mock: 'Active' as const,
  };

  public isSimulationMode = false;
  public fallbackReason = '';
  public lastSearchContext = '';

  constructor() {
    const alphaVantage = new AlphaVantageProvider();
    const gemini      = new GeminiGroundingProvider();
    const mock        = new MockDataProvider();

    this.profileProviders   = [alphaVantage, gemini, mock];
    this.financialProviders = [alphaVantage, gemini, mock];
    this.newsProviders      = [gemini, mock];
  }

  resetSources() {
    this.sourcesUsed.clear();
    this.providerStatuses = { alphaVantage: 'Online', gemini: 'Online', mock: 'Active' };
    this.isSimulationMode = false;
    this.fallbackReason   = '';
    this.lastSearchContext = '';
  }

  getSourcesUsed(): string[] {
    return Array.from(this.sourcesUsed);
  }

  // -------------------------------------------------------------------------
  // Resolve error type → human-readable reason string
  // -------------------------------------------------------------------------
  private classifyError(errMsg: string, label: string): string {
    console.error(`[DataProviderService] Raw error from ${label}:`, errMsg);
    const msg = errMsg.toUpperCase();
    if (msg.includes('TIMEOUT') || msg.includes('TIMED OUT') || msg.includes('ABORTED')) {
      if (label === 'AlphaVantage') this.providerStatuses.alphaVantage = 'Offline';
      if (label === 'Gemini')       this.providerStatuses.gemini = 'Offline';
      return label === 'AlphaVantage'
        ? 'Alpha Vantage request timed out — falling back to Simulation Mode'
        : 'Gemini request timed out — falling back to Simulation Mode';
    }
    if (msg.includes('401') || msg.includes('UNAUTHORIZED') || msg.includes('API KEY')) {
      if (label === 'AlphaVantage') this.providerStatuses.alphaVantage = 'Error';
      if (label === 'Gemini')       this.providerStatuses.gemini = 'Error';
      return label === 'AlphaVantage'
        ? 'Alpha Vantage unavailable — invalid API key'
        : 'Gemini unavailable — invalid API key';
    }
    if (msg.includes('QUOTA') || msg.includes('RATE') || msg.includes('429') || msg.includes('EXHAUSTED')) {
      if (label === 'AlphaVantage') this.providerStatuses.alphaVantage = 'Offline';
      if (label === 'Gemini')       this.providerStatuses.gemini = 'High Demand';
      return label === 'AlphaVantage'
        ? 'Alpha Vantage unavailable — daily rate limit reached'
        : 'Gemini unavailable — API rate limit reached (Attempting recovery)';
    }
    if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('OVERLOAD') || msg.includes('429')) {
      if (label === 'AlphaVantage') this.providerStatuses.alphaVantage = 'Error';
      if (label === 'Gemini')       this.providerStatuses.gemini = 'High Demand';
      return label === 'AlphaVantage'
        ? 'Alpha Vantage unavailable — server overloaded'
        : 'Gemini unavailable — model under high demand';
    }
    if (label === 'AlphaVantage') this.providerStatuses.alphaVantage = 'Error';
    if (label === 'Gemini')       this.providerStatuses.gemini = 'Error';
    return `${label} unavailable — falling back to Simulation Mode`;
  }

  // -------------------------------------------------------------------------
  // Profile
  // -------------------------------------------------------------------------
  async getProfile(companyName: string, ticker?: string): Promise<CompanyProfile> {
    for (const provider of this.profileProviders) {
      const label = this.providerLabel(provider);
      const timeoutMs = label === 'AlphaVantage' ? 3000 : 20000;

      if (!this.isLive(label)) {
        logProvider(label, 'SKIPPED', 'circuit open');
        continue;
      }

      const start = Date.now();
      try {
        const profile = await withTimeout(provider.getProfile(companyName, ticker), timeoutMs, `Timeout after ${timeoutMs}ms`);
        this.markSuccess(label, Date.now() - start);

        const symbol = (ticker || profile.ticker || companyName).toUpperCase().trim();
        this.lastSearchContext = searchContextCache.get(`COMPREHENSIVE_${symbol}`) || '';

        return profile;
      } catch (err: unknown) {
        const reason = this.classifyError((err instanceof Error ? err.message : String(err)) || '', label);
        if (label !== 'Mock') this.fallbackReason = reason;
        logProvider(label, 'FAILED', reason);
      }
    }
    throw new Error('All profile data providers failed.');
  }

  // -------------------------------------------------------------------------
  // Financials
  // -------------------------------------------------------------------------
  async getFinancials(ticker: string): Promise<FinancialData> {
    for (const provider of this.financialProviders) {
      const label = this.providerLabel(provider);
      const timeoutMs = label === 'AlphaVantage' ? 3000 : 20000;

      if (!this.isLive(label)) {
        logProvider(label, 'SKIPPED', 'circuit open');
        continue;
      }

      const start = Date.now();
      try {
        const financials = await withTimeout(provider.getFinancials(ticker), timeoutMs, `Timeout after ${timeoutMs}ms`);
        this.markSuccess(label, Date.now() - start);
        return financials;
      } catch (err: unknown) {
        const reason = this.classifyError((err instanceof Error ? err.message : String(err)) || '', label);
        if (label !== 'Mock') this.fallbackReason = reason;
        logProvider(label, 'FAILED', reason);
      }
    }
    throw new Error('All financial data providers failed.');
  }

  // -------------------------------------------------------------------------
  // News
  // -------------------------------------------------------------------------
  async getNews(companyName: string, ticker?: string): Promise<NewsItem[]> {
    for (const provider of this.newsProviders) {
      const label = this.providerLabel(provider);

      if (!this.isLive(label)) {
        logProvider(label, 'SKIPPED', 'circuit open');
        continue;
      }

      const start = Date.now();
      try {
        const news = await withTimeout(provider.getNews(companyName, ticker), 20000, 'Timeout after 20000ms');
        this.markSuccess(label, Date.now() - start);
        return news;
      } catch (err: unknown) {
        const reason = this.classifyError((err instanceof Error ? err.message : String(err)) || '', label);
        if (label !== 'Mock') this.fallbackReason = reason;
        logProvider(label, 'FAILED', reason);
      }
    }
    throw new Error('All news data providers failed.');
  }

  // -------------------------------------------------------------------------
  // Helpers
  // -------------------------------------------------------------------------
  private providerLabel(p: object): string {
    const name = p.constructor.name;
    if (name === 'AlphaVantageProvider') return 'AlphaVantage';
    if (name === 'GeminiGroundingProvider') return 'Gemini';
    return 'Mock';
  }

  private isLive(label: string): boolean {
    if (label === 'AlphaVantage') return this.providerStatuses.alphaVantage === 'Online';
    if (label === 'Gemini')       return this.providerStatuses.gemini === 'Online';
    return true; // Mock is always live
  }

  private markSuccess(label: string, durationMs: number) {
    const dur = `${(durationMs / 1000).toFixed(2)}s`;
    if (label === 'AlphaVantage') {
      this.sourcesUsed.add('Alpha Vantage');
      this.providerStatuses.alphaVantage = 'Online';
    } else if (label === 'Gemini') {
      this.sourcesUsed.add('Gemini Grounding');
      this.providerStatuses.gemini = 'Online';
    } else {
      this.sourcesUsed.add('Local Database');
      this.isSimulationMode = true;
    }
    logProvider(label, 'SUCCESS', dur);
  }
}

export const dataProvider = new DataProviderService();
