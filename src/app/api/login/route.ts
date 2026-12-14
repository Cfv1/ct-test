import { cookies } from "next/headers";
import { logIn } from "@/server/auth";
import { sessionLifetimeSeconds } from "@/server/config";
import { respond, simulateLatency } from "@/server/http";
import { parseCredentials, readBody } from "@/server/requests";
import { getStore } from "@/server/store";
import { SESSION_COOKIE } from "@/shared/constants";
import { succeed } from "@/shared/result";

export async function POST(request: Request) {
  await simulateLatency();

  const credentials = parseCredentials(await readBody(request));
  if (!credentials.ok) return respond(credentials);

  const { email, password } = credentials.value;
  const token = logIn(getStore(), email, password);
  if (!token.ok) return respond(token);

  (await cookies()).set(SESSION_COOKIE, token.value, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: sessionLifetimeSeconds,
  });

  return respond(succeed({ email }));
}
