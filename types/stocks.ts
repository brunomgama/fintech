export interface StockHolding {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  asset_type?: 'stock' | 'etf' | 'crypto';
}

export interface EnrichedStock extends StockHolding {
  price: number;
  change_percent: number;
  value: number;
}

export type AssetType = 'stock' | 'etf' | 'crypto';