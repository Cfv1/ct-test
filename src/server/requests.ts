import { API_ERROR } from "@/shared/constants";
import { fail, succeed } from "@/shared/result";
import type { CoinSide, Result } from "@/shared/types";
import type { BetRequest } from "./bets";
import type { MoneyRequest } from "./cashier";

type Body = Record<string, unknown>;

const MAX_KEY_LENGTH = 100;

export async function readBody(request: Request): Promise<Body> {
  const body: unknown = await request.json().catch(() => null);
  return typeof body === "object" && body !== null ? (body as Body) : {};
}

export function parseCredentials({ email, password }: Body) {
  if (typeof email !== "string" || typeof password !== "string") {
    return fail<{ email: string; password: string }>(API_ERROR.invalidRequest);
  }
  return succeed({ email, password });
}

export function parseMoneyRequest({ amountCents, idempotencyKey }: Body): Result<MoneyRequest> {
  if (typeof amountCents !== "number" || !isKey(idempotencyKey)) {
    return fail(API_ERROR.invalidRequest);
  }
  return succeed({ amountCents, idempotencyKey });
}

export function parseBetRequest(
  body: Body,
): Result<BetRequest & { idempotencyKey: string }> {
  const { choice, stakeCents, configVersion, idempotencyKey } = body;

  if (
    typeof choice !== "string" ||
    typeof stakeCents !== "number" ||
    typeof configVersion !== "number" ||
    !isKey(idempotencyKey)
  ) {
    return fail(API_ERROR.invalidRequest);
  }
  return succeed({
    choice: choice as CoinSide,
    stakeCents,
    configVersion,
    idempotencyKey,
  });
}

function isKey(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= MAX_KEY_LENGTH;
}
