import { Banner } from "@/components/Banner";
import { CashierForm } from "@/components/CashierForm";
import { getCashierSettings, getPlayerBalance } from "@/server/queries";
import { requirePlayer } from "@/server/session";
import { TRANSACTION_TYPE } from "@/shared/constants";

export default async function WithdrawPage() {
  const player = await requirePlayer();
  const balanceCents = await getPlayerBalance(player.id);
  const { limits } = await getCashierSettings();

  return (
    <>
      <Banner title="Withdraw" description="Withdraw securely with your bank" />
      <CashierForm type={TRANSACTION_TYPE.withdrawal} balanceCents={balanceCents} limits={limits} />
    </>
  );
}
