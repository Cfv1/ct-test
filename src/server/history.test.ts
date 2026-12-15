import { describe, expect, it } from "vitest";
import { COIN_SIDE, TRANSACTION_STATUS, TRANSACTION_TYPE } from "@/shared/constants";
import type { Transaction } from "@/shared/types";
import { listRecentBets } from "./history";
import { PLAYER_ID } from "./players";
import type { State } from "./store";

function transaction(id: string, playerId: string, type: Transaction["type"]): Transaction {
  return {
    id,
    playerId,
    type,
    amountCents: 100,
    balanceAfterCents: 100,
    createdAt: "",
    status: TRANSACTION_STATUS.completed,
    bet: {
      choice: COIN_SIDE.heads,
      outcome: COIN_SIDE.heads,
      stakeCents: 100,
      multiplierHundredths: 198,
      payoutCents: 198,
    },
  };
}

const state = {
  transactions: [
    transaction("old", PLAYER_ID.first, TRANSACTION_TYPE.bet),
    transaction("win-entry", PLAYER_ID.first, TRANSACTION_TYPE.win),
    transaction("other-player", PLAYER_ID.second, TRANSACTION_TYPE.bet),
    transaction("new", PLAYER_ID.first, TRANSACTION_TYPE.bet),
  ],
} as State;

describe("listRecentBets", () => {
  it("returns only the player's bets, newest first", () => {
    const ids = listRecentBets(state, PLAYER_ID.first, 5).map(({ id }) => id);

    expect(ids).toEqual(["new", "old"]);
  });

  it("limits the list to the requested count", () => {
    expect(listRecentBets(state, PLAYER_ID.first, 1)).toHaveLength(1);
  });
});
