import { COIN_SIDE } from "@/shared/constants";
import type { CoinSide } from "@/shared/types";

export const FULL_TURN = 360;
export const HALF_TURN = 180;
export const SPIN_COUNT = 5;
export const FLIP_DURATION_MS = 1800;

export function coinRotation(currentDegrees: number, outcome: CoinSide): number {
  const restingAngle = outcome === COIN_SIDE.tails ? HALF_TURN : 0;
  const nextFullTurn = Math.ceil(currentDegrees / FULL_TURN) * FULL_TURN;

  return nextFullTurn + SPIN_COUNT * FULL_TURN + restingAngle;
}
