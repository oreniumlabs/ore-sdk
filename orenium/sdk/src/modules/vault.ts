import { OreniumClient } from "../client/OreniumClient";
import { VaultInfo, DepositParams, WithdrawParams } from "../types/vault";
import { z } from "zod";
import { buildTransaction } from "../utils/transaction";
import { Transaction } from "@solana/web3.js";
import { OreniumError, ERR } from "../utils/errors";

const depositSchema = z.object({ vaultId: z.string(), amount: z.number().min(1) });

export class VaultModule {
  private client: OreniumClient;

  private static VAULTS: VaultInfo[] = [
    { id: "USDC", symbol: "USDC", decimals: 6, name: "USDC Vault", apr: 0.06 },
    { id: "SOL", symbol: "SOL", decimals: 9, name: "SOL Vault", apr: 0.12 }
  ];

  constructor(client: OreniumClient) {
    this.client = client;
  }

  async list(): Promise<VaultInfo[]> {
    return VaultModule.VAULTS;
  }

  async get(vaultId: string): Promise<VaultInfo | undefined> {
    return VaultModule.VAULTS.find((v) => v.id === vaultId);
  }

  async deposit(params: DepositParams): Promise<{ tx: Transaction; signature?: string }> {
    const parsed = depositSchema.safeParse(params);
    if (!parsed.success) throw new OreniumError(ERR.VALIDATION_ERROR, parsed.error.message);

    const vault = await this.get(params.vaultId);
    if (!vault) throw new OreniumError(ERR.VALIDATION_ERROR, "UNKNOWN_VAULT");

    // Build a safe, minimal transaction placeholder for deposit.
    const tx = buildTransaction([], this.client.config.wallet?.publicKey);

    // If wallet provided, sign and send transaction explicitly
    if (this.client.config.wallet) {
      try {
        const signature = await this.client.rpc.connection.sendTransaction(tx, [this.client.config.wallet]);
        return { tx, signature };
      } catch (err: any) {
        throw new OreniumError(ERR.RPC_ERROR, String(err?.message ?? err));
      }
    }

    return { tx };
  }

  async withdraw(params: WithdrawParams): Promise<{ tx: Transaction; signature?: string }>
  {
    if (params.amount <= 0) throw new OreniumError(ERR.VALIDATION_ERROR, "INVALID_AMOUNT");

    const vault = await this.get(params.vaultId);
    if (!vault) throw new OreniumError(ERR.VALIDATION_ERROR, "UNKNOWN_VAULT");

    const tx = buildTransaction([], this.client.config.wallet?.publicKey);

    if (this.client.config.wallet) {
      try {
        const signature = await this.client.rpc.connection.sendTransaction(tx, [this.client.config.wallet]);
        return { tx, signature };
      } catch (err: any) {
        throw new OreniumError(ERR.RPC_ERROR, String(err?.message ?? err));
      }
    }

    return { tx };
  }
}
