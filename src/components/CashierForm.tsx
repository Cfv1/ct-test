"use client";

import { ERROR_MESSAGE } from "@/client/messages";
import { useCashierForm } from "@/client/useCashierForm";
import { API_ROUTE, TRANSACTION_TYPE } from "@/shared/constants";
import { formatAmount } from "@/shared/money";
import type { AmountLimits, Cents } from "@/shared/types";
import { BalanceBadge } from "./BalanceBadge";
import { Button } from "./Button";
import { Notice } from "./Notice";
import { QuickAmounts } from "./QuickAmounts";
import { TextField } from "./TextField";
import { WelcomeOffer } from "./WelcomeOffer";

const FORM_BY_TYPE = {
  [TRANSACTION_TYPE.deposit]: {
    title: "Deposit",
    verb: "deposit",
    done: "Deposited",
    url: API_ROUTE.deposit,
    initialAmount: "20",
  },
  [TRANSACTION_TYPE.withdrawal]: {
    title: "Withdraw",
    verb: "withdraw",
    done: "Withdrawn",
    url: API_ROUTE.withdraw,
    initialAmount: "50",
  },
};

type CashierFormProps = {
  type: keyof typeof FORM_BY_TYPE;
  balanceCents: Cents;
  limits: AmountLimits;
  quickAmountsCents?: number[];
};

export function CashierForm({ type, balanceCents, limits, quickAmountsCents }: CashierFormProps) {
  const { title, verb, done, url, initialAmount } = FORM_BY_TYPE[type];
  const { input, amount, feedback, isPending, changeInput, submit } = useCashierForm({
    url,
    initialAmount,
    limits,
    availableCents: type === TRANSACTION_TYPE.withdrawal ? balanceCents : undefined,
  });

  return (
    <section className="mx-auto w-full max-w-210 rounded-card border border-primary/20 bg-surface shadow-card">
      <div className="flex items-center justify-between gap-4 rounded-card border-b border-line bg-background px-5 py-6 md:px-8">
        <div>
          <h2 className="text-3xl font-black md:text-title md:leading-12">{title}</h2>
          <p className="text-sm leading-6.5">Choose an amount and continue to secure {type}</p>
        </div>
        <BalanceBadge balanceCents={balanceCents} />
      </div>

      <form onSubmit={submit} className="px-5 md:px-8">
        <div className="py-4">
          <TextField
            label={`${title} amount`}
            prefix="€"
            inputMode="decimal"
            value={input}
            onChange={(event) => changeInput(event.target.value)}
          />
        </div>
        {quickAmountsCents && (
          <QuickAmounts
            amountsCents={quickAmountsCents}
            selectedCents={amount.ok ? amount.value : null}
            onSelect={changeInput}
          />
        )}
        {type === TRANSACTION_TYPE.deposit && <WelcomeOffer />}
        <div className="flex flex-col gap-3 pt-4 pb-8">
          {!amount.ok && <Notice tone="error" message={ERROR_MESSAGE[amount.error]} />}
          {feedback && "error" in feedback && (
            <Notice tone="error" message={ERROR_MESSAGE[feedback.error]} />
          )}
          {feedback && "amountCents" in feedback && (
            <Notice tone="success" message={`${done} ${formatAmount(feedback.amountCents)}.`} />
          )}
          <Button type="submit" className="w-full" disabled={!amount.ok || isPending}>
            {isPending
              ? "Processing…"
              : `Continue to ${verb}${amount.ok ? ` ${formatAmount(amount.value)}` : ""}`}
          </Button>
          <p className="text-center text-sm font-semibold text-muted">
            Available: {limits.minCents / 100}-{limits.maxCents / 100} EUR
          </p>
        </div>
      </form>
    </section>
  );
}
