import { GameStat } from "@/components/game/GameStat";
import { Panel } from "@/components/ui/Panel";
import { getGameConfig, getGameOffer } from "@/server/queries";
import { requirePlayer } from "@/server/session";
import { formatAmount } from "@/shared/money";
import { formatMultiplier, formatPercent, houseEdgeBasisPoints, payoutCents } from "@/shared/payout";

export default async function RatesPage() {
  await requirePlayer();
  const [config, offer] = await Promise.all([getGameConfig(), getGameOffer()]);
  const { minCents, maxCents } = config.stakeLimits;
  const sampleStakes = [minCents, minCents * 10, maxCents];

  return (
    <Panel title="Payout rates" subtitle="Coin Flip: how every bet is paid">
      <div className="space-y-6 px-5 py-4 pb-8 md:px-8">
        <dl className="grid grid-cols-2 gap-2 md:grid-cols-3">
          <GameStat label="RTP" value={formatPercent(config.rtpBasisPoints)} />
          <GameStat label="House edge" value={formatPercent(houseEdgeBasisPoints(config))} />
          <GameStat label="Win chance" value={formatPercent(offer.winChanceBasisPoints)} />
          <GameStat label="Multiplier" value={formatMultiplier(offer.multiplierHundredths)} />
          <GameStat label="Min bet" value={formatAmount(minCents)} />
          <GameStat label="Max bet" value={formatAmount(maxCents)} />
        </dl>
        <table className="w-full text-left text-sm">
          <caption className="pb-2 text-left font-heading text-xl uppercase">Payout table</caption>
          <thead className="text-muted">
            <tr>
              <th className="py-2 font-semibold">Stake</th>
              <th className="py-2 font-semibold">Payout on win</th>
              <th className="py-2 font-semibold">Profit on win</th>
            </tr>
          </thead>
          <tbody>
            {sampleStakes.map((stake) => {
              const payout = payoutCents(stake, offer.multiplierHundredths);
              return (
                <tr key={stake} className="border-t border-line">
                  <td className="py-2">{formatAmount(stake)}</td>
                  <td className="py-2">{formatAmount(payout)}</td>
                  <td className="py-2">{formatAmount(payout - stake)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
