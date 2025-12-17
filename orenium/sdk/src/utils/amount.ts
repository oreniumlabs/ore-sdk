export const toAtomic = (amount: number, decimals: number): number => {
  return Math.round(amount * Math.pow(10, decimals));
};

export const fromAtomic = (atomic: number, decimals: number): number => {
  return atomic / Math.pow(10, decimals);
};
