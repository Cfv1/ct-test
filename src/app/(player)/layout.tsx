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
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">{children}</main>
      <Providers />
      <Footer />
    </>
  );
}
