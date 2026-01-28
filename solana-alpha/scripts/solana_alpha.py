#!/usr/bin/env python3
"""
Solana Alpha Hunter - Analyze hot trends on Solana blockchain
"""

import argparse
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from typing import Optional

try:
    import httpx
except ImportError:
    print("Installing required package: httpx")
    os.system(f"{sys.executable} -m pip install httpx")
    import httpx


class SolanaAlphaHunter:
    """Main class for Solana trend analysis"""

    def __init__(self):
        self.birdeye_key = os.getenv("BIRDEYE_API_KEY", "")
        self.helius_key = os.getenv("HELIUS_API_KEY", "")

        # API endpoints
        self.birdeye_base = "https://public-api.birdeye.so"
        self.dexscreener_base = "https://api.dexscreener.com/latest"
        self.helius_base = "https://api.helius.xyz/v0"

    def _get_headers(self, api: str = "birdeye") -> dict:
        """Get API headers"""
        if api == "birdeye":
            return {
                "X-API-KEY": self.birdeye_key,
                "x-chain": "solana"
            }
        return {}

    def get_trending_tokens(self, limit: int = 20) -> dict:
        """Get trending tokens on Solana"""
        print(f"[*] Fetching top {limit} trending tokens...")

        # Use DexScreener (no API key required)
        url = f"{self.dexscreener_base}/dex/tokens/solana"

        try:
            # Fallback: use DexScreener trending
            url = "https://api.dexscreener.com/token-boosts/top/v1"
            with httpx.Client(timeout=30) as client:
                resp = client.get(url)
                if resp.status_code == 200:
                    data = resp.json()
                    # Filter Solana tokens
                    solana_tokens = [
                        t for t in data
                        if t.get("chainId") == "solana"
                    ][:limit]
                    return {
                        "category": "trending",
                        "count": len(solana_tokens),
                        "tokens": solana_tokens
                    }
        except Exception as e:
            print(f"[!] Error fetching trending: {e}")

        return {"category": "trending", "count": 0, "tokens": [], "error": "API unavailable"}

    def get_new_launches(self, hours: int = 24, limit: int = 20) -> dict:
        """Get newly launched tokens"""
        print(f"[*] Fetching new token launches (last {hours}h)...")

        url = "https://api.dexscreener.com/token-profiles/latest/v1"

        try:
            with httpx.Client(timeout=30) as client:
                resp = client.get(url)
                if resp.status_code == 200:
                    data = resp.json()
                    solana_launches = [
                        t for t in data
                        if t.get("chainId") == "solana"
                    ][:limit]
                    return {
                        "category": "new_launches",
                        "count": len(solana_launches),
                        "tokens": solana_launches
                    }
        except Exception as e:
            print(f"[!] Error fetching launches: {e}")

        return {"category": "new_launches", "count": 0, "tokens": []}

    def get_dex_volume(self) -> dict:
        """Get DEX volume analysis"""
        print("[*] Analyzing DEX volumes...")

        # Top Solana DEXes to track
        dexes = ["raydium", "orca", "jupiter"]
        results = []

        for dex in dexes:
            url = f"https://api.dexscreener.com/latest/dex/search?q={dex}"
            try:
                with httpx.Client(timeout=30) as client:
                    resp = client.get(url)
                    if resp.status_code == 200:
                        data = resp.json()
                        pairs = data.get("pairs", [])
                        solana_pairs = [p for p in pairs if p.get("chainId") == "solana"][:10]

                        total_volume = sum(
                            float(p.get("volume", {}).get("h24", 0) or 0)
                            for p in solana_pairs
                        )
                        results.append({
                            "dex": dex,
                            "top_pairs": len(solana_pairs),
                            "sample_volume_24h": total_volume
                        })
            except Exception as e:
                print(f"[!] Error fetching {dex}: {e}")

        return {
            "category": "dex_volume",
            "dexes": results
        }

    def get_whale_movements(self, min_value_usd: int = 100000) -> dict:
        """Track whale wallet movements (requires Helius API)"""
        print(f"[*] Tracking whale movements (>${min_value_usd:,})...")

        if not self.helius_key:
            return {
                "category": "whales",
                "status": "api_key_required",
                "message": "Set HELIUS_API_KEY to enable whale tracking",
                "known_whales": [
                    {"name": "Jump Trading", "note": "Major market maker"},
                    {"name": "Alameda Wallets", "note": "Historical reference"},
                    {"name": "Wintermute", "note": "Active trading firm"},
                ]
            }

        # With API key, fetch recent large transactions
        url = f"{self.helius_base}/addresses/transactions"
        # Implementation would go here with actual API calls

        return {"category": "whales", "movements": []}

    def get_social_sentiment(self, query: str = "solana") -> dict:
        """Analyze social sentiment (Twitter trends)"""
        print(f"[*] Analyzing social sentiment for: {query}")

        # Note: Twitter API requires authentication
        # This provides a framework for sentiment analysis

        return {
            "category": "social",
            "status": "framework_ready",
            "message": "Set TWITTER_BEARER_TOKEN for live sentiment",
            "suggested_queries": [
                "$SOL",
                "solana meme coin",
                "solana airdrop",
                "jupiter solana",
                "raydium",
            ],
            "trending_tags": [
                "#Solana",
                "#SOL",
                "#SolanaNFT",
                "#DeFi",
            ]
        }

    def generate_report(self, category: Optional[str] = None) -> dict:
        """Generate comprehensive alpha report"""
        report = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "chain": "solana",
            "sections": {}
        }

        categories = {
            "trending": self.get_trending_tokens,
            "launches": self.get_new_launches,
            "dex": self.get_dex_volume,
            "whales": self.get_whale_movements,
            "social": self.get_social_sentiment,
        }

        if category and category in categories:
            report["sections"][category] = categories[category]()
        elif category == "full" or category is None:
            for name, func in categories.items():
                report["sections"][name] = func()
        else:
            print(f"[!] Unknown category: {category}")
            print(f"    Available: {', '.join(categories.keys())}, full")
            return {}

        return report


def main():
    parser = argparse.ArgumentParser(
        description="Solana Alpha Hunter - Find hot trends on Solana"
    )
    parser.add_argument(
        "--category", "-c",
        choices=["trending", "launches", "dex", "whales", "social", "full"],
        default="full",
        help="Analysis category (default: full)"
    )
    parser.add_argument(
        "--report", "-r",
        choices=["full", "summary"],
        default="full",
        help="Report type"
    )
    parser.add_argument(
        "--output", "-o",
        help="Output file path (default: stdout)"
    )
    parser.add_argument(
        "--format", "-f",
        choices=["json", "text"],
        default="json",
        help="Output format"
    )

    args = parser.parse_args()

    hunter = SolanaAlphaHunter()
    report = hunter.generate_report(args.category)

    if args.format == "json":
        output = json.dumps(report, indent=2, ensure_ascii=False)
    else:
        # Simple text format
        lines = [f"=== Solana Alpha Report ===", f"Time: {report.get('timestamp', 'N/A')}", ""]
        for section, data in report.get("sections", {}).items():
            lines.append(f"--- {section.upper()} ---")
            lines.append(json.dumps(data, indent=2, ensure_ascii=False))
            lines.append("")
        output = "\n".join(lines)

    if args.output:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(output)
        print(f"[+] Report saved to: {args.output}")
    else:
        print(output)


if __name__ == "__main__":
    main()
