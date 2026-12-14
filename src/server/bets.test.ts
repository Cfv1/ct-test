import { describe, expect, it } from "vitest";
import { multiplierHundredths, payoutCents } from "@/shared/payout";
import { settleBet, type BetRequest } from "./bets";
import { gameConfig } from "./config";
import { COIN_SIDE, MONEY_ERROR, TRANSACTION_TYPE } from "@/shared/constants";

const request: BetRequest = {
  choice: COIN_SIDE.heads,
  stakeCents: 505,
  configVersion: gameConfig.version,
};
const heads = () => 0;
const tails = () => 1;

describe("payout maths", () => {
  it("derives 1.98x from 99% RTP and a 50% chance", () => {
    expect(multiplierHundredths(gameConfig)).toBe(198);
  });

  it("rounds the payout down to a whole cent", () => {
    expect(payoutCents(505, 198)).toBe(999);
  });
});

describe("settleBet", () => {
  it("records the stake and the payout on a win", () => {
    const result = settleBet(1000, request, gameConfig, heads);

    expect(result).toMatchObject({
      ok: true,
      value: {
        balanceCents: 1494,
        bet: { outcome: COIN_SIDE.heads, payoutCents: 999 },
        entries: [
          { type: TRANSACTION_TYPE.bet, amountCents: -505, balanceAfterCents: 495 },
          { type: TRANSACTION_TYPE.win, amountCents: 999, balanceAfterCents: 1494 },
        ],
      },
    });
  });

  it("records only the stake on a loss", () => {
    const result = settleBet(1000, request, gameConfig, tails);

    expect(result).toMatchObject({
      ok: true,
      value: {
        balanceCents: 495,
        bet: { outcome: COIN_SIDE.tails, payoutCents: 0 },
        entries: [{ type: TRANSACTION_TYPE.bet }],
      },
    });
  });

  it("allows staking the whole balance", () => {
    expect(settleBet(505, request, gameConfig, tails).ok).toBe(true);
  });

  it.each([
    [504, request, MONEY_ERROR.insufficientFunds],
    [1000, { ...request, stakeCents: 99 }, MONEY_ERROR.belowMinimum],
    [100_000, { ...request, stakeCents: 10_001 }, MONEY_ERROR.aboveMaximum],
    [1000, { ...request, configVersion: 0 }, MONEY_ERROR.configChanged],
    [1000, { ...request, choice: "edge" as never }, MONEY_ERROR.invalidChoice],
  ])("rejects with balance %i: %o", (balance, bet, error) => {
    expect(settleBet(balance, bet, gameConfig)).toEqual({ ok: false, error });
  });

  it("uses a real random outcome by default", () => {
    const result = settleBet(1000, request, gameConfig);

    expect(result.ok && gameConfig.sides.includes(result.value.bet.outcome)).toBe(
      true,
    );
  });
});
