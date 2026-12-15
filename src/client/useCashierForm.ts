"use client";

import { useState, type FormEvent } from "react";
import { validateAmount } from "@/shared/money";
import { succeed } from "@/shared/result";
import type { AmountLimits, Cents, Result } from "@/shared/types";
import { useMoneyAction } from "./useMoneyAction";

type CashierFormOptions = {
  url: string;
  initialAmount: string;
  limits: AmountLimits;
  availableCents?: Cents;
};

type Feedback = Result<Cents>;

export function useCashierForm({ url, initialAmount, limits, availableCents }: CashierFormOptions) {
  const [input, setInput] = useState(initialAmount);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const { send, isPending } = useMoneyAction();
  const amount = validateAmount(input, limits, availableCents);

  function changeInput(value: string) {
    setInput(value);
    setFeedback(null);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!amount.ok) return;
    setFeedback(null);

    const result = await send(url, { amountCents: amount.value });
    if (!result) return;
    setFeedback(result.ok ? succeed(amount.value) : result);
  }

  return { input, amount, feedback, isPending, changeInput, submit };
}
