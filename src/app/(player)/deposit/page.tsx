import { requirePlayer } from "@/server/session";

export default async function DepositPage() {
  await requirePlayer();

  return <h1>Deposit</h1>;
}
