import Link from "next/link";
import { ROUTE } from "@/shared/constants";
import { formatAmount } from "@/shared/money";
import type { Cents } from "@/shared/types";
import { Decorative } from "./Decorative";
import { Icon } from "./Icon";
import { LevelBar } from "./LevelBar";
import { Logo } from "./Logo";
import { MainMenu } from "./MainMenu";

const DECORATIVE_LINKS = ["Sports", "Live casino", "Rewards"];

const DECORATIVE_ICONS = [
  { name: "globe", badge: null },
  { name: "gift", badge: 2 },
  { name: "bell", badge: 2 },
] as const;

type HeaderProps = {
  balanceCents: Cents;
  email: string;
};

export function Header({ balanceCents, email }: HeaderProps) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="relative mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <Logo />
        <nav className="mx-auto hidden items-center gap-8 text-sm text-muted lg:flex">
          <Link href={ROUTE.game} className="hover:text-foreground">
            Casino
          </Link>
          {DECORATIVE_LINKS.map((label) => (
            <Decorative key={label}>{label}</Decorative>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="hidden gap-2 md:flex">
            {DECORATIVE_ICONS.map(({ name, badge }) => (
              <Decorative key={name}>
                <span className="relative block rounded-control border border-line p-1.5">
                  <Icon name={name} />
                  {badge && (
                    <span className="absolute -top-2 -right-1 rounded-full bg-accent px-1 text-xs font-bold">{badge}</span>
                  )}
                </span>
              </Decorative>
            ))}
          </div>
          <p className="rounded-control border border-line px-3 py-1.5 text-sm font-bold">{formatAmount(balanceCents)}</p>
          <Link href={ROUTE.deposit} className="rounded-control bg-primary px-4 py-2 text-sm font-semibold">
            Deposit
          </Link>
          <MainMenu initials={email.slice(0, 2).toUpperCase()} />
        </div>
      </div>
      <LevelBar />
    </header>
  );
}
