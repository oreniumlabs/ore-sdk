export type SwapQuoteParams = {
  from: string;
  to: string;
  amount: number; // atomic
  slippageBps?: number; // basis points
};

export type SwapQuote = {
  amountIn: number;
  amountOut: number;
  price: number; // price of `from` in `to` units
  slippageBps: number;
};

export type SwapExecuteParams = SwapQuoteParams & {
  minAmountOut?: number;
};
