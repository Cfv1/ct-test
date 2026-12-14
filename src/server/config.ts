import { COIN_SIDE } from "@/shared/constants";
import type { AmountLimits, GameConfig } from "@/shared/types";

export const walletLimits: AmountLimits = {
  minCents: 500,
  maxCents: 100_000,
};

export const gameConfig: GameConfig = {
  version: 1,
  rtpBasisPoints: 9_900,
  sides: [COIN_SIDE.heads, COIN_SIDE.tails],
  stakeLimits: { minCents: 100, maxCents: 10_000 },
};
