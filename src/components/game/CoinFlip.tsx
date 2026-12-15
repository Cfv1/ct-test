"use client";

import { ERROR_MESSAGE, SIDE_LABEL } from "@/client/messages";
import { useCoinFlip } from "@/client/useCoinFlip";
import { NOTICE_TONE } from "@/shared/constants";
import { formatAmount } from "@/shared/money";
import { formatMultiplier, formatPercent } from "@/shared/payout";
import type { BetReceipt, Cents, GameOffer } from "@/shared/types";
import { BalanceBadge } from "../ui/BalanceBadge";
import { Button } from "../ui/Button";
import { Coin } from "./Coin";
import { GameStat } from "./GameStat";
import { Notice } from "../ui/Notice";
import { Panel } from "../ui/Panel";
import { TextField } from "../ui/TextField";

type CoinFlipProps = {
  offer: GameOffer;
  balanceCents: Cents;
};

export function CoinFlip({ offer, balanceCents }: CoinFlipProps) {
  const { choice, input, stake, payout, feedback, rotation, isWaiting, isPending, changeChoice, changeInput, submit } =
    useCoinFlip(offer, balanceCents);
  const buttonLabel = stake.ok ? `Bet ${formatAmount(stake.value)} on ${SIDE_LABEL[choice]}` : "Place a bet";

  return (
    <Panel
      title="Coin Flip"
      subtitle="Pick a side, set a stake and flip"
      aside={<BalanceBadge balanceCents={balanceCents} />}
    >
      <form onSubmit={submit} className="space-y-4 px-5 py-4 pb-8 md:px-8">
        <Coin rotation={rotation} isWaiting={isWaiting} />
        <div className="flex justify-center gap-2">
          {offer.sides.map((side) => (
            <button
              key={side}
              type="button"
              aria-pressed={side === choice}
              onClick={() => changeChoice(side)}
              className={`h-10 w-28 cursor-pointer rounded-option border text-base font-extrabold ${
                side === choice ? "border-primary bg-primary" : "border-primary/80 text-foreground/80"
              }`}
            >
              {SIDE_LABEL[side]}
            </button>
          ))}
        </div>
        <TextField
          label="Stake"
          prefix="€"
          inputMode="decimal"
          value={input}
          onChange={(event) => changeInput(event.target.value)}
        />
        <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <GameStat label="Win chance" value={formatPercent(offer.winChanceBasisPoints)} />
          <GameStat label="Multiplier" value={formatMultiplier(offer.multiplierHundredths)} />
          <GameStat label="Payout on win" value={payout === null ? "–" : formatAmount(payout)} />
        </dl>
        {feedback?.ok && <BetResult receipt={feedback.value} />}
        {feedback && !feedback.ok && <Notice tone={NOTICE_TONE.error} message={ERROR_MESSAGE[feedback.error]} />}
        {!stake.ok && <Notice tone={NOTICE_TONE.error} message={ERROR_MESSAGE[stake.error]} />}
        <Button type="submit" className="w-full" disabled={!stake.ok || isPending}>
          {isPending ? "Flipping…" : buttonLabel}
        </Button>
        <p className="text-center text-sm font-semibold text-muted">
          Stake: {formatAmount(offer.stakeLimits.minCents)} to {formatAmount(offer.stakeLimits.maxCents)}
        </p>
      </form>
    </Panel>
  );
}

function BetResult({ receipt: { bet } }: { receipt: BetReceipt }) {
  const isWin = bet.payoutCents > 0;
  const message = isWin ? `You won ${formatAmount(bet.payoutCents)}` : `You lost ${formatAmount(bet.stakeCents)}`;

  return <Notice tone={isWin ? NOTICE_TONE.success : NOTICE_TONE.error} message={`${message}. The coin landed on ${SIDE_LABEL[bet.outcome]}.`} />;
}
