import { OreniumClient } from "@orenium/sdk";
import { Keypair } from "@solana/web3.js";

async function main() {
  const wallet = Keypair.generate();
  const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com", wallet });

  const res = await client.vault.withdraw({ vaultId: "USDC", amount: 100000 });
  console.log(res);
}

main().catch(console.error);
