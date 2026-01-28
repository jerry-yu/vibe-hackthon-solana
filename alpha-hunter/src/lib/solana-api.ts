// Solana Alpha Hunter - Data fetching utilities

export interface Token {
  address: string;
  name: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  holders?: number;
  logoUrl?: string;
  createdAt?: string;
  dexId?: string;
  pairAddress?: string;
  riskScore?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  error?: string;
}

const DEXSCREENER_BASE = "https://api.dexscreener.com";

// Fetch trending tokens from DexScreener
export async function fetchTrendingTokens(): Promise<Token[]> {
  try {
    const res = await fetch(`${DEXSCREENER_BASE}/token-boosts/top/v1`, {
      next: { revalidate: 30 }, // Cache for 30 seconds
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);

    const data = await res.json();

    // Filter and transform Solana tokens
    const tokens: Token[] = data
      .filter((t: any) => t.chainId === "solana")
      .slice(0, 20)
      .map((t: any) => ({
        address: t.tokenAddress || "",
        name: t.description || "Unknown",
        symbol: t.tokenAddress?.slice(0, 6) || "???",
        price: 0,
        priceChange24h: 0,
        volume24h: 0,
        liquidity: 0,
        logoUrl: t.icon || null,
      }));

    return tokens;
  } catch (error) {
    console.error("Failed to fetch trending:", error);
    return [];
  }
}

// Fetch new token launches
export async function fetchNewLaunches(): Promise<Token[]> {
  try {
    const res = await fetch(`${DEXSCREENER_BASE}/token-profiles/latest/v1`, {
      next: { revalidate: 30 },
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);

    const data = await res.json();

    const tokens: Token[] = data
      .filter((t: any) => t.chainId === "solana")
      .slice(0, 20)
      .map((t: any) => ({
        address: t.tokenAddress || "",
        name: t.description || "New Token",
        symbol: t.tokenAddress?.slice(0, 6) || "NEW",
        price: 0,
        priceChange24h: 0,
        volume24h: 0,
        liquidity: 0,
        logoUrl: t.icon || null,
        createdAt: new Date().toISOString(),
      }));

    return tokens;
  } catch (error) {
    console.error("Failed to fetch launches:", error);
    return [];
  }
}

// Fetch token details with price data
export async function fetchTokenDetails(address: string): Promise<Token | null> {
  try {
    const res = await fetch(
      `${DEXSCREENER_BASE}/latest/dex/tokens/${address}`,
      { next: { revalidate: 10 } }
    );

    if (!res.ok) return null;

    const data = await res.json();
    const pair = data.pairs?.[0];

    if (!pair) return null;

    return {
      address: pair.baseToken.address,
      name: pair.baseToken.name,
      symbol: pair.baseToken.symbol,
      price: parseFloat(pair.priceUsd) || 0,
      priceChange24h: pair.priceChange?.h24 || 0,
      volume24h: pair.volume?.h24 || 0,
      liquidity: pair.liquidity?.usd || 0,
      logoUrl: pair.info?.imageUrl || null,
      dexId: pair.dexId,
      pairAddress: pair.pairAddress,
    };
  } catch (error) {
    console.error("Failed to fetch token details:", error);
    return null;
  }
}

// Search Solana pairs
export async function searchTokens(query: string): Promise<Token[]> {
  try {
    const res = await fetch(
      `${DEXSCREENER_BASE}/latest/dex/search?q=${encodeURIComponent(query)}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) return [];

    const data = await res.json();

    return (data.pairs || [])
      .filter((p: any) => p.chainId === "solana")
      .slice(0, 10)
      .map((p: any) => ({
        address: p.baseToken.address,
        name: p.baseToken.name,
        symbol: p.baseToken.symbol,
        price: parseFloat(p.priceUsd) || 0,
        priceChange24h: p.priceChange?.h24 || 0,
        volume24h: p.volume?.h24 || 0,
        liquidity: p.liquidity?.usd || 0,
        dexId: p.dexId,
        pairAddress: p.pairAddress,
      }));
  } catch (error) {
    console.error("Search failed:", error);
    return [];
  }
}

// Calculate risk score (0-100, higher = riskier)
export function calculateRiskScore(token: Token): number {
  let score = 50; // Base score

  // Low liquidity = higher risk
  if (token.liquidity < 10000) score += 25;
  else if (token.liquidity < 100000) score += 15;
  else if (token.liquidity > 1000000) score -= 20;

  // Very high price change can be risky
  if (Math.abs(token.priceChange24h) > 100) score += 10;

  // Low volume relative to liquidity
  if (token.liquidity > 0 && token.volume24h / token.liquidity < 0.1) {
    score += 10;
  }

  return Math.max(0, Math.min(100, score));
}
