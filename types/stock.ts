export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  sector: string;
}

export interface MarketIndex {
  name: string;
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
  stocks: Stock[];
}

export interface Market {
  country: string;
  indices: MarketIndex[];
}

export interface WaveData {
  position: [number, number, number];
  amplitude: number;
  frequency: number;
  color: string;
  stock: Stock;
}
