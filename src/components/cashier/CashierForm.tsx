"use client";

import { ERROR_MESSAGE } from "@/client/messages";
import { useCashierForm } from "@/client/useCashierForm";
import { API_ROUTE, NOTICE_TONE, TRANSACTION_TYPE } from "@/shared/constants";
import { formatAmount } from "@/shared/money";
import type { AmountLimits, Cents } from "@/shared/types";
import { BalanceBadge } from "../ui/BalanceBadge";
import { Button } from "../ui/Button";
import { Notice } from "../ui/Notice";
import { Panel } from "../ui/Panel";
import { QuickAmounts } from "./QuickAmounts";
import { TextField } from "../ui/TextField";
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
    <Panel
      title={title}
      subtitle={`Choose an amount and continue to secure ${type}`}
      aside={<BalanceBadge balanceCents={balanceCents} />}
    >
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
          {!amount.ok && <Notice tone={NOTICE_TONE.error} message={ERROR_MESSAGE[amount.error]} />}
          {feedback && !feedback.ok && (
            <Notice tone={NOTICE_TONE.error} message={ERROR_MESSAGE[feedback.error]} />
          )}
          {feedback?.ok && <Notice tone={NOTICE_TONE.success} message={`${done} ${formatAmount(feedback.value)}.`} />}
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
    </Panel>
  );
}
