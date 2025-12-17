import { Transaction, TransactionInstruction, PublicKey } from "@solana/web3.js";

export function buildTransaction(instructions: TransactionInstruction[], feePayer?: PublicKey): Transaction {
  const tx = new Transaction();
  instructions.forEach((ix) => tx.add(ix));
  if (feePayer) tx.feePayer = feePayer;
  return tx;
}
