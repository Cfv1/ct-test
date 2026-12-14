import { requirePlayer } from "@/server/session";

export default async function RatesPage() {
  await requirePlayer();

  return <h1>Payout rates</h1>;
}
