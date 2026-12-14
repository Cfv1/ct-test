import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ROUTE, SESSION_COOKIE } from "@/shared/constants";
import { findPlayerByToken } from "./auth";
import { getStore } from "./store";

export async function getSessionToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function getSessionPlayer() {
  const token = await getSessionToken();
  return token ? findPlayerByToken(getStore(), token) : null;
}

export async function requirePlayer() {
  const player = await getSessionPlayer();
  if (!player) redirect(ROUTE.login);

  return player;
}
