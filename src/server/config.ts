import { COIN_SIDE } from "@/shared/constants";
import type { AmountLimits, GameConfig } from "@/shared/types";

export const walletLimits: AmountLimits = {
  minCents: 500,
  maxCents: 100_000,
};

export const sessionLifetimeSeconds = 24 * 60 * 60;

export const quickDepositCents = [2_000, 5_000, 10_000, 20_000, 50_000, 100_000];

export const failingDepositCents = 1_300;

export const historyPageSize = 10;

export const responseDelayMs = 400;

export const recentBetsCount = 5;

export const gameConfig: GameConfig = {
  version: 1,
  rtpBasisPoints: 9_900,
  sides: [COIN_SIDE.heads, COIN_SIDE.tails],
  stakeLimits: { minCents: 100, maxCents: 10_000 },
};
