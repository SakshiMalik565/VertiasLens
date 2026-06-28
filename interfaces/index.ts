import { CompanyProfile, FinancialData, NewsItem } from '../types';

export interface ICompanyProfileProvider {
  getProfile(companyName: string, ticker?: string): Promise<CompanyProfile>;
}

export interface IFinancialDataProvider {
  getFinancials(ticker: string): Promise<FinancialData>;
}

export interface INewsDataProvider {
  getNews(companyName: string, ticker?: string): Promise<NewsItem[]>;
}
