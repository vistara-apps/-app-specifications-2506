export interface Token {
  address: string;
  name: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  score: number;
  categories: string[];
}

export interface Trend {
  id: string;
  type: string;
  description: string;
  strength: number;
  relatedTokens: string[];
}

export interface Anomaly {
  id: string;
  tokenSymbol: string;
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: number;
}

export interface Vault {
  id: string;
  name: string;
  strategy: string;
  totalValue: number;
  apy: number;
  status: 'active' | 'paused';
  assets: Array<{
    symbol: string;
    allocation: number;
  }>;
  rebalanceFrequency: string;
  lastRebalance: number;
}