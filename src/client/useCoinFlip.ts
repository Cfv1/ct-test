"use client";

import { useState, type FormEvent } from "react";
import { API_ROUTE, COIN_SIDE } from "@/shared/constants";
import { validateAmount } from "@/shared/money";
import { payoutCents } from "@/shared/payout";
import type { BetReceipt, Cents, CoinSide, GameOffer, Result } from "@/shared/types";
import { coinRotation, FLIP_DURATION_MS } from "./coin";
import { useMoneyAction } from "./useMoneyAction";

type Feedback = Result<BetReceipt>;

export function useCoinFlip(offer: GameOffer, balanceCents: Cents) {
  const [choice, setChoice] = useState<CoinSide>(COIN_SIDE.heads);
  const [input, setInput] = useState(String(offer.stakeLimits.minCents / 100));
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const { send, refresh, isPending: isSending } = useMoneyAction();
  const stake = validateAmount(input, offer.stakeLimits, balanceCents);
  const payout = stake.ok ? payoutCents(stake.value, offer.multiplierHundredths) : null;

  function changeChoice(side: CoinSide) {
    setChoice(side);
    setFeedback(null);
  }

  function changeInput(value: string) {
    setInput(value);
    setFeedback(null);
  }

  async function flipTo(outcome: CoinSide) {
    setIsFlipping(true);
    setRotation((current) => coinRotation(current, outcome));
    await wait(prefersReducedMotion() ? 0 : FLIP_DURATION_MS);
    setIsFlipping(false);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!stake.ok) return;
    setFeedback(null);

    const result = await send<BetReceipt>(
      API_ROUTE.bet,
      { choice, stakeCents: stake.value, configVersion: offer.configVersion },
      { holdRefresh: true },
    );
    if (!result) return;
    if (!result.ok) {
      setFeedback(result);
      return;
    }

    await flipTo(result.value.bet.outcome);
    setFeedback(result);
    refresh();
  }

  return {
    choice,
    input,
    stake,
    payout,
    feedback,
    rotation,
    isWaiting: isSending,
    isPending: isSending || isFlipping,
    changeChoice,
    changeInput,
    submit,
  };
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
