import { Icon } from "./Icon";

const PLACEHOLDER_COUNT = 9;

export function Providers() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <section className="rounded-xl border border-accent/50 bg-surface p-5">
        <div className="flex items-center gap-3">
          <Icon name="star" />
          <div>
            <p className="text-xs font-bold tracking-widest text-accent uppercase">Test / The game makers</p>
            <h2 className="font-heading text-2xl font-extrabold uppercase">Providers</h2>
          </div>
        </div>
        <ul className="mt-4 flex gap-2 overflow-hidden" aria-hidden>
          {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
            <li key={index} className="h-10 w-20 shrink-0 rounded-control border border-line bg-field" />
          ))}
        </ul>
      </section>
    </div>
  );
}
