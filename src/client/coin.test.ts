import { describe, expect, it } from "vitest";
import { COIN_SIDE } from "@/shared/constants";
import { coinRotation, FULL_TURN, HALF_TURN, SPIN_COUNT } from "./coin";

describe("coinRotation", () => {
  it("lands heads at a full turn and tails at a half turn", () => {
    expect(coinRotation(0, COIN_SIDE.heads) % FULL_TURN).toBe(0);
    expect(coinRotation(0, COIN_SIDE.tails) % FULL_TURN).toBe(HALF_TURN);
  });

  it("always spins forward by at least the spin count, from any resting side", () => {
    const afterTails = coinRotation(0, COIN_SIDE.tails);
    const next = coinRotation(afterTails, COIN_SIDE.heads);

    expect(next - afterTails).toBeGreaterThanOrEqual(SPIN_COUNT * FULL_TURN);
    expect(next % FULL_TURN).toBe(0);
  });
});
