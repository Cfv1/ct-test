import { getBalance } from "./cashier";
import { quickDepositCents, walletLimits } from "./config";
import { listTransactions } from "./history";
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
