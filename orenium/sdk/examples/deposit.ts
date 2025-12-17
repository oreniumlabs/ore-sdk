import { OreniumClient } from "@orenium/sdk";
import { Keypair } from "@solana/web3.js";

async function main() {
  const wallet = Keypair.generate();
  const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com", wallet });

  const vaults = await client.vault.list();
  console.log("Vaults:", vaults);

  const res = await client.vault.deposit({ vaultId: "USDC", amount: 1000000 });
  console.log(res);
}

main().catch(console.error);
