# Orenium SDK

Production-grade TypeScript SDK for the Orenium Protocol (single-asset liquidity on Solana).

Installation

```bash
npm install @orenium/sdk
# or
yarn add @orenium/sdk
```

Quick Start

```ts
import { OreniumClient } from "@orenium/sdk";

const orenium = new OreniumClient({
  cluster: "mainnet-beta",
  rpcUrl: "https://api.mainnet-beta.solana.com",
  wallet: myKeypair
});

const vaults = await orenium.vault.list();

await orenium.vault.deposit({ vaultId: "USDC", amount: 1_000_000 });
await orenium.swap.execute({ from: "USDC", to: "SOL", amount: 500_000 });
```

Core Concepts

- `OreniumClient`: stateless client factory with immutable config.
- `vault`, `swap`, `liquidity`, `oracle`, `staking`: functional modules.
- Transactions are built explicitly and signed by a provided wallet.

API Reference

See `src/` for typed definitions and implementations.

Security & Network

- Avoid exposing raw private keys.
- Supports `devnet` and `mainnet-beta` clusters.

Examples

See `examples/` for deposit, swap, withdraw usage.

Testing

Run unit tests with:

# Orenium SDK

Production-grade TypeScript SDK for the Orenium Protocol — an intelligent single-asset liquidity layer on Solana.

This SDK is designed for backend services, web apps, bots, and dApps. It provides strongly-typed APIs, deterministic behavior for tests, and production-safe defaults. The client is stateless and immutable; transaction construction is explicit and signing is always performed by the caller's wallet.

Table of contents
- Quick Installation
- Configuration
- Quick Start
- Core Concepts
- API Reference (summary)
- Examples
- Error Handling
- Security Considerations
- Network Support
- Development & Testing
- License

---

## Quick Installation

Install from npm:

```bash
npm install @orenium/sdk
# or
yarn add @orenium/sdk
```

## Configuration

You may configure the SDK via the `OreniumClient` constructor. Environment variables are provided for convenience in `.env.example`:

- `ORENIUM_RPC_URL` — RPC endpoint (e.g. `https://api.mainnet-beta.solana.com`).
- `ORENIUM_PROGRAM_ID` — optional on-chain program ID.
- `ORENIUM_ORACLE_PROGRAM_ID` — optional oracle program ID.

Recommended: pass values into `OreniumClient` directly to keep clients immutable and testable.

## Quick Start

```ts
import { OreniumClient } from "@orenium/sdk";
import { Keypair } from "@solana/web3.js";

const wallet = Keypair.generate();

const client = new OreniumClient({
  cluster: "devnet",
  rpcUrl: process.env.ORENIUM_RPC_URL ?? "https://api.devnet.solana.com",
  wallet
});

const vaults = await client.vault.list();
console.log(vaults);

// Deposit (single-asset)
await client.vault.deposit({ vaultId: "USDC", amount: 1_000_000 });

// Swap with oracle pricing
const quote = await client.swap.quote({ from: "USDC", to: "SOL", amount: 500_000 });
await client.swap.execute({ from: "USDC", to: "SOL", amount: 500_000, minAmountOut: quote.amountOut });
```

## Core Concepts

- **Stateless client**: `OreniumClient` instances are immutable. Create a new client per config/environment.
- **Explicit signing**: the SDK builds transactions; signing and submission require a wallet (Keypair).
- **Single-asset vaults**: deposits are single-asset only — designed to avoid impermanent loss.
- **Oracle aggregation**: pricing uses multiple sources with fallback logic and deterministic behavior for tests.
- **Production-safe defaults**: conservative slippage, confirmed RPC commitment, and explicit error types.

---

## API Reference (summary)

All types are exported from `src/types` and the package entry point.

- `new OreniumClient(config: OreniumClientConfig)`
  - `config.cluster`: `devnet | mainnet-beta | string`
  - `config.rpcUrl`: string (required)
  - `config.wallet`: optional `Keypair` for signing

- `client.vault`
  - `list(): Promise<VaultInfo[]>` — list available vaults
  - `get(vaultId: string): Promise<VaultInfo | undefined>` — get metadata
  - `deposit(params: { vaultId: string; amount: number }): Promise<{ tx; signature?: string }>` — build + optionally send deposit transaction
  - `withdraw(params: { vaultId: string; amount: number }): Promise<{ tx; signature?: string }>` — build + optionally send withdraw transaction

- `client.swap`
  - `quote(params: { from: string; to: string; amount: number; slippageBps?: number }): Promise<SwapQuote>` — oracle-priced quote
  - `execute(params: { from: string; to: string; amount: number; minAmountOut?: number }): Promise<{ tx; signature?: string }>` — build + optionally send swap transaction

- `client.liquidity`
  - `apr(vaultId: string): Promise<number>` — current APR (computed from on-chain metrics in production)
  - `performance(vaultId: string): Promise<{ ytd:number; mtd:number }>` — performance metrics

- `client.oracle`
  - `price(symbol: string): Promise<number>` — aggregated price with fallback
  - `sources(symbol: string): Promise<string[]>` — list of oracle sources

Refer to the code in `src/modules` for exact signatures and types.

---

## Examples

The `examples/` directory contains small scripts demonstrating deposit, swap and withdraw flows. They show how to create a client, build transactions, and (optionally) send them when a wallet is provided.

Paths:
- `examples/deposit.ts`
- `examples/swap.ts`
- `examples/withdraw.ts`

## Error Handling

The SDK exposes a typed error class `OreniumError` and well-known error codes to programmatically react to failure conditions. Example codes include:

- `INSUFFICIENT_BALANCE`
- `RPC_ERROR`
- `VALIDATION_ERROR`

All public methods throw `OreniumError` (or underlying exceptions) on failure — catch them and handle by code when possible:

```ts
try {
  await client.vault.deposit({ vaultId: "USDC", amount: 100 });
} catch (err) {
  if (err instanceof OreniumError && err.code === "INSUFFICIENT_BALANCE") {
    // handle low balance
  }
  throw err;
}
```

---

## Security Considerations

- Do **not** commit or expose private keys. Use secure vaults/HSMs in production.
- Prefer read-only RPC endpoints for non-transactional workflows.
- Validate all inputs on the server side before building transactions.
- Keep RPC endpoints and program IDs pinned to known-good values to avoid man-in-the-middle or mis-routing attacks.

## Network Support

Supported networks:
- `devnet` — for local and integration testing
- `mainnet-beta` — production

The SDK is network-agnostic; supply `rpcUrl` and program IDs appropriate for the target network.

## Development & Testing

Development commands:

```bash
cd orenium/sdk
npm install
npm run build   # compile TypeScript
npm test        # run unit tests (vitest)
```

Tests are deterministic and use mocked/fallback behaviors for RPC and oracle calls where possible. Expand tests in `tests/` and mock `rpc.connection` for larger suites.

## Contributing

Contributions are welcome. Please open issues or pull requests with clear descriptions and tests for new behavior. Follow semantic versioning for public API changes.

## License

MIT — see `LICENSE`.

## Internal Positioning

The Orenium SDK is the primary integration layer for developers building on top of the Orenium liquidity infrastructure. It aims to be minimal, auditable, and safe for production integration.
