import { NextResponse } from "next/server";
import { fetchTrendingTokens, calculateRiskScore } from "@/lib/solana-api";

export const dynamic = "force-dynamic";
export const revalidate = 30;

export async function GET() {
  try {
    const tokens = await fetchTrendingTokens();

    // Add risk scores
    const tokensWithRisk = tokens.map((t) => ({
      ...t,
      riskScore: calculateRiskScore(t),
    }));

    return NextResponse.json({
      success: true,
      data: tokensWithRisk,
      timestamp: new Date().toISOString(),
      count: tokensWithRisk.length,
    });
  } catch (error) {
    console.error("Trending API error:", error);
    return NextResponse.json(
      {
        success: false,
        data: [],
        error: "Failed to fetch trending tokens",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
