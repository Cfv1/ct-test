"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { postJson } from "@/client/postJson";
import { API_ROUTE, ROUTE } from "@/shared/constants";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

const LINKS = [
  { href: ROUTE.game, label: "Game" },
  { href: ROUTE.deposit, label: "Deposit" },
  { href: ROUTE.withdraw, label: "Withdraw" },
  { href: ROUTE.history, label: "History" },
  { href: ROUTE.rates, label: "Rates" },
];

export function MainMenu({ initials }: { initials: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  async function logOut() {
    const result = await postJson(API_ROUTE.logout, {});
    if (result.ok) router.replace(ROUTE.login);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full text-compact font-bold md:bg-foreground md:text-background"
      >
        <span className="md:hidden">
          <Icon name="menu" />
        </span>
        <span className="hidden md:inline">{initials}</span>
      </button>
      {isOpen && (
        <nav className="absolute top-full right-0 left-0 z-10 flex flex-col gap-3 border border-line bg-surface p-4 md:right-8 md:left-auto md:w-56">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className={`text-sm ${pathname === href ? "font-bold text-foreground" : "text-muted"}`}
            >
              {label}
            </Link>
          ))}
          <Button variant="outline" onClick={logOut}>
            Log out
          </Button>
        </nav>
      )}
    </>
  );
}
