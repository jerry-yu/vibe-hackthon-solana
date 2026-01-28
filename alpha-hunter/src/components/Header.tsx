"use client";

interface HeaderProps {
  lastUpdate?: string;
}

export function Header({ lastUpdate }: HeaderProps) {
  return (
    <header className="border-b border-[#30363D] bg-[#0D1117]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-solana-purple to-solana-green flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">Alpha Hunter</h1>
              <p className="text-xs text-gray-500">Solana Trend Radar</p>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-4">
            {/* Live indicator */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-solana-green rounded-full animate-pulse-green" />
              <span className="text-xs text-gray-400">Live</span>
            </div>

            {/* Last update */}
            {lastUpdate && (
              <div className="text-xs text-gray-500 hidden sm:block">
                Updated: {new Date(lastUpdate).toLocaleTimeString()}
              </div>
            )}

            {/* Chain badge */}
            <div className="flex items-center gap-1 px-3 py-1 bg-[#161B22] rounded-full border border-[#30363D]">
              <svg className="w-4 h-4" viewBox="0 0 128 128" fill="none">
                <circle cx="64" cy="64" r="64" fill="url(#solana-grad)" />
                <defs>
                  <linearGradient
                    id="solana-grad"
                    x1="0"
                    y1="0"
                    x2="128"
                    y2="128"
                  >
                    <stop stopColor="#9945FF" />
                    <stop offset="1" stopColor="#14F195" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-xs font-medium">Solana</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
