import { API_ERROR } from "@/shared/constants";
import { fail, succeed } from "@/shared/result";
import type { Result } from "@/shared/types";

export async function postJson<T>(url: string, payload: object): Promise<Result<T>> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.status >= 500) return fail(API_ERROR.network);

    const body = await response.json();
    return response.ok ? succeed<T>(body) : fail(body.error);
  } catch {
    return fail(API_ERROR.network);
  }
}
