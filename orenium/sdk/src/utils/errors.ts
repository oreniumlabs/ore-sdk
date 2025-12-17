export class OreniumError extends Error {
  public readonly code?: string;
  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "OreniumError";
    this.code = code;
    Object.setPrototypeOf(this, OreniumError.prototype);
  }
}

export const ERR = {
  INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE",
  RPC_ERROR: "RPC_ERROR",
  VALIDATION_ERROR: "VALIDATION_ERROR",
};
