import { cookies } from "next/headers";
import { logOut } from "@/server/auth";
import { respond, simulateLatency } from "@/server/http";
import { getSessionToken } from "@/server/session";
import { getStore } from "@/server/store";
import { SESSION_COOKIE } from "@/shared/constants";
import { succeed } from "@/shared/result";

export async function POST() {
  await simulateLatency();

  const token = await getSessionToken();
  if (token) logOut(getStore(), token);
  (await cookies()).delete(SESSION_COOKIE);

  return respond(succeed({}));
}
