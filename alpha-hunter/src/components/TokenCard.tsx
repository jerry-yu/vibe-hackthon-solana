"use client";

import { Token } from "@/lib/solana-api";

interface TokenCardProps {
  token: Token;
  rank?: number;
  isNew?: boolean;
}

export function TokenCard({ token, rank, isNew }: TokenCardProps) {
  const priceChangeColor =
    token.priceChange24h >= 0 ? "text-solana-green" : "text-red-400";

  const riskColor =
    (token.riskScore || 50) > 70
      ? "bg-red-500"
      : (token.riskScore || 50) > 40
      ? "bg-yellow-500"
      : "bg-solana-green";

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const truncateAddress = (addr: string) =>
    addr ? `${addr.slice(0, 4)}...${addr.slice(-4)}` : "";

  return (
    <div className="card-hover bg-[#161B22] border border-[#30363D] rounded-xl p-4 relative overflow-hidden">
      {/* Rank badge */}
      {rank && (
        <div className="absolute top-2 left-2 bg-solana-purple/20 text-solana-purple text-xs font-bold px-2 py-1 rounded">
          #{rank}
        </div>
      )}

      {/* New badge */}
      {isNew && (
        <div className="absolute top-2 right-2 bg-solana-green/20 text-solana-green text-xs font-bold px-2 py-1 rounded animate-pulse-green">
          NEW
        </div>
      )}

      <div className="flex items-start gap-3 mt-6">
        {/* Logo */}
        <div className="w-12 h-12 rounded-full bg-[#21262D] flex items-center justify-center overflow-hidden flex-shrink-0">
          {token.logoUrl ? (
            <img
              src={token.logoUrl}
              alt={token.symbol}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <span className="text-lg font-bold text-solana-purple">
              {token.symbol?.slice(0, 2) || "?"}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">
            {token.name || "Unknown Token"}
          </h3>
          <p className="text-sm text-gray-400">{token.symbol}</p>
          <p className="text-xs text-gray-500 font-mono mt-1">
            {truncateAddress(token.address)}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <p className="text-xs text-gray-500">Price</p>
          <p className="text-sm font-medium">
            {token.price > 0 ? `$${token.price.toFixed(6)}` : "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">24h Change</p>
          <p className={`text-sm font-medium ${priceChangeColor}`}>
            {token.priceChange24h > 0 ? "+" : ""}
            {token.priceChange24h.toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Volume 24h</p>
          <p className="text-sm font-medium">
            {token.volume24h > 0 ? formatNumber(token.volume24h) : "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Liquidity</p>
          <p className="text-sm font-medium">
            {token.liquidity > 0 ? formatNumber(token.liquidity) : "-"}
          </p>
        </div>
      </div>

      {/* Risk indicator */}
      <div className="mt-4 pt-3 border-t border-[#30363D]">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Risk Score</span>
          <div className="flex items-center gap-2">
            <div className="w-16 h-2 bg-[#21262D] rounded-full overflow-hidden">
              <div
                className={`h-full ${riskColor} transition-all`}
                style={{ width: `${token.riskScore || 50}%` }}
              />
            </div>
            <span className="text-xs text-gray-400">
              {token.riskScore || 50}
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 mt-3">
        <a
          href={`https://dexscreener.com/solana/${token.address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center text-xs py-2 bg-[#21262D] hover:bg-[#30363D] rounded-lg transition-colors"
        >
          DexScreener
        </a>
        <a
          href={`https://jup.ag/swap/SOL-${token.address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center text-xs py-2 bg-solana-purple/20 hover:bg-solana-purple/30 text-solana-purple rounded-lg transition-colors"
        >
          Trade
        </a>
      </div>
    </div>
  );
}
