import { CoinFlip } from "@/components/game/CoinFlip";
import { RecentBets } from "@/components/game/RecentBets";
import { getGameOffer, getPlayerBalance, getRecentBets } from "@/server/queries";
import { requirePlayer } from "@/server/session";

export default async function GamePage() {
  const player = await requirePlayer();
  const [offer, balanceCents, recentBets] = await Promise.all([
    getGameOffer(),
    getPlayerBalance(player.id),
    getRecentBets(player.id),
  ]);

  return (
    <div className="space-y-6">
      <CoinFlip offer={offer} balanceCents={balanceCents} />
      <RecentBets bets={recentBets} />
    </div>
  );
}
