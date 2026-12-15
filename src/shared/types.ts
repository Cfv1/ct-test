import type {
  API_ERROR,
  COIN_SIDE,
  MONEY_ERROR,
  TRANSACTION_STATUS,
  TRANSACTION_TYPE,
} from "./constants";

type ValueOf<T> = T[keyof T];

export type Cents = number;

export type CoinSide = ValueOf<typeof COIN_SIDE>;

export type AmountLimits = {
  minCents: Cents;
  maxCents: Cents;
};

export type GameConfig = {
  version: number;
  rtpBasisPoints: number;
  sides: readonly CoinSide[];
  stakeLimits: AmountLimits;
};

export type TransactionType = ValueOf<typeof TRANSACTION_TYPE>;

export type TransactionStatus = ValueOf<typeof TRANSACTION_STATUS>;

export type LedgerEntry = {
  type: TransactionType;
  amountCents: Cents;
  balanceAfterCents: Cents;
};

export type Transaction = LedgerEntry & {
  id: string;
  playerId: string;
  createdAt: string;
  status: TransactionStatus;
  bet?: Bet;
};

export type Bet = {
  choice: CoinSide;
  outcome: CoinSide;
  stakeCents: Cents;
  multiplierHundredths: number;
  payoutCents: Cents;
};

export type MoneyError = ValueOf<typeof MONEY_ERROR>;

export type ErrorCode = MoneyError | ValueOf<typeof API_ERROR>;

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: ErrorCode };

export type BetReceipt = {
  balanceCents: Cents;
  bet: Bet;
};

export type GameOffer = {
  configVersion: number;
  sides: readonly CoinSide[];
  stakeLimits: AmountLimits;
  winChanceBasisPoints: number;
  multiplierHundredths: number;
};
