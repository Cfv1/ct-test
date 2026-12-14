import type { Cents } from "@/shared/types";
import { Button } from "./Button";

type QuickAmountsProps = {
  amountsCents: number[];
  selectedCents: Cents | null;
  onSelect: (input: string) => void;
};

export function QuickAmounts({ amountsCents, selectedCents, onSelect }: QuickAmountsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {amountsCents.map((cents) => (
        <Button
          key={cents}
          variant={cents === selectedCents ? "primary" : "outline"}
          onClick={() => onSelect(String(cents / 100))}
        >
          {cents / 100}€
        </Button>
      ))}
    </div>
  );
}
