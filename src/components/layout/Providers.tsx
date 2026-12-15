import { Icon } from "../ui/Icon";

const PLACEHOLDER_COUNT = 10;

export function Providers() {
  return (
    <div className="bg-background">
      <div className="page-container pb-14">
        <section className="providers-glow rounded-panel border border-accent/42 px-5 pt-8 pb-6.25 md:-translate-x-0.75 md:pr-8 md:pl-12">
          <div className="flex items-center gap-3.5">
            <Icon name="star" className="size-7.5" />
            <div>
              <p className="text-base font-extrabold tracking-eyebrow text-accent uppercase">Test / The game makers</p>
              <h2 className="pt-1.5 font-heading text-heading leading-none tracking-heading uppercase">Providers</h2>
            </div>
          </div>
          <div className="relative mt-5.25">
            <ul className="flex h-19 gap-3.5 overflow-hidden px-0.75 pt-0.75" aria-hidden>
              {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
                <li key={index} className="h-14.5 w-28 shrink-0 border-2 border-primary/40 bg-foreground/4" />
              ))}
            </ul>
            <div className="absolute inset-y-0 right-0 w-12 bg-linear-to-r from-transparent to-background" />
          </div>
        </section>
      </div>
    </div>
  );
}
