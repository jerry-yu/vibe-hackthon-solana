# Risk Scoring Methodology

## Token Risk Assessment

### Risk Levels
- **LOW** (0-30): Established tokens, high liquidity, long history
- **MEDIUM** (31-60): Growing tokens, moderate liquidity
- **HIGH** (61-80): New tokens, low liquidity, limited history
- **CRITICAL** (81-100): Red flags detected, high rug probability

---

## Scoring Factors

### 1. Liquidity Score (0-25 points)
| Liquidity | Points | Risk |
|-----------|--------|------|
| >$1M | 0 | Low |
| $100K-$1M | 5 | Low |
| $10K-$100K | 15 | Medium |
| <$10K | 25 | High |

### 2. Token Age (0-20 points)
| Age | Points |
|-----|--------|
| >1 year | 0 |
| 3-12 months | 5 |
| 1-3 months | 10 |
| <1 month | 15 |
| <1 week | 20 |

### 3. Holder Distribution (0-25 points)
| Top 10 Holders % | Points |
|-----------------|--------|
| <30% | 0 |
| 30-50% | 10 |
| 50-70% | 18 |
| >70% | 25 |

### 4. Contract Flags (0-30 points)
| Flag | Points |
|------|--------|
| Mint authority enabled | +10 |
| Freeze authority enabled | +10 |
| No verified source | +5 |
| Suspicious transfer fee | +15 |
| Honeypot pattern detected | +30 |

---

## Red Flags Checklist

### Immediate Warning Signs
- [ ] Mint authority not revoked
- [ ] Freeze authority active
- [ ] Top wallet holds >50%
- [ ] No social media presence
- [ ] Copied token name/symbol
- [ ] Dev wallet dumping
- [ ] Fake volume (wash trading)

### Social Red Flags
- [ ] Anonymous team
- [ ] No website or broken links
- [ ] Paid promotion only
- [ ] Fake follower patterns
- [ ] No community engagement

---

## Signal Scoring

### Bullish Signals (+)
| Signal | Weight |
|--------|--------|
| Whale accumulation | +20 |
| Volume spike (organic) | +15 |
| Holder growth >10%/day | +10 |
| Positive sentiment score | +10 |
| Major CEX listing news | +25 |

### Bearish Signals (-)
| Signal | Weight |
|--------|--------|
| Whale distribution | -20 |
| Declining holders | -15 |
| Dev wallet selling | -25 |
| Negative sentiment | -10 |
| Similar token rugged | -30 |

---

## Composite Score Formula

```
Risk Score = Liquidity + Age + Distribution + Contracts
Alpha Score = Base(50) + Bullish_Signals - Bearish_Signals

Final Rating:
- Risk < 30 AND Alpha > 70: STRONG BUY SIGNAL
- Risk < 50 AND Alpha > 50: MODERATE OPPORTUNITY
- Risk > 50 OR Alpha < 30: CAUTION
- Risk > 70: AVOID
```

---

## Whale Classification

### By Holdings Value
| Tier | Holdings | Label |
|------|----------|-------|
| Mega | >$10M | Institutional |
| Large | $1M-$10M | Whale |
| Medium | $100K-$1M | Dolphin |
| Small | $10K-$100K | Shark |

### By Behavior
- **Accumulator**: Steady buying, no selling
- **Trader**: Frequent buy/sell
- **Holder**: Long-term, rare transactions
- **Dumper**: Large sells after pumps
