import { API_ERROR, COIN_SIDE, MONEY_ERROR, TRANSACTION_TYPE } from "@/shared/constants";
import type { CoinSide, ErrorCode, TransactionType } from "@/shared/types";

export const ERROR_MESSAGE: Record<ErrorCode, string> = {
  [MONEY_ERROR.invalidAmount]: "Enter an amount with up to 2 decimal places.",
  [MONEY_ERROR.belowMinimum]: "The amount is below the minimum.",
  [MONEY_ERROR.aboveMaximum]: "The amount is above the maximum.",
  [MONEY_ERROR.insufficientFunds]: "Not enough balance.",
  [MONEY_ERROR.invalidChoice]: "This choice is not available.",
  [MONEY_ERROR.configChanged]: "The game rules changed. Check the payout and try again.",
  [API_ERROR.invalidRequest]: "The request could not be processed.",
  [API_ERROR.unauthorized]: "Please log in again.",
  [API_ERROR.invalidCredentials]: "Wrong email or password.",
  [API_ERROR.paymentFailed]: "The payment was declined. No money was taken.",
  [API_ERROR.duplicateKey]: "This request was already used. Please try again.",
  [API_ERROR.network]: "Connection problem. Try again: you will not be charged twice.",
};

export const TRANSACTION_LABEL: Record<TransactionType, string> = {
  [TRANSACTION_TYPE.deposit]: "Deposit",
  [TRANSACTION_TYPE.withdrawal]: "Withdrawal",
  [TRANSACTION_TYPE.bet]: "Bet",
  [TRANSACTION_TYPE.win]: "Win",
};

export const SIDE_LETTER: Record<CoinSide, string> = {
  [COIN_SIDE.heads]: "H",
  [COIN_SIDE.tails]: "T",
};

export const SIDE_LABEL: Record<CoinSide, string> = {
  [COIN_SIDE.heads]: "Heads",
  [COIN_SIDE.tails]: "Tails",
};
