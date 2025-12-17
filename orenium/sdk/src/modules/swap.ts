import { OreniumClient } from "../client/OreniumClient";
import { SwapQuoteParams, SwapExecuteParams, SwapQuote } from "../types/swap";
import { z } from "zod";
import { OreniumError, ERR } from "../utils/errors";
import { buildTransaction } from "../utils/transaction";

const quoteSchema = z.object({ from: z.string(), to: z.string(), amount: z.number().min(1), slippageBps: z.number().min(0).max(10_000).optional() });

export class SwapModule {
  private client: OreniumClient;

  constructor(client: OreniumClient) {
    this.client = client;
  }

  async quote(params: SwapQuoteParams): Promise<SwapQuote> {
    const parsed = quoteSchema.safeParse(params);
    if (!parsed.success) throw new OreniumError(ERR.VALIDATION_ERROR, parsed.error.message);

    const priceFrom = await this.client.oracle.price(params.from);
    const priceTo = await this.client.oracle.price(params.to);

    if (!priceFrom || !priceTo) throw new OreniumError(ERR.RPC_ERROR, "PRICE_UNAVAILABLE");

    const price = priceFrom / priceTo;
    const amountOut = Math.floor(params.amount * price);
    const slippage = params.slippageBps ?? 50;
    const minOut = Math.floor(amountOut * (1 - slippage / 10_000));

    return { amountIn: params.amount, amountOut, price, slippageBps: slippage };
  }

  async execute(params: SwapExecuteParams): Promise<{ tx: any; signature?: string }> {
    const quote = await this.quote(params);
    if (params.minAmountOut && quote.amountOut < params.minAmountOut) {
      throw new OreniumError(ERR.VALIDATION_ERROR, "SLIPPAGE_EXCEEDED");
    }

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
