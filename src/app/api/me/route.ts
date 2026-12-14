import { getBalance } from "@/server/cashier";
import { respond, withPlayer } from "@/server/http";
import { getStore } from "@/server/store";
import { succeed } from "@/shared/result";

export function GET() {
  return withPlayer(({ id, email }) =>
    respond(succeed({ email, balanceCents: getBalance(getStore().read(), id) })),
  );
}
