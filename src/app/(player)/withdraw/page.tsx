import { requirePlayer } from "@/server/session";

export default async function WithdrawPage() {
  await requirePlayer();

  return <h1>Withdraw</h1>;
}
