import { describe, expect, it } from "vitest";
import { checkAmount, formatAmount, parseAmount, validateAmount } from "./money";
import { MONEY_ERROR } from "@/shared/constants";

describe("parseAmount", () => {
  it.each([
    ["5", 500],
    ["5.5", 550],
    ["5,05", 505],
    ["19.99", 1999],
    [" 1000.00 ", 100_000],
  ])("parses %s", (input, cents) => {
    expect(parseAmount(input)).toEqual({ ok: true, value: cents });
  });

  it.each(["", "abc", "-5", "5.001", "1e3", "1,000.00", "9".repeat(20)])(
    "rejects %s",
    (input) => {
      expect(parseAmount(input)).toEqual({ ok: false, error: MONEY_ERROR.invalidAmount });
    },
  );
});

describe("checkAmount", () => {
  const limits = { minCents: 500, maxCents: 100_000 };

  it.each([500, 100_000])("accepts the boundary %i", (cents) => {
    expect(checkAmount(cents, limits).ok).toBe(true);
  });

  it.each([
    [499, MONEY_ERROR.belowMinimum],
    [100_001, MONEY_ERROR.aboveMaximum],
    [500.5, MONEY_ERROR.invalidAmount],
  ])("rejects %d", (cents, error) => {
    expect(checkAmount(cents, limits)).toEqual({ ok: false, error });
  });
});

describe("formatAmount", () => {
  it.each([
    [0, "€0.00"],
    [5, "€0.05"],
    [100_000, "€1,000.00"],
    [-1999, "-€19.99"],
  ])("formats %i", (cents, text) => {
    expect(formatAmount(cents)).toBe(text);
  });
});

describe("validateAmount", () => {
  const limits = { minCents: 500, maxCents: 100_000 };

  it("accepts an amount equal to the available balance", () => {
    expect(validateAmount("20", limits, 2000)).toEqual({ ok: true, value: 2000 });
  });

  it("rejects more than the available balance", () => {
    expect(validateAmount("20.01", limits, 2000)).toEqual({
      ok: false,
      error: MONEY_ERROR.insufficientFunds,
    });
  });
});
