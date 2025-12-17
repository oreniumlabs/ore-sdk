import axios from "axios";
import { OreniumClient } from "../client/OreniumClient";

export class OracleModule {
  private client: OreniumClient;

  constructor(client: OreniumClient) {
    this.client = client;
  }

  async sources(symbol: string): Promise<string[]> {
    // Return credible sources. In production this would inspect on-chain or registry.
    return ["coingecko", "premium-oracle"].map((s) => `${s}:${symbol}`);
  }

  async price(symbol: string): Promise<number> {
    // Try coingecko as primary, fallback to internal pricing stub.
    try {
      const res = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(symbol)}&vs_currencies=usd`);
      const key = Object.keys(res.data)[0];
      const price = res.data?.[key]?.usd;
      if (typeof price === "number") return price;
    } catch (e) {
      // ignore and fallback
    }

    // Deterministic fallback for offline/testing
    const fallback: Record<string, number> = { usdc: 1, sol: 20 };
    return fallback[symbol.toLowerCase()] ?? 0;
  }
}
