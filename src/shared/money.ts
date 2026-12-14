import { MONEY_ERROR } from "./constants";
import { fail, succeed } from "./result";
import type { AmountLimits, Cents, Result } from "./types";

const AMOUNT_PATTERN = /^(\d+)(?:[.,](\d{1,2}))?$/;

export function parseAmount(input: string): Result<Cents> {
  const match = AMOUNT_PATTERN.exec(input.trim());
  if (!match) return fail(MONEY_ERROR.invalidAmount);

  const [, euros, fraction = ""] = match;
  const cents = Number(euros) * 100 + Number(fraction.padEnd(2, "0"));

  if (!Number.isSafeInteger(cents)) return fail(MONEY_ERROR.invalidAmount);

  return succeed(cents);
}

export function formatAmount(cents: Cents): string {
  const sign = cents < 0 ? "-" : "";
  const absolute = Math.abs(cents);
  const euros = Math.trunc(absolute / 100).toLocaleString("en-US");
  const fraction = String(absolute % 100).padStart(2, "0");

  return `${sign}€${euros}.${fraction}`;
}

export function checkAmount(
  cents: Cents,
  { minCents, maxCents }: AmountLimits,
): Result<Cents> {
  if (!Number.isSafeInteger(cents)) return fail(MONEY_ERROR.invalidAmount);
  if (cents < minCents) return fail(MONEY_ERROR.belowMinimum);
  if (cents > maxCents) return fail(MONEY_ERROR.aboveMaximum);

  return succeed(cents);
}

export function validateAmount(
  input: string,
  limits: AmountLimits,
  availableCents = Number.MAX_SAFE_INTEGER,
): Result<Cents> {
  const parsed = parseAmount(input);
  if (!parsed.ok) return parsed;

  const amount = checkAmount(parsed.value, limits);
  if (!amount.ok) return amount;
  if (amount.value > availableCents) return fail(MONEY_ERROR.insufficientFunds);

  return amount;
}
