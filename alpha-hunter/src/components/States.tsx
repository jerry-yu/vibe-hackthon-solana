"use client";

export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 animate-pulse"
        >
          <div className="flex items-start gap-3 mt-6">
            <div className="w-12 h-12 rounded-full bg-[#21262D]" />
            <div className="flex-1">
              <div className="h-4 bg-[#21262D] rounded w-3/4 mb-2" />
              <div className="h-3 bg-[#21262D] rounded w-1/2" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {[...Array(4)].map((_, j) => (
              <div key={j}>
                <div className="h-3 bg-[#21262D] rounded w-1/2 mb-1" />
                <div className="h-4 bg-[#21262D] rounded w-3/4" />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#30363D]">
            <div className="h-3 bg-[#21262D] rounded w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-[#161B22] flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      </div>
      <p className="text-gray-500">{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      <p className="text-red-400 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-[#21262D] hover:bg-[#30363D] rounded-lg text-sm transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
