import Link from "next/link";
import { HistoryList } from "@/components/HistoryList";
import { getHistoryPage } from "@/server/queries";
import { requirePlayer } from "@/server/session";
import { ROUTE } from "@/shared/constants";

export default async function HistoryPage({ searchParams }: PageProps<"/history">) {
  const player = await requirePlayer();
  const requested = Number((await searchParams).page);
  const { items, page, pageCount } = await getHistoryPage(
    player.id,
    Number.isInteger(requested) && requested > 0 ? requested : 1,
  );

  return (
    <>
      <h1 className="font-heading font-extrabold text-3xl">Transaction history</h1>
      <HistoryList items={items} />
      <nav className="flex items-center justify-between text-sm">
        {page > 1 ? <Link href={`${ROUTE.history}?page=${page - 1}`}>← Newer</Link> : <span />}
        <span className="text-muted">
          Page {page} of {pageCount}
        </span>
        {page < pageCount ? <Link href={`${ROUTE.history}?page=${page + 1}`}>Older →</Link> : <span />}
      </nav>
    </>
  );
}
