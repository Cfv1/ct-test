import { Banner } from "@/components/layout/Banner";
import { CashierForm } from "@/components/cashier/CashierForm";
import { getCashierSettings, getPlayerBalance } from "@/server/queries";
import { requirePlayer } from "@/server/session";
import { TRANSACTION_TYPE } from "@/shared/constants";

export default async function WithdrawPage() {
  const player = await requirePlayer();
  const balanceCents = await getPlayerBalance(player.id);
  const { limits } = await getCashierSettings();

  return (
    <div className="space-y-6 md:space-y-21.75">
      <Banner title="Withdraw" description="Withdraw securely with your bank" />
      <CashierForm type={TRANSACTION_TYPE.withdrawal} balanceCents={balanceCents} limits={limits} />
    </div>
  );
}
