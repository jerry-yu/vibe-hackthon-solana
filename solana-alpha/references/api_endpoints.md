# Solana Alpha - API Endpoints Reference

## Free APIs (No Key Required)

### DexScreener
Base URL: `https://api.dexscreener.com`

| Endpoint | Description |
|----------|-------------|
| `/latest/dex/tokens/{address}` | Get token info by address |
| `/latest/dex/pairs/solana/{pairAddress}` | Get pair info |
| `/latest/dex/search?q={query}` | Search tokens/pairs |
| `/token-boosts/top/v1` | Trending boosted tokens |
| `/token-profiles/latest/v1` | Recently updated profiles |

### Jupiter Aggregator
Base URL: `https://quote-api.jup.ag/v6`

| Endpoint | Description |
|----------|-------------|
| `/quote` | Get swap quote |
| `/tokens` | List all tokens |
| `/price?ids={mints}` | Get token prices |

### Solana FM
Base URL: `https://api.solana.fm`

| Endpoint | Description |
|----------|-------------|
| `/v1/tokens/{mint}` | Token metadata |
| `/v1/accounts/{address}` | Account info |

---

## APIs Requiring Keys

### Birdeye (Recommended)
Base URL: `https://public-api.birdeye.so`
Get API Key: https://birdeye.so/

| Endpoint | Description |
|----------|-------------|
| `/defi/tokenlist` | Token list with prices |
| `/defi/price?address={mint}` | Token price |
| `/defi/history_price` | Historical prices |
| `/defi/token_overview` | Token analytics |
| `/trader/gainers-losers` | Top movers |

Headers:
```
X-API-KEY: your_key
x-chain: solana
```

### Helius
Base URL: `https://api.helius.xyz/v0`
Get API Key: https://helius.xyz/

| Endpoint | Description |
|----------|-------------|
| `/addresses/{address}/transactions` | Address transactions |
| `/token-metadata` | Batch token metadata |
| `/webhooks` | Create webhooks for alerts |

Features:
- Enhanced transaction parsing
- NFT metadata
- Webhook notifications

### Shyft
Base URL: `https://api.shyft.to/sol/v1`
Get API Key: https://shyft.to/

| Endpoint | Description |
|----------|-------------|
| `/wallet/all_tokens` | Wallet token holdings |
| `/transaction/history` | Transaction history |
| `/token/get_info` | Token info |

---

## Social APIs

### Twitter/X API v2
Base URL: `https://api.twitter.com/2`
Docs: https://developer.twitter.com/

| Endpoint | Description |
|----------|-------------|
| `/tweets/search/recent` | Search recent tweets |
| `/tweets/counts/recent` | Tweet counts |
| `/users/by/username/{username}` | User lookup |

Query examples:
- `$SOL lang:en -is:retweet`
- `solana meme coin`
- `#Solana has:media`

### LunarCrush
Base URL: `https://lunarcrush.com/api/v3`
Social analytics for crypto

| Endpoint | Description |
|----------|-------------|
| `/coins/{symbol}/time-series` | Social metrics over time |
| `/coins/list` | All tracked coins |
| `/feeds` | Social feeds |

---

## Whale Tracking Resources

### Known Whale Wallets (Public)
```
# Major Market Makers
Jump Trading: Multiple wallets
Wintermute: Multiple wallets
Alameda (Historical): Various addresses

# Protocol Treasuries
Jupiter: JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN
Marinade: MndnmGRSsmWD5i6rE2wMVTRYnBGPSvKQmWXXHHPphLy
```

### Tracking Tools
- Solscan: https://solscan.io/
- SolanaFM: https://solana.fm/
- Step Finance: https://app.step.finance/

---

## Rate Limits

| API | Free Tier | Notes |
|-----|-----------|-------|
| DexScreener | 300/min | No key needed |
| Jupiter | 600/min | No key needed |
| Birdeye | 100/min | Free tier |
| Helius | 50/sec | Free tier with limits |
| Twitter | 450/15min | Basic tier |
