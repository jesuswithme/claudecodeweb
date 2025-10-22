import { Market, MarketIndex, Stock } from '@/types/stock';

// US Market - S&P 500 Top Stocks (as of October 2025)
const sp500Stocks: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change: 2.45, changePercent: 1.39, volume: 58234567, marketCap: 2800000000000, sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.50, change: -3.20, changePercent: -0.77, volume: 23456789, marketCap: 3100000000000, sector: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.30, change: 1.85, changePercent: 1.32, volume: 31234567, marketCap: 1800000000000, sector: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.90, change: 4.25, changePercent: 2.43, volume: 45678901, marketCap: 1850000000000, sector: 'Consumer' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 485.20, change: 12.50, changePercent: 2.64, volume: 67890123, marketCap: 1200000000000, sector: 'Technology' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.80, change: -5.60, changePercent: -2.25, volume: 89012345, marketCap: 770000000000, sector: 'Automotive' },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 485.35, change: 6.75, changePercent: 1.41, volume: 34567890, marketCap: 1250000000000, sector: 'Technology' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 398.45, change: 1.20, changePercent: 0.30, volume: 12345678, marketCap: 890000000000, sector: 'Financial' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 156.80, change: -0.85, changePercent: -0.54, volume: 9876543, marketCap: 385000000000, sector: 'Healthcare' },
  { symbol: 'V', name: 'Visa Inc.', price: 272.15, change: 3.45, changePercent: 1.28, volume: 7654321, marketCap: 580000000000, sector: 'Financial' },
];

// US Market - NASDAQ Top Stocks
const nasdaqStocks: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change: 2.45, changePercent: 1.39, volume: 58234567, marketCap: 2800000000000, sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.50, change: -3.20, changePercent: -0.77, volume: 23456789, marketCap: 3100000000000, sector: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.30, change: 1.85, changePercent: 1.32, volume: 31234567, marketCap: 1800000000000, sector: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.90, change: 4.25, changePercent: 2.43, volume: 45678901, marketCap: 1850000000000, sector: 'Consumer' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 485.20, change: 12.50, changePercent: 2.64, volume: 67890123, marketCap: 1200000000000, sector: 'Technology' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.80, change: -5.60, changePercent: -2.25, volume: 89012345, marketCap: 770000000000, sector: 'Automotive' },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 485.35, change: 6.75, changePercent: 1.41, volume: 34567890, marketCap: 1250000000000, sector: 'Technology' },
  { symbol: 'AVGO', name: 'Broadcom Inc.', price: 1245.60, change: 18.30, changePercent: 1.49, volume: 2345678, marketCap: 580000000000, sector: 'Technology' },
  { symbol: 'COST', name: 'Costco Wholesale', price: 734.25, change: -4.15, changePercent: -0.56, volume: 3456789, marketCap: 325000000000, sector: 'Retail' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 625.40, change: 8.90, changePercent: 1.44, volume: 5678901, marketCap: 270000000000, sector: 'Entertainment' },
];

// Korea Market - KOSPI Top Stocks (as of October 2025)
const kospiStocks: Stock[] = [
  { symbol: '005930', name: '삼성전자', price: 74500, change: 1200, changePercent: 1.64, volume: 12345678, marketCap: 445000000000000, sector: '반도체' },
  { symbol: '000660', name: 'SK하이닉스', price: 145000, change: -2500, changePercent: -1.69, volume: 8765432, marketCap: 105000000000000, sector: '반도체' },
  { symbol: '005380', name: '현대차', price: 248000, change: 3500, changePercent: 1.43, volume: 3456789, marketCap: 53000000000000, sector: '자동차' },
  { symbol: '005490', name: 'POSCO홀딩스', price: 412000, change: -5000, changePercent: -1.20, volume: 2345678, marketCap: 35000000000000, sector: '철강' },
  { symbol: '035420', name: 'NAVER', price: 198000, change: 4500, changePercent: 2.32, volume: 4567890, marketCap: 32000000000000, sector: 'IT' },
  { symbol: '051910', name: 'LG화학', price: 485000, change: 7200, changePercent: 1.51, volume: 1234567, marketCap: 34000000000000, sector: '화학' },
  { symbol: '006400', name: '삼성SDI', price: 523000, change: -8500, changePercent: -1.60, volume: 2345678, marketCap: 35000000000000, sector: '배터리' },
  { symbol: '035720', name: '카카오', price: 52400, change: 1200, changePercent: 2.34, volume: 6789012, marketCap: 23000000000000, sector: 'IT' },
  { symbol: '028260', name: '삼성물산', price: 145000, change: 2100, changePercent: 1.47, volume: 1876543, marketCap: 17000000000000, sector: '건설' },
  { symbol: '012330', name: '현대모비스', price: 268000, change: -3200, changePercent: -1.18, volume: 987654, marketCap: 38000000000000, sector: '자동차부품' },
];

const sp500Index: MarketIndex = {
  name: 'S&P 500',
  symbol: 'SPX',
  value: 5825.43,
  change: 42.25,
  changePercent: 0.73,
  stocks: sp500Stocks,
};

const nasdaqIndex: MarketIndex = {
  name: 'NASDAQ',
  symbol: 'IXIC',
  value: 18456.78,
  change: -35.60,
  changePercent: -0.19,
  stocks: nasdaqStocks,
};

const kospiIndex: MarketIndex = {
  name: 'KOSPI',
  symbol: 'KS11',
  value: 2645.85,
  change: 15.32,
  changePercent: 0.58,
  stocks: kospiStocks,
};

export const usMarket: Market = {
  country: 'United States',
  indices: [sp500Index, nasdaqIndex],
};

export const koreaMarket: Market = {
  country: 'South Korea',
  indices: [kospiIndex],
};

export const allMarkets: Market[] = [usMarket, koreaMarket];
