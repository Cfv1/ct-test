import { TRANSACTION_LABEL } from "@/client/messages";
import { formatAmount } from "@/shared/money";
import type { Transaction } from "@/shared/types";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "UTC",
});

export function HistoryList({ items }: { items: Transaction[] }) {
  if (items.length === 0) return <p className="text-muted">No transactions yet.</p>;

  return (
    <ul className="space-y-2">
      {items.map((transaction) => (
        <HistoryRow key={transaction.id} transaction={transaction} />
      ))}
    </ul>
  );
}

function HistoryRow({ transaction }: { transaction: Transaction }) {
  const { type, amountCents, balanceAfterCents, createdAt, status, bet } = transaction;
  const sign = amountCents > 0 ? "+" : "";

  return (
    <li className="grid grid-cols-2 gap-1 rounded-control border border-line bg-surface p-3 text-sm md:grid-cols-4">
      <div>
        <p className="font-bold">{TRANSACTION_LABEL[type]}</p>
        <p className="text-xs text-muted">{dateFormat.format(new Date(createdAt))} UTC</p>
      </div>
      <p className="text-right font-bold md:text-left">
        {sign}
        {formatAmount(amountCents)}
      </p>
      <p className="text-muted">Balance: {formatAmount(balanceAfterCents)}</p>
      <p className="text-right text-muted">
        {status}
        {bet && <span className="block">Chose {bet.choice}, got {bet.outcome}</span>}
      </p>
    </li>
  );
}
