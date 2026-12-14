import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { findPlayerByToken, logIn, logOut } from "./auth";
import { createStore } from "./store";
import { API_ERROR } from "@/shared/constants";
import { PLAYER_ID } from "./players";

const newStore = () =>
  createStore(path.join(mkdtempSync(path.join(tmpdir(), "auth-")), "store.json"));

const email = "first@test.local";
const password = "first-test-password";

beforeAll(() => {
  vi.stubEnv("DEMO_PLAYER_1_EMAIL", email);
  vi.stubEnv("DEMO_PLAYER_1_PASSWORD", password);
  vi.stubEnv("DEMO_PLAYER_2_EMAIL", "second@test.local");
  vi.stubEnv("DEMO_PLAYER_2_PASSWORD", "second-test-password");
});

describe("auth", () => {
  it("opens and closes a session", () => {
    const store = newStore();
    const login = logIn(store, email, password);
    const token = login.ok ? login.value : "";

    expect(findPlayerByToken(store, token)?.id).toBe(PLAYER_ID.first);
    logOut(store, token);
    expect(findPlayerByToken(store, token)).toBeNull();
  });

  it("expires a session after 24 hours", () => {
    vi.useFakeTimers();
    const store = newStore();
    const login = logIn(store, email, password);
    const token = login.ok ? login.value : "";

    vi.advanceTimersByTime(24 * 60 * 60 * 1000 - 1);
    expect(findPlayerByToken(store, token)?.id).toBe(PLAYER_ID.first);
    vi.advanceTimersByTime(1);
    expect(findPlayerByToken(store, token)).toBeNull();
    vi.useRealTimers();
  });

  it("rejects a wrong password", () => {
    expect(logIn(newStore(), email, "second-test-password")).toEqual({
      ok: false,
      error: API_ERROR.invalidCredentials,
    });
  });

  it("ignores made-up tokens", () => {
    expect(findPlayerByToken(newStore(), "__proto__")).toBeNull();
  });
});
