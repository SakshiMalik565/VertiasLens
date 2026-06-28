 
import { ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider } from '../interfaces';
import { CompanyProfile, FinancialData, NewsItem } from '../types';
import { generateJSON, performGroundedSearch, searchContextCache } from '../lib/gemini';

export class GeminiGroundingProvider implements ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider {

  async getProfile(companyName: string, ticker?: string): Promise<CompanyProfile> {
    const symbol = (ticker || companyName).toUpperCase().trim();
    const cacheKey = `COMPREHENSIVE_${symbol}`;
    
    try {
      // 1. Fetch or reuse comprehensive search context
      let searchContext = searchContextCache.get(cacheKey);
      if (!searchContext) {
        console.log(`[Grounding] Executing comprehensive search query for: ${symbol}`);
        searchContext = await performGroundedSearch(
          `Search for comprehensive data on ${symbol} (${companyName}) for investment research. Find the official company profile (CEO, description, sector, industry, website, employees), latest quarterly/annual financial statement ratios (revenue YoY growth, profit margins, debt-to-equity, free cash flow trends, PE, PB, current, quick ratios), and top news stories or events from the last 30 days.`
        );
        searchContextCache.set(cacheKey, searchContext);
      }

      // 2. Extract into structured JSON
      const systemInstruction = 'You are a corporate metadata extraction agent. Your job is to extract structured company profiles from raw search context. Output ONLY valid JSON.';
      const prompt = `
Extract a company profile from the search context below.
TARGET COMPANY: ${companyName} (${symbol})

SEARCH CONTEXT:
${searchContext}

Return a JSON object with this shape:
{
  "name": "Official Corporate Name",
  "ticker": "TICKER",
  "description": "Short 2-sentence business summary",
  "sector": "Sector name",
  "industry": "Industry classification",
  "ceo": "CEO Name",
  "website": "https://www.company.com",
  "employees": 12345
}
`;
      return await generateJSON<CompanyProfile>(systemInstruction, prompt);
    } catch (err: unknown) {
      throw new Error(`GeminiGroundingProvider.getProfile failed: ${(err instanceof Error ? err.message : String(err))}`);
    }
  }

  async getFinancials(ticker: string): Promise<FinancialData> {
    const symbol = ticker.toUpperCase().trim();
    const cacheKey = `COMPREHENSIVE_${symbol}`;

    try {
      // 1. Reuse cached search context or perform target search as fallback
      let searchContext = searchContextCache.get(cacheKey);
      if (!searchContext) {
        console.warn(`[Grounding Cache Miss] Performing target financials search for: ${symbol}`);
        searchContext = await performGroundedSearch(
          `Search for the latest financial statements and ratios for ${symbol} (income statement, balance sheet, cash flows). Find revenue YoY growth, net profit margins, debt-to-equity ratio, free cash flow trends, P/E ratio, P/B ratio, current ratio, and quick ratio.`
        );
        searchContextCache.set(cacheKey, searchContext);
      }

      // 2. Extract into structured JSON
      const systemInstruction = 'You are a financial analyst data extraction agent. Extract structured financial data from raw search text. Output ONLY valid JSON.';
      const prompt = `
Extract key financial ratios from the search context below.
TARGET TICKER: ${symbol}

SEARCH CONTEXT:
${searchContext}

Return a JSON object with this shape. Convert percentages to decimals (e.g., 8.2% -> 0.082). If a metric is not found in the context, write a logical default based on industry averages, but set loaded indicators to false if major statements are missing.
{
  "revenueYoYGrowth": 0.082,
  "netProfitMargin": 0.25,
  "debtToEquity": 1.25,
  "freeCashFlowYoY": 0.09,
  "peRatio": 30.5,
  "pbRatio": 12.2,
  "currentRatio": 1.5,
  "quickRatio": 1.2,
  "financialStatements": {
    "incomeStatementLoaded": true,
    "balanceSheetLoaded": true,
    "cashFlowLoaded": true
  }
}
`;
      return await generateJSON<FinancialData>(systemInstruction, prompt);
    } catch (err: unknown) {
      throw new Error(`GeminiGroundingProvider.getFinancials failed: ${(err instanceof Error ? err.message : String(err))}`);
    }
  }

  async getNews(companyName: string, ticker?: string): Promise<NewsItem[]> {
    const symbol = (ticker || companyName).toUpperCase().trim();
    const cacheKey = `COMPREHENSIVE_${symbol}`;

    try {
      // 1. Reuse cached search context or perform target search as fallback
      let searchContext = searchContextCache.get(cacheKey);
      if (!searchContext) {
        console.warn(`[Grounding Cache Miss] Performing target news search for: ${symbol}`);
        searchContext = await performGroundedSearch(
          `Search for recent news and major events about ${companyName} (${symbol}) from the last 30 days. Find headlines, sources, dates, and identify the general sentiment of each article (positive, negative, or neutral).`
        );
        searchContextCache.set(cacheKey, searchContext);
      }

      // 2. Extract news array wrapped in a JSON object for parsing stability
      interface NewsWrapper {
        news: NewsItem[];
      }
      const systemWrappedInstruction = 'You are a news aggregator. Return a JSON object containing a "news" array. Output ONLY valid JSON.';
      const wrappedPrompt = `
Extract news items from the context.
TARGET COMPANY: ${companyName} (${symbol})
SEARCH CONTEXT:
${searchContext}

Return:
{
  "news": [
    {
      "title": "Headline",
      "source": "Source",
      "date": "2026-06-25T00:00:00Z",
      "sentiment": "positive"
    }
  ]
}
`;
      const result = await generateJSON<NewsWrapper>(systemWrappedInstruction, wrappedPrompt);
      return result.news || [];
    } catch (err: unknown) {
      throw new Error(`GeminiGroundingProvider.getNews failed: ${(err instanceof Error ? err.message : String(err))}`);
    }
  }
}
