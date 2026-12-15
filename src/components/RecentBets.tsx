import { SIDE_LABEL } from "@/client/messages";
import { formatAmount } from "@/shared/money";
import type { Bet, Transaction } from "@/shared/types";

export function RecentBets({ bets }: { bets: Transaction[] }) {
  return (
    <section className="mx-auto w-full max-w-210 rounded-panel border border-line bg-surface p-5">
      <h2 className="font-heading text-xl uppercase">Recent bets</h2>
      {bets.length === 0 ? (
        <p className="mt-3 text-muted">No bets yet. Place your first one above.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {bets.map(({ id, bet }) => (bet ? <RecentBet key={id} bet={bet} /> : null))}
        </ul>
      )}
    </section>
  );
}

function RecentBet({ bet }: { bet: Bet }) {
  const isWin = bet.payoutCents > 0;

  return (
    <li className="flex items-center justify-between gap-3 rounded-control border border-line px-3 py-2 text-sm">
      <span>
        {SIDE_LABEL[bet.choice]} → {SIDE_LABEL[bet.outcome]}
      </span>
      <span className="text-muted">{formatAmount(bet.stakeCents)}</span>
      <span className={`font-bold ${isWin ? "text-primary" : "text-accent"}`}>
        {isWin ? `+${formatAmount(bet.payoutCents)}` : "Lost"}
      </span>
    </li>
  );
}
