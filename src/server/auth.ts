import { randomUUID } from "node:crypto";
import { API_ERROR } from "@/shared/constants";
import { fail, succeed } from "@/shared/result";
import type { Result } from "@/shared/types";
import { sessionLifetimeSeconds } from "./config";
import { getPlayers, type Player } from "./players";
import type { Store } from "./store";

export function logIn(store: Store, email: string, password: string): Result<string> {
  const player = getPlayers().find(
    (candidate) => candidate.email === email && candidate.password === password,
  );
  if (!player) return fail(API_ERROR.invalidCredentials);

  const token = randomUUID();
  store.update((draft) => {
    const expiresAt = Date.now() + sessionLifetimeSeconds * 1000;
    draft.sessions[token] = { playerId: player.id, expiresAt };
  });

  return succeed(token);
}

export function logOut(store: Store, token: string) {
  store.update((draft) => {
    delete draft.sessions[token];
  });
}

export function findPlayerByToken(store: Store, token: string): Player | null {
  const { sessions } = store.read();
  if (!Object.hasOwn(sessions, token)) return null;

  const { playerId, expiresAt } = sessions[token];
  if (!(Date.now() < expiresAt)) return null;

  return getPlayers().find((player) => player.id === playerId) ?? null;
}
