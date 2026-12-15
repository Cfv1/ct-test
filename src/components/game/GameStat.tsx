export function GameStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-panel border border-line bg-background px-4 py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-xl font-bold">{value}</dd>
    </div>
  );
}
