import { placeBet } from "@/server/cashier";
import { respond, withPlayer } from "@/server/http";
import { parseBetRequest, readBody } from "@/server/requests";
import { getStore } from "@/server/store";

export function POST(request: Request) {
  return withPlayer(async (player) => {
    const body = parseBetRequest(await readBody(request));
    if (!body.ok) return respond(body);

    return respond(placeBet(getStore(), player.id, body.value));
  });
}
