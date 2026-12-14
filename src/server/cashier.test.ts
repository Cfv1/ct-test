import { mkdtempSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { getBalance, makeDeposit, makeWithdrawal, placeBet } from "./cashier";
import { gameConfig } from "./config";
import { listTransactions } from "./history";
import { createStore, type Store } from "./store";
import { API_ERROR, COIN_SIDE, MONEY_ERROR } from "@/shared/constants";
import { PLAYER_ID } from "./players";

const ALICE = PLAYER_ID.first;
const BOB = PLAYER_ID.second;
const heads = () => 0;

let filePath: string;
let store: Store;

beforeEach(() => {
  filePath = path.join(mkdtempSync(path.join(tmpdir(), "store-")), "store.json");
  store = createStore(filePath);
});

const balanceOf = (playerId: string) => getBalance(store.read(), playerId);
const historyOf = (playerId: string, page = 1) =>
  listTransactions(store.read(), playerId, page);
const topUp = (idempotencyKey: string, amountCents = 2000, playerId: string = ALICE) =>
  makeDeposit(store, playerId, { amountCents, idempotencyKey });
const bet = (idempotencyKey: string) =>
  placeBet(
    store,
    ALICE,
    { choice: COIN_SIDE.heads, stakeCents: 500, configVersion: gameConfig.version, idempotencyKey },
    heads,
  );

describe("repeated requests", () => {
  it("applies a deposit once", () => {
    expect(topUp("a")).toEqual(topUp("a"));
    expect(balanceOf(ALICE)).toBe(2000);
    expect(historyOf(ALICE).items).toHaveLength(1);
  });

  it("places a double-clicked bet once", () => {
    topUp("a");

    expect(bet("b")).toEqual(bet("b"));
    expect(balanceOf(ALICE)).toBe(2490);
    expect(historyOf(ALICE).items).toHaveLength(3);
  });

  it("rejects a key reused for another amount", () => {
    topUp("a");

    expect(topUp("a", 3000)).toEqual({ ok: false, error: API_ERROR.duplicateKey });
    expect(balanceOf(ALICE)).toBe(2000);
  });
});

describe("failures", () => {
  it("fails the payment for 13.00 without moving money", () => {
    expect(topUp("a", 1300)).toEqual({ ok: false, error: API_ERROR.paymentFailed });
    expect(historyOf(ALICE).items).toHaveLength(0);
  });

  it("keeps the old state when saving fails halfway", () => {
    topUp("a");
    mkdirSync(`${filePath}.tmp`);

    expect(() => bet("b")).toThrow();
    expect(balanceOf(ALICE)).toBe(2000);
    expect(historyOf(ALICE).items).toHaveLength(1);
  });

  it("does not withdraw more than the balance", () => {
    const result = makeWithdrawal(store, ALICE, { amountCents: 500, idempotencyKey: "w" });

    expect(result).toEqual({ ok: false, error: MONEY_ERROR.insufficientFunds });
  });
});

describe("player data", () => {
  it("is separate, even with the same key", () => {
    topUp("a");
    topUp("a", 500, BOB);

    expect(balanceOf(ALICE)).toBe(2000);
    expect(balanceOf(BOB)).toBe(500);
    expect(historyOf(BOB).items).toHaveLength(1);
  });

  it("survives a restart", () => {
    topUp("a");

    expect(getBalance(createStore(filePath).read(), ALICE)).toBe(2000);
  });

  it("is paginated with the newest first", () => {
    for (let index = 1; index <= 11; index += 1) topUp(`k${index}`, 500);

    expect(historyOf(ALICE).pageCount).toBe(2);
    expect(historyOf(ALICE).items[0].balanceAfterCents).toBe(5500);
    expect(historyOf(ALICE, 2).items).toHaveLength(1);
  });
});
