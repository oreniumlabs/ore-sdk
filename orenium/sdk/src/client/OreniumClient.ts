import { Keypair, PublicKey } from "@solana/web3.js";
import { RpcProvider } from "./RpcProvider";
import { VaultModule } from "../modules/vault";
import { SwapModule } from "../modules/swap";
import { LiquidityModule } from "../modules/liquidity";
import { OracleModule } from "../modules/oracle";
import { StakingModule } from "../modules/staking";

export type OreniumClientConfig = {
  cluster: "devnet" | "mainnet-beta" | string;
  rpcUrl: string;
  wallet?: Keypair;
  programId?: string;
  oracleProgramId?: string;
};

export class OreniumClient {
  public readonly config: Readonly<OreniumClientConfig>;
  public readonly rpc: RpcProvider;
  public readonly vault: VaultModule;
  public readonly swap: SwapModule;
  public readonly liquidity: LiquidityModule;
  public readonly oracle: OracleModule;
  public readonly staking: StakingModule;

  constructor(config: OreniumClientConfig) {
    this.config = Object.freeze({ ...config });
    this.rpc = new RpcProvider({ rpcUrl: config.rpcUrl });

    // Modules are stateless and accept the client as context
    this.vault = new VaultModule(this);
    this.swap = new SwapModule(this);
    this.liquidity = new LiquidityModule(this);
    this.oracle = new OracleModule(this);
    this.staking = new StakingModule(this);
  }
}
