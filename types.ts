
export enum AssetClass {
  Equity = 'Equity',
  Crypto = 'Crypto',
  Forex = 'Forex',
  Commodity = 'Commodity'
}

export enum TradeType {
  Long = 'Long',
  Short = 'Short'
}

export enum SetupType {
  Breakout = 'Breakout',
  Pullback = 'Pullback',
  Range = 'Range',
  Reversal = 'Reversal',
  TrendContinuation = 'Trend Continuation'
}

export enum MarketCondition {
  Trending = 'Trending',
  Choppy = 'Choppy',
  Volatile = 'Volatile',
  Rangebound = 'Rangebound'
}

export enum OrderType {
  Market = 'Market',
  Limit = 'Limit',
  StopLoss = 'Stop Loss',
  TrailingStop = 'Trailing Stop'
}

export interface MarketTicker {
  symbol: string;
  price: number;
  change: number;
  changePct: number;
  volume: string;
  high52: number;
  low52: number;
  status: 'Open' | 'Closed';
}

export interface Trade {
  id: string;
  date: string;
  assetClass: AssetClass;
  instrument: string;
  exchange: string;
  tradeType: TradeType;
  strategyName: string;
  setupType: SetupType;
  timeframe: string;
  entryPrice: number;
  stopLoss: number;
  target: number;
  exitPrice: number;
  positionSize: number;
  riskPct: number;
  brokerage: number;
  confidence: number;
  
  // Psychological Engine Data
  emotionsBefore: string[];
  emotionsDuring: string;
  emotionsAfter: string;
  stressLevel: number;
  sleepQuality: number;
  externalInfluence: 'News' | 'Social Media' | 'Tips' | 'None';
  isRuleBased: boolean;
  movedSL: boolean;
  exitedEarly: boolean;
  
  mistakes: string[];
  lessons: string;
  isAGrade: boolean;
  marketCondition: MarketCondition;
  
  // Calculated fields
  netPnL: number;
  rrRatio: number;
  rMultiple: number;
  disciplineScore: number;
}

export interface DashboardStats {
  winRate: number;
  avgRMultiple: number;
  expectancy: number;
  maxDrawdown: number;
  profitFactor: number;
  totalPnL: number;
  tradeCount: number;
  avgDisciplineScore: number;
  uncertaintyIndex: number;
  sharpeRatio: number;
}

export interface PortfolioPosition {
  symbol: string;
  assetClass: AssetClass;
  quantity: number;
  avgEntry: number;
  currentPrice: number;
  unrealizedPnL: number;
  allocationPct: number;
}
