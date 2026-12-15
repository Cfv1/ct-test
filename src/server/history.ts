import { TRANSACTION_TYPE } from "@/shared/constants";
import { historyPageSize } from "./config";
import type { State } from "./store";

export function listTransactions(state: State, playerId: string, page: number) {
  const own = state.transactions
    .filter((transaction) => transaction.playerId === playerId)
    .reverse();
  const pageCount = Math.max(1, Math.ceil(own.length / historyPageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * historyPageSize;

  return {
    items: own.slice(start, start + historyPageSize),
    page: currentPage,
    pageCount,
  };
}

export function listRecentBets(state: State, playerId: string, count: number) {
  return state.transactions
    .filter((transaction) => transaction.playerId === playerId && transaction.type === TRANSACTION_TYPE.bet)
    .reverse()
    .slice(0, count);
}
