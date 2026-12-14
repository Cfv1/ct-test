import { describe, expect, it } from "vitest";
import { walletLimits } from "./config";
import { deposit, withdraw } from "./wallet";
import { MONEY_ERROR, TRANSACTION_TYPE } from "@/shared/constants";

describe(TRANSACTION_TYPE.deposit, () => {
  it("adds the amount to the balance", () => {
    expect(deposit(100, 2000, walletLimits)).toEqual({
      ok: true,
      value: { type: TRANSACTION_TYPE.deposit, amountCents: 2000, balanceAfterCents: 2100 },
    });
  });

  it("applies the limits", () => {
    expect(deposit(0, 499, walletLimits).ok).toBe(false);
  });
});

describe("withdraw", () => {
  it("allows withdrawing the whole balance", () => {
    expect(withdraw(2000, 2000, walletLimits)).toEqual({
      ok: true,
      value: { type: TRANSACTION_TYPE.withdrawal, amountCents: -2000, balanceAfterCents: 0 },
    });
  });

  it("rejects more than the balance", () => {
    expect(withdraw(2000, 2001, walletLimits)).toEqual({
      ok: false,
      error: MONEY_ERROR.insufficientFunds,
    });
  });
});
