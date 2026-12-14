import { requirePlayer } from "@/server/session";

export default async function GamePage() {
  await requirePlayer();

  return <h1>Coin Flip</h1>;
}
