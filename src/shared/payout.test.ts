import { describe, expect, it } from "vitest";
import { gameConfig } from "@/server/config";
import { formatMultiplier, formatPercent, houseEdgeBasisPoints } from "./payout";

describe("payout display", () => {
  it("shows the house edge as the rest of the RTP", () => {
    expect(houseEdgeBasisPoints(gameConfig)).toBe(100);
  });

  it("formats percentages without trailing zeros", () => {
    expect(formatPercent(5000)).toBe("50%");
    expect(formatPercent(4950)).toBe("49.5%");
  });

  it("formats the multiplier with two decimals", () => {
    expect(formatMultiplier(198)).toBe("1.98×");
    expect(formatMultiplier(200)).toBe("2.00×");
  });
});
