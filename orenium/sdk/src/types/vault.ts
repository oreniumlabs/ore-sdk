import { Symbol } from "./common";

export type VaultInfo = {
  id: string;
  symbol: Symbol;
  decimals: number;
  name: string;
  apr: number;
};

export type DepositParams = {
  vaultId: string;
  amount: number; // atomic units
};

export type WithdrawParams = {
  vaultId: string;
  amount: number; // atomic units
};
