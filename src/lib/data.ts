export type RfpStatus = "open" | "closing_soon" | "closed";
export type RfpCategory = "developer_tooling" | "infrastructure" | "community_growth" | "daos_governance" | "defi" | "privacy_zk";
export type RfpEcosystem = "ethereum_l1" | "layer_2" | "cross_chain";

export interface Rfp {
  id: string;
  title: string;
  funder: string;
  verified: boolean;
  category: RfpCategory;
  ecosystem: RfpEcosystem;
  status: RfpStatus;
  budget: string;
  deadline: string;
  tags: string[];
  description: string;
  requirements: string[];
  eligibility: string[];
  resources: { label: string; url: string }[];
  link: string;
  createdAt: string;
  budgetNum: number;
}

export const CATEGORY_META: Record<RfpCategory, { label: string; color: string }> = {
  developer_tooling: { label: "Developer Tooling", color: "border-l-primary" },
  infrastructure: { label: "Infrastructure", color: "border-l-[hsl(185,80%,40%)]" },
  community_growth: { label: "Community Growth", color: "border-l-success" },
  daos_governance: { label: "DAOs/Governance", color: "border-l-[hsl(270,60%,55%)]" },
  defi: { label: "DeFi", color: "border-l-accent" },
  privacy_zk: { label: "Privacy/ZK", color: "border-l-[hsl(200,70%,50%)]" },
};

export const ECOSYSTEM_META: Record<RfpEcosystem, string> = {
  ethereum_l1: "Ethereum L1",
  layer_2: "Layer 2",
  cross_chain: "Cross-chain",
};

export const FUNDER_LIST = [
  "Ethereum Foundation",
  "Gitcoin",
  "Optimism RPGF",
  "Uniswap Foundation",
  "Arbitrum DAO",
  "ENS DAO",
] as const;

export const MOCK_RFPS: Rfp[] = [
  {
    id: "esp-zk-001",
    title: "ZK-SNARK Prover Optimization for Client-Side Verification",
    funder: "Ethereum Foundation",
    verified: true,
    category: "privacy_zk",
    ecosystem: "ethereum_l1",
    status: "open",
    budget: "$50,000–$120,000",
    budgetNum: 120000,
    deadline: "2026-06-30",
    tags: ["ZK", "Cryptography", "Performance"],
    description: "The Ethereum Foundation Ecosystem Support Program seeks teams to build optimized ZK-SNARK provers that enable practical client-side proof generation in browser and mobile environments. The goal is to reduce proving times for standard circuits by at least 10x compared to current implementations, enabling new classes of privacy-preserving dApps. This grant covers research, implementation, benchmarking, and documentation of the optimized prover with integration guides for popular frontend frameworks.",
    requirements: [
      "Working prototype demonstrating at least 10x proving time reduction",
      "Browser-compatible WASM build with <2MB bundle size",
      "Comprehensive benchmarks across target circuits (Poseidon, EdDSA, Merkle)",
      "Integration examples for React and vanilla JS",
      "Open-source under MIT or Apache 2.0 license",
    ],
    eligibility: [
      "Open to individuals and teams worldwide",
      "Prior experience with ZK proof systems required",
      "Must not have active ESP grant for overlapping scope",
    ],
    resources: [
      { label: "ESP Grants Portal", url: "https://esp.ethereum.foundation" },
      { label: "Wishlist Reference", url: "https://esp.ethereum.foundation/wishlist" },
    ],
    link: "https://esp.ethereum.foundation/apply",
    createdAt: "2026-02-15",
  },
  {
    id: "gitcoin-gg22-002",
    title: "Open Source Developer Tooling for ERC-4337 Account Abstraction",
    funder: "Gitcoin",
    verified: true,
    category: "developer_tooling",
    ecosystem: "layer_2",
    status: "open",
    budget: "$25,000–$75,000",
    budgetNum: 75000,
    deadline: "2026-05-15",
    tags: ["ERC-4337", "SDK", "Open Source"],
    description: "Gitcoin's GG22 round is funding open-source SDKs and developer tools that lower the barrier to integrating ERC-4337 Account Abstraction. Priority areas include bundler client libraries, paymaster integration kits, session key management frameworks, and testing utilities. Projects should target TypeScript/JavaScript ecosystems and provide comprehensive documentation with real-world usage examples.",
    requirements: [
      "TypeScript SDK with full type safety and tree-shakeable exports",
      "Support for at least 3 bundler implementations (Stackup, Pimlico, Alchemy)",
      "Built-in paymaster abstraction layer",
      "Test suite with >80% coverage",
      "Published to npm with semantic versioning",
    ],
    eligibility: [
      "Must be open-source from day one (MIT license preferred)",
      "Individuals and teams of up to 5 members",
      "Previous Gitcoin grant recipients eligible",
    ],
    resources: [
      { label: "GG22 Round Details", url: "https://grants.gitcoin.co" },
      { label: "ERC-4337 Spec", url: "https://eips.ethereum.org/EIPS/eip-4337" },
    ],
    link: "https://grants.gitcoin.co/apply",
    createdAt: "2026-02-20",
  },
  {
    id: "arb-dao-003",
    title: "Arbitrum DAO Governance Analytics & Delegate Dashboard",
    funder: "Arbitrum DAO",
    verified: true,
    category: "daos_governance",
    ecosystem: "layer_2",
    status: "closing_soon",
    budget: "$40,000–$80,000",
    budgetNum: 80000,
    deadline: "2026-03-20",
    tags: ["Governance", "Analytics", "Dashboard"],
    description: "Arbitrum DAO seeks proposals for a comprehensive governance analytics platform that provides real-time insights into proposal voting patterns, delegate activity, treasury flows, and participation metrics. The platform should serve both delegates seeking to make informed decisions and community members tracking governance health. Emphasis on data accuracy, intuitive UX, and actionable insights over raw data dumps.",
    requirements: [
      "Real-time indexing of on-chain governance events (Tally + Snapshot)",
      "Delegate profile pages with voting history and power analysis",
      "Proposal comparison tools with impact simulation",
      "Treasury tracking with historical flow visualization",
      "Mobile-responsive design with sub-2s page loads",
    ],
    eligibility: [
      "Must have prior experience building governance or analytics tools",
      "Team must include at least one frontend and one data engineer",
      "Arbitrum ecosystem contributors preferred",
    ],
    resources: [
      { label: "Arbitrum DAO Forum", url: "https://forum.arbitrum.foundation" },
      { label: "Governance Docs", url: "https://docs.arbitrum.foundation/dao" },
    ],
    link: "https://forum.arbitrum.foundation/proposals",
    createdAt: "2026-01-10",
  },
  {
    id: "uni-004",
    title: "Uniswap V4 Hooks Marketplace & Discovery Platform",
    funder: "Uniswap Foundation",
    verified: true,
    category: "defi",
    ecosystem: "ethereum_l1",
    status: "open",
    budget: "$60,000–$100,000",
    budgetNum: 100000,
    deadline: "2026-07-01",
    tags: ["DeFi", "Uniswap V4", "Hooks"],
    description: "The Uniswap Foundation is funding the development of a hooks marketplace — a curated platform where developers can discover, audit, and deploy custom Uniswap V4 hooks. The platform should include automated security scoring, gas profiling, composability analysis, and one-click deployment flows. Goal is to accelerate the hooks ecosystem by making high-quality hooks easily discoverable and trustworthy.",
    requirements: [
      "Searchable registry with category taxonomy and verified badges",
      "Automated static analysis and gas profiling for submitted hooks",
      "Integration with Foundry for local testing before deployment",
      "Composability checker for hook combinations",
      "REST API for third-party integrations",
    ],
    eligibility: [
      "Open to all developers and teams",
      "Solidity and full-stack development experience required",
      "Must demonstrate understanding of Uniswap V4 architecture",
    ],
    resources: [
      { label: "Uniswap Foundation Grants", url: "https://www.uniswapfoundation.org/grants" },
      { label: "V4 Documentation", url: "https://docs.uniswap.org/contracts/v4" },
    ],
    link: "https://www.uniswapfoundation.org/apply",
    createdAt: "2026-03-01",
  },
  {
    id: "gitcoin-infra-005",
    title: "Decentralized RPC Infrastructure Monitoring & Failover System",
    funder: "Gitcoin",
    verified: true,
    category: "infrastructure",
    ecosystem: "cross_chain",
    status: "open",
    budget: "$30,000–$55,000",
    budgetNum: 55000,
    deadline: "2026-05-30",
    tags: ["RPC", "Infrastructure", "Monitoring"],
    description: "Build an open-source monitoring and intelligent failover system for decentralized RPC providers. The system should track latency, uptime, data consistency, and cost across multiple providers (Infura, Alchemy, Ankr, dRPC, Pokt) and automatically route requests to the optimal endpoint. Includes a public dashboard showing provider health and a lightweight client SDK.",
    requirements: [
      "Multi-provider health monitoring with configurable alerting",
      "Intelligent request routing with latency-aware load balancing",
      "Public status dashboard with historical uptime data",
      "Client SDK for JavaScript/TypeScript with <5KB gzip size",
      "Support for Ethereum, Arbitrum, Optimism, and Polygon",
    ],
    eligibility: [
      "Open to individuals and teams",
      "Infrastructure or DevOps background preferred",
      "Must commit to 6 months of post-grant maintenance",
    ],
    resources: [
      { label: "Gitcoin Infra Round", url: "https://grants.gitcoin.co" },
      { label: "Provider Comparison Data", url: "https://ethereumnodes.com" },
    ],
    link: "https://grants.gitcoin.co/apply",
    createdAt: "2026-02-25",
  },
  {
    id: "esp-community-006",
    title: "Ethereum Developer Onboarding Program for Emerging Markets",
    funder: "Ethereum Foundation",
    verified: true,
    category: "community_growth",
    ecosystem: "ethereum_l1",
    status: "closing_soon",
    budget: "$15,000–$40,000",
    budgetNum: 40000,
    deadline: "2026-03-25",
    tags: ["Education", "Community", "Global"],
    description: "The ESP is seeking proposals for structured developer onboarding programs targeting emerging markets in Southeast Asia, Africa, and Latin America. Programs should combine online curriculum with local in-person workshops, mentorship from experienced Ethereum developers, and a capstone project. Emphasis on creating sustainable local communities that continue growing after the program ends.",
    requirements: [
      "Structured 12-week curriculum covering Solidity, testing, and deployment",
      "Minimum 3 in-person workshops in target regions",
      "Mentorship matching with experienced Ethereum developers",
      "Capstone project with deployment to testnet",
      "Post-program community sustainability plan",
    ],
    eligibility: [
      "Organizations or individuals with community building experience",
      "Must have local presence or partnerships in target regions",
      "Prior education program delivery experience preferred",
    ],
    resources: [
      { label: "ESP Application", url: "https://esp.ethereum.foundation" },
      { label: "Devcon Scholars Program", url: "https://devcon.org/scholars" },
    ],
    link: "https://esp.ethereum.foundation/apply",
    createdAt: "2026-01-20",
  },
];

export const CATEGORIES: { value: RfpCategory; label: string }[] = Object.entries(CATEGORY_META).map(([value, meta]) => ({ value: value as RfpCategory, label: meta.label }));

export const ECOSYSTEMS: { value: RfpEcosystem; label: string }[] = Object.entries(ECOSYSTEM_META).map(([value, label]) => ({ value: value as RfpEcosystem, label: label as string }));

export const STATUSES: { value: RfpStatus; label: string; count: number }[] = [
  { value: "open", label: "Open", count: 14 },
  { value: "closing_soon", label: "Closing Soon", count: 5 },
  { value: "closed", label: "Closed", count: 38 },
];

export const FUNDERS_WITH_COUNTS = [
  { name: "Ethereum Foundation", count: 6 },
  { name: "Gitcoin", count: 11 },
  { name: "Optimism RPGF", count: 4 },
  { name: "Uniswap Foundation", count: 3 },
  { name: "Arbitrum DAO", count: 5 },
  { name: "ENS DAO", count: 2 },
];
