import { GoogleGenAI } from "@google/genai";
import { Trade } from "../types";

// Fixed: Strictly following initialization guidelines by using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeTradingMistakes(trades: Trade[]) {
  if (trades.length === 0) return "No trades to analyze.";

  const tradeDataSummary = trades.map(t => ({
    instrument: t.instrument,
    netPnL: t.netPnL,
    disciplineScore: t.disciplineScore,
    emotions: t.emotionsBefore.join(', '),
    stress: t.stressLevel,
    sleep: t.sleepQuality,
    ruleBased: t.isRuleBased,
    mistakes: t.mistakes
  })).slice(-15);

  const prompt = `
    Role: Quantitative Trading Psychologist.
    Task: Generate a Behavioral Alpha Report.
    Data: ${JSON.stringify(tradeDataSummary)}
    
    Structure your response:
    1. THE ALPHA LEAK: Identify the single biggest behavioral mistake costing money.
    2. DISCIPLINE SCORE TREND: Analyze the correlation between discipline and PnL.
    3. BIOLOGICAL BIAS: How do sleep and stress impact his win rate?
    4. ACTIONABLE PROTOCOL: 3 strict rules to implement immediately.
    
    Maintain a clinical, data-driven, and institutional tone. No fluff.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    // response.text is a property according to current SDK definitions
    return response.text;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return "Failed to generate AI analysis. System Error.";
  }
}
