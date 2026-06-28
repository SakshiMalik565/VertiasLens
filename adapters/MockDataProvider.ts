import { ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider } from '../interfaces';
import { CompanyProfile, FinancialData, NewsItem } from '../types';

export class MockDataProvider implements ICompanyProfileProvider, IFinancialDataProvider, INewsDataProvider {
  
  async getProfile(companyName: string, ticker?: string): Promise<CompanyProfile> {
    const symbol = (ticker || companyName).toUpperCase().trim();
    
    if (symbol === 'AAPL' || symbol.includes('APPLE')) {
      return {
        name: 'Apple Inc.',
        ticker: 'AAPL',
        description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The firm is a pioneer in consumer hardware and software integration.',
        sector: 'Technology',
        industry: 'Consumer Electronics',
        ceo: 'Tim Cook',
        website: 'https://www.apple.com',
        employees: 164000,
      };
    }

    if (symbol === 'TSLA' || symbol.includes('TESLA')) {
      return {
        name: 'Tesla, Inc.',
        ticker: 'TSLA',
        description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems worldwide. It leads global automotive automation.',
        sector: 'Consumer Cyclical',
        industry: 'Auto Manufacturers',
        ceo: 'Elon Musk',
        website: 'https://www.tesla.com',
        employees: 140000,
      };
    }

    if (symbol === 'MSFT' || symbol.includes('MICROSOFT')) {
      return {
        name: 'Microsoft Corporation',
        ticker: 'MSFT',
        description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. Its Azure cloud platform and AI office suites drive enterprise productivity.',
        sector: 'Technology',
        industry: 'Software - Infrastructure',
        ceo: 'Satya Nadella',
        website: 'https://www.microsoft.com',
        employees: 221000,
      };
    }

    return {
      name: `${companyName} Corp.`,
      ticker: symbol.slice(0, 5),
      description: `Mock profile metadata for ${companyName}. The firm represents a standard competitor in its industrial segment.`,
      sector: 'Industrials',
      industry: 'Specialty Equipment',
      ceo: 'Jane Doe',
      website: 'https://www.example.com',
      employees: 5000,
    };
  }

  async getFinancials(ticker: string): Promise<FinancialData> {
    const symbol = ticker.toUpperCase().trim();

    if (symbol === 'AAPL') {
      return {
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
    }

    if (symbol === 'TSLA') {
      return {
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
    }

    if (symbol === 'MSFT') {
      return {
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
    }

    return {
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
  }

  async getNews(companyName: string, ticker?: string): Promise<NewsItem[]> {
    const symbol = (ticker || companyName).toUpperCase().trim();

    if (symbol === 'AAPL') {
      return [
        { title: 'Apple releases new M4 Macs featuring built-in Apple Intelligence features.', source: 'TechCrunch', date: '2026-06-15T08:00:00Z', sentiment: 'positive' },
        { title: 'EU Antitrust Commission investigates Apple App Store licensing fees.', source: 'Reuters', date: '2026-06-10T12:00:00Z', sentiment: 'negative' },
        { title: 'iPhone quarterly shipments rise by 4.2% driven by Asian market demand.', source: 'Bloomberg', date: '2026-06-01T14:30:00Z', sentiment: 'positive' },
      ];
    }

    if (symbol === 'TSLA') {
      return [
        { title: 'Tesla Full Self-Driving (FSD) beta approval delayed in European markets.', source: 'Bloomberg', date: '2026-06-20T10:00:00Z', sentiment: 'negative' },
        { title: 'EV sales volumes stabilize in North America with minor Model 3 volume growth.', source: 'Reuters', date: '2026-06-08T07:15:00Z', sentiment: 'neutral' },
        { title: 'Tesla Megapack battery storage factory in Shanghai begins product operations.', source: 'Xinhua', date: '2026-05-25T05:00:00Z', sentiment: 'positive' },
      ];
    }

    if (symbol === 'MSFT') {
      return [
        { title: 'Microsoft Azure cloud revenue grows 29% driven by enterprise AI workloads.', source: 'Wall Street Journal', date: '2026-06-22T09:00:00Z', sentiment: 'positive' },
        { title: 'FTC initiates inquiry into Microsoft partnership with OpenAI integrations.', source: 'Bloomberg', date: '2026-06-14T11:30:00Z', sentiment: 'negative' },
        { title: 'Microsoft Copilot software reaches 40 million active commercial subscribers.', source: 'TechCrunch', date: '2026-06-05T08:00:00Z', sentiment: 'positive' },
      ];
    }

    return [
      { title: `${companyName} reports moderate quarterly earnings matching analyst expectations.`, source: 'MarketWatch', date: '2026-06-25T11:00:00Z', sentiment: 'neutral' },
      { title: `${companyName} signs new equipment supply contract with regional distribution client.`, source: 'PR Newswire', date: '2026-06-12T09:00:00Z', sentiment: 'positive' },
    ];
  }
}
