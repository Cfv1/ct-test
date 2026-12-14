import { setTimeout as wait } from "node:timers/promises";
import { NextResponse } from "next/server";
import { API_ERROR } from "@/shared/constants";
import type { ErrorCode, Result } from "@/shared/types";
import { responseDelayMs } from "./config";
import type { Player } from "./players";
import { getSessionPlayer } from "./session";

const STATUS_BY_ERROR: Partial<Record<ErrorCode, number>> = {
  [API_ERROR.unauthorized]: 401,
  [API_ERROR.invalidCredentials]: 401,
  [API_ERROR.paymentFailed]: 402,
  [API_ERROR.duplicateKey]: 409,
};

export function respond<T>(result: Result<T>) {
  if (result.ok) return NextResponse.json(result.value);

  const status = STATUS_BY_ERROR[result.error] ?? 400;
  return NextResponse.json({ error: result.error }, { status });
}

export function simulateLatency() {
  return wait(responseDelayMs);
}

export async function withPlayer(
  handle: (player: Player) => Response | Promise<Response>,
) {
  await simulateLatency();
  const player = await getSessionPlayer();
  if (!player) return respond({ ok: false, error: API_ERROR.unauthorized });

  return handle(player);
}
