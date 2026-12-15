import type { ReactNode } from "react";

type PanelProps = {
  title: string;
  subtitle: string;
  aside?: ReactNode;
  children: ReactNode;
};

export function Panel({ title, subtitle, aside, children }: PanelProps) {
  return (
    <section className="mx-auto w-full max-w-210 rounded-card border border-primary/20 bg-surface shadow-card">
      <div className="flex items-center justify-between gap-4 rounded-card border-b border-line bg-background px-5 py-6 md:px-8">
        <div>
          <h2 className="text-3xl font-black md:text-title md:leading-12">{title}</h2>
          <p className="text-sm leading-6.5">{subtitle}</p>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
