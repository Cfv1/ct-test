import type { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-xl rounded-xl border border-line bg-surface p-4 sm:p-6">
      {children}
    </section>
  );
}
