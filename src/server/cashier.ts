import { randomUUID } from "node:crypto";
import { API_ERROR, TRANSACTION_STATUS, TRANSACTION_TYPE } from "@/shared/constants";
import { fail, succeed } from "@/shared/result";
import type { Bet, Cents, LedgerEntry, Result } from "@/shared/types";
import { settleBet, type BetRequest } from "./bets";
import { failingDepositCents, gameConfig, walletLimits } from "./config";
import type { State, Store } from "./store";
import { deposit, withdraw } from "./wallet";

export type Receipt = {
  balanceCents: Cents;
  bet?: Bet;
};

export type MoneyRequest = {
  amountCents: Cents;
  idempotencyKey: string;
};

export function getBalance(state: State, playerId: string): Cents {
  return state.balances[playerId] ?? 0;
}

export function makeDeposit(store: Store, playerId: string, request: MoneyRequest) {
  const fingerprint = `${TRANSACTION_TYPE.deposit}:${request.amountCents}`;

  return runOnce(store, playerId, request.idempotencyKey, fingerprint, (draft) => {
    if (request.amountCents === failingDepositCents) {
      return fail(API_ERROR.paymentFailed);
    }
    const balance = getBalance(draft, playerId);
    const entry = deposit(balance, request.amountCents, walletLimits);
    if (!entry.ok) return entry;

    return record(draft, playerId, [entry.value]);
  });
}

export function makeWithdrawal(store: Store, playerId: string, request: MoneyRequest) {
  const fingerprint = `${TRANSACTION_TYPE.withdrawal}:${request.amountCents}`;

  return runOnce(store, playerId, request.idempotencyKey, fingerprint, (draft) => {
    const balance = getBalance(draft, playerId);
    const entry = withdraw(balance, request.amountCents, walletLimits);
    if (!entry.ok) return entry;

    return record(draft, playerId, [entry.value]);
  });
}

export function placeBet(
  store: Store,
  playerId: string,
  request: BetRequest & { idempotencyKey: string },
  pickRandomIndex?: (length: number) => number,
) {
  const { choice, stakeCents, configVersion, idempotencyKey } = request;
  const fingerprint = `${TRANSACTION_TYPE.bet}:${choice}:${stakeCents}:${configVersion}`;

  return runOnce(store, playerId, idempotencyKey, fingerprint, (draft) => {
    const balance = getBalance(draft, playerId);
    const settlement = settleBet(balance, request, gameConfig, pickRandomIndex);
    if (!settlement.ok) return settlement;

    const { entries, bet } = settlement.value;
    return record(draft, playerId, entries, bet);
  });
}

function runOnce(
  store: Store,
  playerId: string,
  idempotencyKey: string,
  fingerprint: string,
  operation: (draft: State) => Result<Receipt>,
): Result<Receipt> {
  return store.update((draft) => {
    const requestId = `${playerId}:${idempotencyKey}`;
    const previous = draft.requests[requestId];
    if (previous) {
      return previous.fingerprint === fingerprint
        ? previous.result
        : fail(API_ERROR.duplicateKey);
    }

    const result = operation(draft);
    draft.requests[requestId] = { fingerprint, result };
    return result;
  });
}

function record(
  draft: State,
  playerId: string,
  entries: LedgerEntry[],
  bet?: Bet,
): Result<Receipt> {
  const createdAt = new Date().toISOString();

  for (const entry of entries) {
    draft.transactions.push({
      ...entry,
      id: randomUUID(),
      playerId,
      createdAt,
      status: TRANSACTION_STATUS.completed,
      bet,
    });
    draft.balances[playerId] = entry.balanceAfterCents;
  }

  return succeed({ balanceCents: getBalance(draft, playerId), bet });
}
