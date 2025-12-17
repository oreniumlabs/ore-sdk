import { OreniumClient } from "@orenium/sdk";
import { Keypair } from "@solana/web3.js";

async function main() {
  const wallet = Keypair.generate();
  const client = new OreniumClient({ cluster: "devnet", rpcUrl: "https://api.devnet.solana.com", wallet });

  const quote = await client.swap.quote({ from: "USDC", to: "SOL", amount: 500000 });
  console.log("Quote:", quote);

  const res = await client.swap.execute({ from: "USDC", to: "SOL", amount: 500000, minAmountOut: quote.amountOut });
  console.log(res);
}

main().catch(console.error);
