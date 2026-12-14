import type { ReactNode } from "react";

export function Decorative({ children }: { children: ReactNode }) {
  return <div className="cursor-default opacity-50 select-none">{children}</div>;
}
