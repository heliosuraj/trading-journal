
import React from 'react';
import { 
  LayoutDashboard, 
  PlusSquare, 
  BookOpen, 
  BarChart3, 
  ShieldCheck, 
  BrainCircuit, 
  History,
  TrendingUp,
  Briefcase
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
  { label: 'Portfolio', icon: <Briefcase size={20} />, id: 'portfolio' },
  { label: 'Journal', icon: <History size={20} />, id: 'journal' },
  { label: 'Log Trade', icon: <PlusSquare size={20} />, id: 'new-trade' },
  { label: 'AI Engine', icon: <BrainCircuit size={20} />, id: 'analytics' },
  { label: 'Risk Hub', icon: <ShieldCheck size={20} />, id: 'risk' },
  { label: 'Review', icon: <BookOpen size={20} />, id: 'review' },
];

export const MOCK_TICKERS = [
  { symbol: 'NIFTY 50', price: 22453.20, change: 142.50, changePct: 0.64, volume: '1.2B', high52: 22526, low52: 18837, status: 'Open' },
  { symbol: 'BTC/USDT', price: 63241.50, change: -1242.10, changePct: -1.92, volume: '45.1B', high52: 73777, low52: 24900, status: 'Open' },
  { symbol: 'EUR/USD', price: 1.0842, change: 0.0012, changePct: 0.11, volume: '--', high52: 1.1275, low52: 1.0448, status: 'Open' },
  { symbol: 'RELIANCE', price: 2984.45, change: 34.10, changePct: 1.16, volume: '5.4M', high52: 3024, low52: 2210, status: 'Open' },
  { symbol: 'GOLD', price: 2342.10, change: 12.40, changePct: 0.53, volume: '234K', high52: 2450, low52: 1810, status: 'Open' },
];

export const TRADER_TAGLINES = [
  "Consistency builds capital.",
  "Process over impulse.",
  "Discipline compounds.",
  "Trade the plan. Not the mood.",
  "Control risk. Control destiny.",
  "Small edges. Big future.",
  "Calm mind. Sharp execution.",
  "Master yourself. Markets follow.",
  "System beats luck.",
  "Edge is the process.",
  "Wait for the signal.",
  "Execution is the edge.",
  "Protect the principal.",
  "Rules are the armor.",
  "Patience pays dividends.",
  "Data reveals the path.",
  "Embrace the variance.",
  "The market tests resolve.",
  "Focused intent, silent results.",
  "Consistency is the ultimate alpha."
];

export const EMOTIONS_LIST = ['Calm', 'Confident', 'Fearful', 'FOMO', 'Overconfident', 'Revenge mindset', 'Hesitant', 'Impulsive', 'Focused', 'Distracted'];
export const EXTERNAL_INFLUENCES = ['None', 'News', 'Social Media', 'Tips'];
export const ASSET_CLASSES = ['Equity', 'Crypto', 'Forex', 'Commodity'];
export const EXCHANGES = ['NSE', 'BSE', 'Binance', 'Coinbase', 'OANDA', 'MCX'];
export const TIMEFRAMES = ['1m', '5m', '15m', '1h', '4h', '1D', '1W'];
export const STRATEGIES = ['Supply/Demand', 'SMC', 'VWAP Mean Reversion', 'Breakout Scaping', 'Trend Riding'];
export const SETUP_TYPES = ['Breakout', 'Pullback', 'Range', 'Reversal', 'Trend Continuation'];
export const MARKET_CONDITIONS = ['Trending', 'Choppy', 'Volatile', 'Rangebound'];
