import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import { getPlayerBalance } from "@/server/queries";
import { requirePlayer } from "@/server/session";

export default async function PlayerLayout({ children }: LayoutProps<"/">) {
  const player = await requirePlayer();
  const balanceCents = await getPlayerBalance(player.id);

  return (
    <>
      <Header balanceCents={balanceCents} email={player.email} />
      <div className="page-glow">
        <main className="page-container space-y-6 py-6.5 md:pb-36">{children}</main>
      </div>
      <Providers />
      <Footer />
    </>
  );
}
