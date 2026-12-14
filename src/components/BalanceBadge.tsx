import { formatAmount } from "@/shared/money";
import type { Cents } from "@/shared/types";

export function BalanceBadge({ balanceCents }: { balanceCents: Cents }) {
  return (
    <p className="rounded-control border border-accent/50 px-4 py-1 text-center">
      <span className="block text-xs uppercase text-muted">Balance</span>
      <span className="font-bold">{formatAmount(balanceCents)}</span>
    </p>
  );
}
