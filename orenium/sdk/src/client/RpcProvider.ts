import { Connection } from "@solana/web3.js";

export type RpcConfig = {
  rpcUrl: string;
  commitment?: "processed" | "confirmed" | "finalized";
};

export class RpcProvider {
  private conn: Connection;

  constructor(config: RpcConfig) {
    this.conn = new Connection(config.rpcUrl, config.commitment ?? "confirmed");
  }

  get connection(): Connection {
    return this.conn;
  }
}
