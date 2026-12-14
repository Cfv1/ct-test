import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Cents, Result, Transaction } from "@/shared/types";
import type { Receipt } from "./cashier";

export type State = {
  balances: Record<string, Cents>;
  transactions: Transaction[];
  sessions: Record<string, { playerId: string; expiresAt: number }>;
  requests: Record<string, { fingerprint: string; result: Result<Receipt> }>;
};

export type Store = {
  read: () => State;
  update: <T>(change: (draft: State) => T) => T;
};

export function createStore(filePath: string): Store {
  let state = load(filePath);

  return {
    read: () => state,
    update(change) {
      const draft = structuredClone(state);
      const result = change(draft);
      save(filePath, draft);
      state = draft;
      return result;
    },
  };
}

function load(filePath: string): State {
  if (!existsSync(filePath)) {
    return { balances: {}, transactions: [], sessions: {}, requests: {} };
  }
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function save(filePath: string, state: State) {
  const temporaryPath = `${filePath}.tmp`;
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(temporaryPath, JSON.stringify(state));
  renameSync(temporaryPath, filePath);
}

const shared = globalThis as typeof globalThis & { mockStore?: Store };

export function getStore(): Store {
  shared.mockStore ??= createStore(path.join(process.cwd(), "data", "store.json"));
  return shared.mockStore;
}
