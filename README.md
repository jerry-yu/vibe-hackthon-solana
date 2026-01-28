# Solana Alpha Hunter

Real-time Solana blockchain trend analysis and new token detection tool.

Built for **Solana Hackathon 2024** - Alpha Hunter Tools Track

## Features

- **Trending Tokens** - Discover hottest tokens on Solana in real-time
- **New Launches** - Be first to spot new token launches
- **Risk Scoring** - AI-powered risk assessment for each token
- **Auto Refresh** - Live updates every 30 seconds
- **Quick Trade** - Direct links to DexScreener and Jupiter

## Tech Stack

- **Frontend**: Next.js 14 + React 18 + TypeScript
- **Styling**: TailwindCSS with Solana theme
- **Data**: DexScreener API (free, no key required)
- **Deployment**: Vercel ready

## Quick Start

```bash
# Install dependencies
cd alpha-hunter
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Project Structure

```
├── alpha-hunter/          # Next.js web application
│   ├── src/
│   │   ├── app/          # Pages and API routes
│   │   ├── components/   # React components
│   │   └── lib/          # API utilities
│   └── package.json
│
└── solana-alpha/          # Claude Code skill
    ├── SKILL.md          # Skill definition
    ├── scripts/          # Analysis scripts
    └── references/       # API docs
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/trending` | Get trending tokens |
| `GET /api/launches` | Get new token launches |

## Screenshots

Coming soon...

## License

MIT
