import { requirePlayer } from "@/server/session";

export default async function HistoryPage() {
  await requirePlayer();

  return <h1>Transaction history</h1>;
}
