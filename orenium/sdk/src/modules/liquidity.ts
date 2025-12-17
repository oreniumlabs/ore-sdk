import { OreniumClient } from "../client/OreniumClient";

export class LiquidityModule {
  private client: OreniumClient;

  constructor(client: OreniumClient) {
    this.client = client;
  }

  async apr(vaultId: string): Promise<number> {
    // stubbed APR calculation — in production uses on-chain metrics
    const vault = await this.client.vault.get(vaultId);
    return vault?.apr ?? 0;
  }

  async performance(vaultId: string): Promise<{ ytd: number; mtd: number }> {
    // deterministic mocked performance
    return { ytd: 0.12, mtd: 0.01 };
  }
}
