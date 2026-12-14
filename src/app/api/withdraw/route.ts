import { makeWithdrawal } from "@/server/cashier";
import { respond, withPlayer } from "@/server/http";
import { parseMoneyRequest, readBody } from "@/server/requests";
import { getStore } from "@/server/store";

export function POST(request: Request) {
  return withPlayer(async (player) => {
    const body = parseMoneyRequest(await readBody(request));
    if (!body.ok) return respond(body);

    return respond(makeWithdrawal(getStore(), player.id, body.value));
  });
}
