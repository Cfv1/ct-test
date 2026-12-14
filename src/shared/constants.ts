export const COIN_SIDE = {
  heads: "heads",
  tails: "tails",
} as const;

export const TRANSACTION_TYPE = {
  deposit: "deposit",
  withdrawal: "withdrawal",
  bet: "bet",
  win: "win",
} as const;

export const TRANSACTION_STATUS = {
  completed: "completed",
} as const;

export const MONEY_ERROR = {
  invalidAmount: "invalid_amount",
  belowMinimum: "below_minimum",
  aboveMaximum: "above_maximum",
  insufficientFunds: "insufficient_funds",
  invalidChoice: "invalid_choice",
  configChanged: "config_changed",
} as const;

export const API_ERROR = {
  invalidRequest: "invalid_request",
  unauthorized: "unauthorized",
  invalidCredentials: "invalid_credentials",
  paymentFailed: "payment_failed",
  duplicateKey: "duplicate_key",
} as const;

export const SESSION_COOKIE = "session";
