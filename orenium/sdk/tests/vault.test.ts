import { describe, it, expect } from "vitest";
import { OreniumClient } from "../src/client/OreniumClient";
import { Keypair } from "@solana/web3.js";

describe("Vault module", () => {
  it("lists vaults", async () => {
    const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com" });
    const vaults = await client.vault.list();
    expect(Array.isArray(vaults)).toBe(true);
    expect(vaults.length).toBeGreaterThan(0);
  });

  it("builds a deposit transaction when no wallet provided", async () => {
    const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com" });
    const res = await client.vault.deposit({ vaultId: "USDC", amount: 1000 });
    expect(res.tx).toBeDefined();
    expect(res.signature).toBeUndefined();
  });

  it("throws validation for invalid deposit", async () => {
    const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com" });
    await expect(client.vault.deposit({ vaultId: "USDC", amount: 0 })).rejects.toBeTruthy();
  });
});
