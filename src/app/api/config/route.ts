import { gameConfig, walletLimits } from "@/server/config";
import { respond, withPlayer } from "@/server/http";
import { succeed } from "@/shared/result";

export function GET() {
  return withPlayer(() => respond(succeed({ game: gameConfig, walletLimits })));
}
