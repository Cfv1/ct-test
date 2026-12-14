import { NextResponse, type NextRequest } from "next/server";
import { ROUTE, SESSION_COOKIE } from "@/shared/constants";

export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();

  return NextResponse.redirect(new URL(ROUTE.login, request.url));
}

export const config = {
  matcher: ["/game", "/deposit", "/withdraw", "/history", "/rates"],
};
