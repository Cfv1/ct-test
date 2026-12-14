import type { Cents, GameConfig } from "./types";

const BASIS_POINTS = 10_000;

export function winProbabilityBasisPoints({ sides }: GameConfig): number {
  return BASIS_POINTS / sides.length;
}

export function multiplierHundredths(config: GameConfig): number {
  return Math.floor(
    (config.rtpBasisPoints * 100) / winProbabilityBasisPoints(config),
  );
}

export function payoutCents(stakeCents: Cents, multiplier: number): Cents {
  return Math.floor((stakeCents * multiplier) / 100);
}
