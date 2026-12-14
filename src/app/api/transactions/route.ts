import { listTransactions } from "@/server/history";
import { respond, withPlayer } from "@/server/http";
import { getStore } from "@/server/store";
import { succeed } from "@/shared/result";

export function GET(request: Request) {
  return withPlayer((player) => {
    const requested = Number(new URL(request.url).searchParams.get("page"));
    const page = Number.isInteger(requested) && requested > 0 ? requested : 1;

    return respond(succeed(listTransactions(getStore().read(), player.id, page)));
  });
}
