
import { Trade, TradeType } from '../types';

export const calculateDisciplineScore = (trade: Partial<Trade>): number => {
  let score = 100;
  if (!trade.isRuleBased) score -= 40;
  if (trade.movedSL) score -= 20;
  if (trade.exitedEarly) score -= 20;
  if (trade.stressLevel && trade.stressLevel > 7) score -= 10;
  if (trade.sleepQuality && trade.sleepQuality < 5) score -= 10;
  return Math.max(0, score);
};

export const calculateTradeMetrics = (trade: Partial<Trade>): Partial<Trade> => {
  if (!trade.entryPrice || !trade.stopLoss || !trade.target || !trade.exitPrice || !trade.positionSize) return trade;

  const { entryPrice, stopLoss, target, exitPrice, positionSize, tradeType, brokerage = 0 } = trade;
  
  const risk = Math.abs(entryPrice - stopLoss);
  const reward = Math.abs(target - entryPrice);
  const rrRatio = reward / risk;

  let grossPnL = 0;
  if (tradeType === TradeType.Long) {
    grossPnL = (exitPrice - entryPrice) * positionSize;
  } else {
    grossPnL = (entryPrice - exitPrice) * positionSize;
  }
  const netPnL = grossPnL - (brokerage || 0);
  const rMultiple = netPnL / (risk * positionSize);

  return {
    ...trade,
    rrRatio: Number(rrRatio.toFixed(2)),
    netPnL: Number(netPnL.toFixed(2)),
    rMultiple: Number(rMultiple.toFixed(2)),
    disciplineScore: calculateDisciplineScore(trade)
  };
};

export const aggregateStats = (trades: Trade[]) => {
  if (trades.length === 0) return null;

  const totalPnL = trades.reduce((sum, t) => sum + t.netPnL, 0);
  const wins = trades.filter(t => t.netPnL > 0);
  const losses = trades.filter(t => t.netPnL <= 0);
  
  const winRate = (wins.length / trades.length) * 100;
  const avgRMultiple = trades.reduce((sum, t) => sum + t.rMultiple, 0) / trades.length;
  
  const totalGrossProfit = wins.reduce((sum, t) => sum + t.netPnL, 0);
  const totalGrossLoss = Math.abs(losses.reduce((sum, t) => sum + t.netPnL, 0));
  const profitFactor = totalGrossLoss === 0 ? totalGrossProfit : totalGrossProfit / totalGrossLoss;

  const avgDisciplineScore = trades.reduce((sum, t) => sum + t.disciplineScore, 0) / trades.length;

  // Sharpe Ratio Mock Calculation (Institutional requirement)
  const returns = trades.map(t => t.netPnL);
  const meanReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((a, b) => a + Math.pow(b - meanReturn, 2), 0) / returns.length;
  const sharpeRatio = variance === 0 ? 0 : Number((meanReturn / Math.sqrt(variance)).toFixed(2));

  // Uncertainty Index (Last 5 trades focus)
  const last5 = trades.slice(-5);
  let ui = 0;
  if (last5.length > 0) {
    const avgStress = last5.reduce((s, t) => s + t.stressLevel, 0) / last5.length;
    const avgSleep = last5.reduce((s, t) => s + t.sleepQuality, 0) / last5.length;
    const ruleViolations = last5.filter(t => !t.isRuleBased).length;
    ui = (avgStress * 10) + ((10 - avgSleep) * 5) + (ruleViolations * 15);
  }

  return {
    winRate: Number(winRate.toFixed(2)),
    avgRMultiple: Number(avgRMultiple.toFixed(2)),
    expectancy: Number(((winRate / 100 * (totalGrossProfit / wins.length || 0)) - ((1 - winRate / 100) * (totalGrossLoss / losses.length || 0))).toFixed(2)),
    maxDrawdown: 0,
    profitFactor: Number(profitFactor.toFixed(2)),
    totalPnL: Number(totalPnL.toFixed(2)),
    tradeCount: trades.length,
    avgDisciplineScore: Math.round(avgDisciplineScore),
    uncertaintyIndex: Math.min(100, Math.round(ui)),
    sharpeRatio
  };
};
