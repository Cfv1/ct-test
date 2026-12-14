import type { Cents } from "@/shared/types";

type QuickAmountsProps = {
  amountsCents: number[];
  selectedCents: Cents | null;
  onSelect: (input: string) => void;
};

export function QuickAmounts({ amountsCents, selectedCents, onSelect }: QuickAmountsProps) {
  return (
    <div className="grid grid-cols-3 gap-1 py-4 sm:grid-cols-6">
      {amountsCents.map((cents) => (
        <button
          key={cents}
          type="button"
          onClick={() => onSelect(String(cents / 100))}
          className={`h-11.5 cursor-pointer rounded-option border text-sm font-extrabold ${
            cents === selectedCents ? "border-primary bg-primary" : "border-primary/80 text-foreground/80"
          }`}
        >
          {cents / 100}€
        </button>
      ))}
    </div>
  );
}
