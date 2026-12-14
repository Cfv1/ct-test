import { MONEY_ERROR, TRANSACTION_TYPE } from "@/shared/constants";
import { checkAmount } from "@/shared/money";
import { fail, succeed } from "@/shared/result";
import type { AmountLimits, Cents, LedgerEntry, Result } from "@/shared/types";

export function deposit(
  balanceCents: Cents,
  amountCents: Cents,
  limits: AmountLimits,
): Result<LedgerEntry> {
  const amount = checkAmount(amountCents, limits);
  if (!amount.ok) return amount;

  return succeed({
    type: TRANSACTION_TYPE.deposit,
    amountCents,
    balanceAfterCents: balanceCents + amountCents,
  });
}

export function withdraw(
  balanceCents: Cents,
  amountCents: Cents,
  limits: AmountLimits,
): Result<LedgerEntry> {
  const amount = checkAmount(amountCents, limits);
  if (!amount.ok) return amount;
  if (amountCents > balanceCents) return fail(MONEY_ERROR.insufficientFunds);

  return succeed({
    type: TRANSACTION_TYPE.withdrawal,
    amountCents: -amountCents,
    balanceAfterCents: balanceCents - amountCents,
  });
}
