import { NextResponse } from "next/server";
import { fetchNewLaunches, calculateRiskScore } from "@/lib/solana-api";

export const dynamic = "force-dynamic";
export const revalidate = 30;

export async function GET() {
  try {
    const tokens = await fetchNewLaunches();

    // Add risk scores (new tokens are generally riskier)
    const tokensWithRisk = tokens.map((t) => ({
      ...t,
      riskScore: Math.min(100, calculateRiskScore(t) + 20),
    }));

    return NextResponse.json({
      success: true,
      data: tokensWithRisk,
      timestamp: new Date().toISOString(),
      count: tokensWithRisk.length,
    });
  } catch (error) {
    console.error("Launches API error:", error);
    return NextResponse.json(
      {
        success: false,
        data: [],
        error: "Failed to fetch new launches",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
