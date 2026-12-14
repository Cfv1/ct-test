import { describe, expect, it } from "vitest";
import { multiplierHundredths, payoutCents } from "@/shared/payout";
import { settleBet, type BetRequest } from "./bets";
import { gameConfig } from "./config";

const request: BetRequest = {
  choice: "heads",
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
        bet: { outcome: "heads", payoutCents: 999 },
        entries: [
          { type: "bet", amountCents: -505, balanceAfterCents: 495 },
          { type: "win", amountCents: 999, balanceAfterCents: 1494 },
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
        bet: { outcome: "tails", payoutCents: 0 },
        entries: [{ type: "bet" }],
      },
    });
  });

  it("allows staking the whole balance", () => {
    expect(settleBet(505, request, gameConfig, tails).ok).toBe(true);
  });

  it.each([
    [504, request, "insufficient_funds"],
    [1000, { ...request, stakeCents: 99 }, "below_minimum"],
    [100_000, { ...request, stakeCents: 10_001 }, "above_maximum"],
    [1000, { ...request, configVersion: 0 }, "config_changed"],
    [1000, { ...request, choice: "edge" as never }, "invalid_choice"],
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
