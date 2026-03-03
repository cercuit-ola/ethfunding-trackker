# ethfunding-tracker
# ETH Funding Tracker

> A real-time Ethereum funding dashboard — track wallet contributions, campaign progress, and on-chain grant flows with no backend required made with love by Samuel Olaide.

[![TypeScript](https://img.shields.io/badge/TypeScript-97%25-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Tested-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

---

## Table of Contents

- [Overview](#overview)
- [The Problem It Solves](#the-problem-it-solves)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Running the App](#running-the-app)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Supported Networks](#supported-networks)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Licence](#licence)

---

## Overview

**ETH Funding Tracker** is a client-side Ethereum dashboard that gives donors, grant recipients, campaign operators, and DAO contributors a single place to monitor on-chain funding activity in real time. Users connect their wallet, paste any Ethereum address or smart contract, and immediately see inbound contributions, funding milestones, balance history, and transaction breakdowns — all pulled directly from the blockchain without a centralised server.

Because the app has no backend, every data point is sourced from the chain itself. There is nothing to trust except the ledger.

---

## The Problem It Solves

Ethereum-based funding — whether through crowdfunds, public goods grants, DAO treasuries, or direct wallet campaigns — produces transaction data that is entirely public but difficult to consume. Raw block explorers surface individual transactions with no campaign context, no progress visualisation, and no multi-address aggregation.

ETH Funding Tracker addresses this by:

- Aggregating inbound ETH and ERC-20 contributions across one or multiple addresses into a readable dashboard
- Visualising funding progress against configurable targets and milestones
- Providing a shareable campaign view that supporters can bookmark without signing up
- Working entirely client-side — no wallet custody, no data collection, no API keys exposed server-side

---

## Key Features

| Feature | Description |
|---|---|
| **Wallet Tracking** | Monitor any Ethereum address for inbound funding activity |
| **Campaign Progress** | Set a funding target and visualise progress in real time |
| **Multi-Address Support** | Aggregate contributions across multiple wallets or contracts |
| **Transaction Feed** | Live feed of contributions with sender, amount, timestamp, and tx hash |
| **ETH / ERC-20 Support** | Track native ETH alongside any ERC-20 token contributions |
| **Shareable Links** | Generate a public campaign URL to embed or share with donors |
| **No Sign-Up Required** | Connect a wallet to view — no account, email, or server session needed |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | TypeScript |
| Frontend Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Blockchain Data | ethers.js v6 / public RPC providers |
| Testing | Vitest |
| Linting | ESLint |

---

## Architecture

```
┌──────────────────────────────────────────────────────┐
│                    React Frontend                    │
│          (Vite · TypeScript · Tailwind CSS)          │
│                                                      │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │  Dashboard  │  │  Campaign    │  │   Wallet   │  │
│  │    View     │  │  Progress    │  │  Connect   │  │
│  └──────┬──────┘  └──────┬───────┘  └─────┬──────┘  │
└─────────┼────────────────┼────────────────┼──────────┘
          │                │                │
          ▼                ▼                ▼
┌──────────────────────────────────────────────────────┐
│                   ethers.js v6                       │
│         (BrowserProvider · Contract · utils)         │
└──────────────────────────┬───────────────────────────┘
                           │
              ┌────────────┴─────────────┐
              ▼                          ▼
   ┌─────────────────┐        ┌──────────────────────┐
   │  Public RPC     │        │   Browser Wallet     │
   │  (Infura /      │        │  (MetaMask / WalletC │
   │   Alchemy /     │        │   onnect / Coinbase) │
   │   Cloudflare)   │        └──────────────────────┘
   └─────────────────┘
              │
              ▼
   ┌─────────────────────────────────┐
   │        Ethereum Network         │
   │  (Mainnet · Sepolia · Polygon)  │
   └─────────────────────────────────┘
```

The app is entirely client-side. ethers.js connects to the blockchain either through the user's injected browser wallet (MetaMask, Coinbase Wallet) or through a configured public RPC endpoint. No data is written to or read from any application server.

---

## Prerequisites

Ensure the following are installed before proceeding:

- [Node.js ≥ 18](https://nodejs.org/en/download)
- [npm ≥ 9](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
- A browser wallet extension — [MetaMask](https://metamask.io/) recommended for local development

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/cercuit-ola/ethfunding-trackker.git
cd ethfunding-trackker
```

### 2. Install Dependencies

```bash
npm install
```

---

## Environment Configuration

Create a `.env` file at the project root by copying the provided template:

```bash
cp .env.example .env
```

Populate the following variables:

```env
# ── RPC Provider ──────────────────────────────────────────────
# Public endpoint used when no browser wallet is connected.
# Obtain a free key from https://www.infura.io/ or https://www.alchemy.com/
VITE_RPC_URL=https://mainnet.infura.io/v3/<your-infura-project-id>

# ── Chain Configuration ────────────────────────────────────────
# EIP-155 chain ID for the target network (1 = Mainnet, 11155111 = Sepolia)
VITE_DEFAULT_CHAIN_ID=1

# ── Optional: Etherscan API ────────────────────────────────────
# Enables enriched transaction history lookups.
# Obtain a free key at https://etherscan.io/apis
VITE_ETHERSCAN_API_KEY=<your-etherscan-api-key>
```

> **Security note:** All variables are prefixed `VITE_` and are intentionally bundled into the client build. Never place private keys or `secret` tier API credentials in this file. Use public-read-only API keys only.

---

## Running the App

Start the local development server with hot module replacement:

```bash
npm run dev
```

The app is available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Output is written to the `dist/` folder — a fully static bundle deployable to any CDN or static hosting provider.

Preview the production build locally before deploying:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Running Tests

This project uses [Vitest](https://vitest.dev/) as its test runner, configured via `vitest.config.ts`.

Run the full test suite:

```bash
npm run test
```

Run in watch mode during active development:

```bash
npm run test -- --watch
```

Generate a coverage report:

```bash
npm run test -- --coverage
```

---

## Project Structure

```
ethfunding-trackker/
│
├── public/                      # Static assets (favicon, OG images)
│
├── src/
│   ├── components/              # Reusable UI components (shadcn/ui + custom)
│   │   ├── CampaignCard/        # Funding progress card with target + raised
│   │   ├── ContributionFeed/    # Live transaction feed component
│   │   ├── WalletConnect/       # Wallet connection button and state
│   │   └── AddressInput/        # Address lookup input with ENS resolution
│   │
│   ├── pages/                   # Route-level page components
│   │   ├── Dashboard.tsx        # Main tracking dashboard
│   │   ├── Campaign.tsx         # Public shareable campaign view
│   │   └── NotFound.tsx         # 404 fallback
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useWallet.ts         # Wallet connection state management
│   │   ├── useFundingData.ts    # On-chain balance and contribution fetching
│   │   └── useEnsResolver.ts    # ENS name ↔ address resolution
│   │
│   ├── lib/                     # ethers.js client, utilities, formatters
│   ├── types/                   # Shared TypeScript type definitions
│   └── main.tsx                 # Application entry point
│
├── .env                         # Local environment variables (not committed)
├── .env.example                 # Environment variable template
├── components.json              # shadcn/ui component configuration
├── eslint.config.js             # ESLint rules
├── tailwind.config.ts           # Tailwind CSS theme configuration
├── tsconfig.json                # TypeScript compiler options
├── vite.config.ts               # Vite build configuration
├── vitest.config.ts             # Vitest test runner configuration
└── index.html                   # HTML entry point
```

---

## Supported Networks

| Network | Chain ID | Status |
|---|---|---|
| Ethereum Mainnet | `1` | ✅ Supported |
| Sepolia Testnet | `11155111` | ✅ Supported |
| Polygon (MATIC) | `137` | 🔜 Planned |
| Base | `8453` | 🔜 Planned |
| Optimism | `10` | 🔜 Planned |

To target a specific network, update `VITE_DEFAULT_CHAIN_ID` in your `.env` file and ensure your wallet or RPC endpoint is configured for the same chain.

---

## Roadmap

- [ ] ERC-20 token contribution tracking (USDC, DAI, WETH)
- [ ] ENS domain resolution for campaign addresses
- [ ] Multi-address aggregation dashboard
- [ ] Embeddable campaign progress widget (iframe-compatible)
- [ ] Polygon and Base network support
- [ ] CSV export of contribution history
- [ ] Optional on-chain campaign registry via smart contract

---

## Contributing

Contributions are welcome — bug fixes, new network integrations, and UI improvements especially.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature-name`
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, etc.
4. Ensure all tests pass: `npm run test`
5. Open a Pull Request against the `main` branch with a clear description of your changes.

Please add or update test coverage for any new functionality before submitting.

---

## Licence

[MIT](./LICENSE) — open to fork, adapt, and build upon freely.
