import { multiplierHundredths, winProbabilityBasisPoints } from "@/shared/payout";
import type { GameOffer } from "@/shared/types";
import { getBalance } from "./cashier";
import { gameConfig, quickDepositCents, recentBetsCount, walletLimits } from "./config";
import { listRecentBets, listTransactions } from "./history";
import { getStore } from "./store";

export async function getPlayerBalance(playerId: string) {
  return getBalance(getStore().read(), playerId);
}

export async function getHistoryPage(playerId: string, page: number) {
  return listTransactions(getStore().read(), playerId, page);
}

export async function getCashierSettings() {
  return { limits: walletLimits, quickDepositCents };
}

export async function getGameOffer(): Promise<GameOffer> {
  return {
    configVersion: gameConfig.version,
    sides: gameConfig.sides,
    stakeLimits: gameConfig.stakeLimits,
    winChanceBasisPoints: winProbabilityBasisPoints(gameConfig),
    multiplierHundredths: multiplierHundredths(gameConfig),
  };
}

export async function getGameConfig() {
  return gameConfig;
}

export async function getRecentBets(playerId: string) {
  return listRecentBets(getStore().read(), playerId, recentBetsCount);
}
