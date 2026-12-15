export function WelcomeOffer() {
  return (
    <div className="flex min-h-11.5 items-center gap-3 rounded-xs bg-offer text-xs">
      <span className="h-10 w-1 shrink-0 bg-offer-bar" />
      <p className="py-2 pr-3 font-medium text-offer-text/70">
        <span className="font-black text-offer-text uppercase">Welcome offer</span> 150 cash spins x €0.20-0x wagering
        paid as cash-no winnings cap
      </p>
    </div>
  );
}
