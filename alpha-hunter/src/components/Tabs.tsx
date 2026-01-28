"use client";

interface TabsProps {
  activeTab: "trending" | "launches";
  onTabChange: (tab: "trending" | "launches") => void;
}

export function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex gap-1 p-1 bg-[#161B22] rounded-xl border border-[#30363D] w-fit">
      <button
        onClick={() => onTabChange("trending")}
        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
          activeTab === "trending"
            ? "bg-solana-purple text-white glow-purple"
            : "text-gray-400 hover:text-white hover:bg-[#21262D]"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
          Trending
        </span>
      </button>
      <button
        onClick={() => onTabChange("launches")}
        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
          activeTab === "launches"
            ? "bg-solana-green text-black glow-green"
            : "text-gray-400 hover:text-white hover:bg-[#21262D]"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          New Launches
        </span>
      </button>
    </div>
  );
}
