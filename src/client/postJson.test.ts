import { afterEach, describe, expect, it, vi } from "vitest";
import { API_ERROR, API_ROUTE } from "@/shared/constants";
import { postJson } from "./postJson";

const reply = (status: number, body: object) =>
  vi.stubGlobal("fetch", async () => Response.json(body, { status }));

afterEach(() => vi.unstubAllGlobals());

describe("postJson", () => {
  it("returns the response body on success", async () => {
    reply(200, { balanceCents: 500 });

    expect(await postJson(API_ROUTE.deposit, {})).toEqual({
      ok: true,
      value: { balanceCents: 500 },
    });
  });

  it("returns the error code sent by the server", async () => {
    reply(402, { error: API_ERROR.paymentFailed });

    expect(await postJson(API_ROUTE.deposit, {})).toEqual({
      ok: false,
      error: API_ERROR.paymentFailed,
    });
  });

  it("reports a server crash as a network error", async () => {
    reply(500, {});

    expect(await postJson(API_ROUTE.deposit, {})).toEqual({
      ok: false,
      error: API_ERROR.network,
    });
  });
});
