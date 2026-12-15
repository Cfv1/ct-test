import { FLIP_DURATION_MS } from "@/client/coin";
import { SIDE_LETTER } from "@/client/messages";
import { COIN_SIDE } from "@/shared/constants";
import type { CoinSide } from "@/shared/types";

type CoinProps = {
  rotation: number;
  isWaiting: boolean;
};

export function Coin({ rotation, isWaiting }: CoinProps) {
  return (
    <div className="flex justify-center py-6" aria-hidden>
      <div className={`size-40 perspective-midrange md:size-48 ${isWaiting ? "animate-coin-wait motion-reduce:animate-none" : ""}`}>
        <div
          className="relative size-full transform-3d transition-transform ease-out motion-reduce:transition-none"
          style={{ transform: `rotateY(${rotation}deg)`, transitionDuration: `${FLIP_DURATION_MS}ms` }}
        >
          <CoinFace side={COIN_SIDE.heads} />
          <CoinFace side={COIN_SIDE.tails} className="rotate-y-180" />
        </div>
      </div>
    </div>
  );
}

function CoinFace({ side, className = "" }: { side: CoinSide; className?: string }) {
  return (
    <div
      className={`coin-face absolute inset-0 flex items-center justify-center rounded-full border-4 border-gold-dark shadow-coin backface-hidden ${className}`}
    >
      <span className="flex size-4/5 items-center justify-center rounded-full border-2 border-gold-dark/60 font-heading text-6xl text-gold-dark">
        {SIDE_LETTER[side]}
      </span>
    </div>
  );
}
