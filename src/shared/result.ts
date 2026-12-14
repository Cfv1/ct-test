import type { MoneyError, Result } from "./types";

export function succeed<T>(value: T): Result<T> {
  return { ok: true, value };
}

export function fail<T>(error: MoneyError): Result<T> {
  return { ok: false, error };
}
