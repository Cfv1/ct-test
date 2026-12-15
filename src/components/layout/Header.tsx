import Link from "next/link";
import { ROUTE } from "@/shared/constants";
import { formatAmount } from "@/shared/money";
import type { Cents } from "@/shared/types";
import { Decorative } from "./Decorative";
import { Icon } from "../ui/Icon";
import { LevelBar } from "./LevelBar";
import { Logo } from "./Logo";
import { MainMenu } from "./MainMenu";

const DECORATIVE_LINKS = [
  { label: "Sports", hasDot: false },
  { label: "Live casino", hasDot: false },
  { label: "Rewards", hasDot: true },
];

const DECORATIVE_ICONS = [
  { name: "wheel", badge: null },
  { name: "gift", badge: 2 },
  { name: "bell", badge: 2 },
] as const;

type HeaderProps = {
  balanceCents: Cents;
  email: string;
};

export function Header({ balanceCents, email }: HeaderProps) {
  return (
    <header className="bg-surface">
      <div className="border-y border-line bg-background">
        <div className="page-container relative flex h-18.5 items-center pt-2">
          <Logo />
          <nav className="ml-47.5 hidden items-center gap-12 pl-12 font-medium whitespace-nowrap text-muted xl:flex">
            <Link href={ROUTE.game} className="flex items-center gap-1.5 hover:text-foreground">
              <NavDot />
              Casino
            </Link>
            {DECORATIVE_LINKS.map(({ label, hasDot }) => (
              <Decorative key={label}>
                <span className="flex items-center gap-1.5">
                  <NavDot isVisible={hasDot} />
                  {label}
                </span>
              </Decorative>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2.25">
            <p className="flex h-10 items-center rounded-control border border-foreground/18 px-3 text-sm font-bold">
              {formatAmount(balanceCents)}
            </p>
            <div className="hidden gap-2.25 md:flex">
              {DECORATIVE_ICONS.map(({ name, badge }) => (
                <Decorative key={name}>
                  <span className="relative flex size-10 items-center justify-center rounded-control border border-foreground/18">
                    <Icon name={name} />
                    {badge && (
                      <span className="absolute -top-1.5 left-6.5 flex size-4.5 items-center justify-center rounded-full bg-accent text-badge font-black">
                        {badge}
                      </span>
                    )}
                  </span>
                </Decorative>
              ))}
            </div>
            <Link
              href={ROUTE.deposit}
              className="flex h-10 items-center justify-center rounded-control bg-primary px-4 text-sm font-bold md:w-31.75 md:text-base"
            >
              Deposit
            </Link>
            <MainMenu initials={email.slice(0, 2).toUpperCase()} />
          </div>
        </div>
      </div>
      <LevelBar />
    </header>
  );
}

function NavDot({ isVisible = false }: { isVisible?: boolean }) {
  return <span className={`size-1.75 rounded-full bg-primary ${isVisible ? "" : "invisible"}`} />;
}
