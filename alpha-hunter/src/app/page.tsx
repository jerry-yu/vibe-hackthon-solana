"use client";

import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Tabs } from "@/components/Tabs";
import { TokenCard } from "@/components/TokenCard";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/States";
import { Token } from "@/lib/solana-api";

interface ApiResponse {
  success: boolean;
  data: Token[];
  timestamp: string;
  error?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"trending" | "launches">("trending");
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const endpoint = activeTab === "trending" ? "/api/trending" : "/api/launches";
      const res = await fetch(endpoint);
      const data: ApiResponse = await res.json();

      if (data.success) {
        setTokens(data.data);
        setLastUpdate(data.timestamp);
      } else {
        setError(data.error || "Failed to fetch data");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  // Initial fetch and tab change
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <div className="min-h-screen">
      <Header lastUpdate={lastUpdate} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Title section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">
            {activeTab === "trending" ? "Trending Tokens" : "New Launches"}
          </h2>
          <p className="text-gray-400">
            {activeTab === "trending"
              ? "Discover the hottest tokens on Solana right now"
              : "Be the first to spot new token launches"}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Total Tokens</p>
            <p className="text-2xl font-bold gradient-text">{tokens.length}</p>
          </div>
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Avg Risk Score</p>
            <p className="text-2xl font-bold text-yellow-400">
              {tokens.length > 0
                ? Math.round(
                    tokens.reduce((sum, t) => sum + (t.riskScore || 50), 0) /
                      tokens.length
                  )
                : "-"}
            </p>
          </div>
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">Low Risk</p>
            <p className="text-2xl font-bold text-solana-green">
              {tokens.filter((t) => (t.riskScore || 50) < 40).length}
            </p>
          </div>
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">High Risk</p>
            <p className="text-2xl font-bold text-red-400">
              {tokens.filter((t) => (t.riskScore || 50) > 70).length}
            </p>
          </div>
        </div>

        {/* Token grid */}
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchData} />
        ) : tokens.length === 0 ? (
          <EmptyState
            message={
              activeTab === "trending"
                ? "No trending tokens found"
                : "No new launches detected"
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {tokens.map((token, index) => (
              <TokenCard
                key={token.address || index}
                token={token}
                rank={activeTab === "trending" ? index + 1 : undefined}
                isNew={activeTab === "launches"}
              />
            ))}
          </div>
        )}

        {/* Refresh button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-[#161B22] hover:bg-[#21262D] border border-[#30363D] rounded-xl transition-colors disabled:opacity-50"
          >
            <svg
              className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            {loading ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#30363D] mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Solana Alpha Hunter - Built for Solana Hackathon 2024</p>
          <p className="mt-2 text-xs">
            Data from DexScreener. DYOR - Not financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
