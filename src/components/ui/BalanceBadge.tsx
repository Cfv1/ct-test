import { formatAmount } from "@/shared/money";
import type { Cents } from "@/shared/types";

export function BalanceBadge({ balanceCents }: { balanceCents: Cents }) {
  return (
    <p className="flex flex-col items-end gap-0.5 rounded-panel border border-accent/55 bg-raised py-3 pr-5 pl-8 font-bold shadow-badge">
      <span className="text-sm tracking-badge text-muted uppercase">Balance</span>
      <span className="text-xl">{formatAmount(balanceCents)}</span>
    </p>
  );
}
