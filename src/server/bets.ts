import { randomInt } from "node:crypto";
import { MONEY_ERROR, TRANSACTION_TYPE } from "@/shared/constants";
import { checkAmount } from "@/shared/money";
import { multiplierHundredths, payoutCents } from "@/shared/payout";
import { fail, succeed } from "@/shared/result";
import type {
  Bet,
  Cents,
  CoinSide,
  GameConfig,
  LedgerEntry,
  MoneyError,
  Result,
} from "@/shared/types";

export type BetRequest = {
  choice: CoinSide;
  stakeCents: Cents;
  configVersion: number;
};

type Settlement = {
  bet: Bet;
  entries: LedgerEntry[];
  balanceCents: Cents;
};

type PickRandomIndex = (length: number) => number;

export function settleBet(
  balanceCents: Cents,
  request: BetRequest,
  config: GameConfig,
  pickRandomIndex: PickRandomIndex = randomInt,
): Result<Settlement> {
  const error = findBetError(balanceCents, request, config);
  if (error) return fail(error);

  const bet = playBet(request, config, pickRandomIndex);
  const entries = buildLedgerEntries(balanceCents, bet);

  return succeed({
    bet,
    entries,
    balanceCents: balanceCents - bet.stakeCents + bet.payoutCents,
  });
}

function findBetError(
  balanceCents: Cents,
  { choice, stakeCents, configVersion }: BetRequest,
  config: GameConfig,
): MoneyError | null {
  if (configVersion !== config.version) return MONEY_ERROR.configChanged;
  if (!config.sides.includes(choice)) return MONEY_ERROR.invalidChoice;

  const stake = checkAmount(stakeCents, config.stakeLimits);
  if (!stake.ok) return stake.error;
  if (stakeCents > balanceCents) return MONEY_ERROR.insufficientFunds;

  return null;
}

function playBet(
  { choice, stakeCents }: BetRequest,
  config: GameConfig,
  pickRandomIndex: PickRandomIndex,
): Bet {
  const outcome = config.sides[pickRandomIndex(config.sides.length)];
  const multiplier = multiplierHundredths(config);
  const isWin = outcome === choice;

  return {
    choice,
    outcome,
    stakeCents,
    multiplierHundredths: multiplier,
    payoutCents: isWin ? payoutCents(stakeCents, multiplier) : 0,
  };
}

function buildLedgerEntries(balanceCents: Cents, bet: Bet): LedgerEntry[] {
  const balanceAfterStake = balanceCents - bet.stakeCents;
  const stakeEntry: LedgerEntry = {
    type: TRANSACTION_TYPE.bet,
    amountCents: -bet.stakeCents,
    balanceAfterCents: balanceAfterStake,
  };
  if (bet.payoutCents === 0) return [stakeEntry];

  const winEntry: LedgerEntry = {
    type: TRANSACTION_TYPE.win,
    amountCents: bet.payoutCents,
    balanceAfterCents: balanceAfterStake + bet.payoutCents,
  };

  return [stakeEntry, winEntry];
}
