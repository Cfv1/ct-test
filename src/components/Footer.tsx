import { Decorative } from "./Decorative";

const COLUMNS = [
  { title: "Casino", items: ["Rewards", "Games", "Banking", "Profile"] },
  { title: "Support", items: ["FAQ", "Responsible gaming", "Terms", "Customer support"] },
];

const BADGES = ["GCB", "18+", "Peluuri.fi"];

const LANGUAGES = [
  { label: "Bulgarian", isActive: false },
  { label: "English", isActive: true },
];

export function Footer() {
  return (
    <footer className="bg-surface text-sm text-muted">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="col-span-2 space-y-4 md:col-span-1">
            <p>Every possibility starts with a first move. Play clearly and responsibly.</p>
            <ul className="flex gap-2 text-xs font-bold text-foreground">
              {BADGES.map((badge) => (
                <li key={badge} className="rounded-control border border-line px-2 py-1">
                  {badge}
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map(({ title, items }) => (
            <div key={title}>
              <h3 className="mb-3 text-xs font-bold text-foreground uppercase">{title}</h3>
              <Decorative>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Decorative>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-3 text-xs font-bold text-foreground uppercase">Language</h3>
            <Decorative>
              <ul className="space-y-2">
                {LANGUAGES.map(({ label, isActive }) => (
                  <li
                    key={label}
                    className={`rounded-control border px-3 py-1.5 ${isActive ? "border-accent text-foreground" : "border-line"}`}
                  >
                    {label}
                  </li>
                ))}
              </ul>
            </Decorative>
          </div>
        </div>
        <p className="mt-8 border-t border-line pt-4 text-xs">
          Demo project, no real money. Gambling is only for players aged 18 and over. Play responsibly.
        </p>
        <p className="mt-2 text-xs">© 2026 Test. All rights reserved.</p>
      </div>
    </footer>
  );
}
