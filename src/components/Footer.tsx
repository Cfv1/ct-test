import { Decorative } from "./Decorative";
import { Icon } from "./Icon";

const COLUMNS = [
  { title: "Casino", items: ["Rewards", "Games", "Banking", "Profile"] },
  { title: "Support", items: ["FAQ", "Responsible gaming", "Terms", "Customer support"] },
];

const LANGUAGES = [
  { flag: "🇧🇬", label: "Bulgarian", isActive: false },
  { flag: "🇬🇧", label: "English", isActive: true },
];

export function Footer() {
  return (
    <footer className="bg-raised">
      <div className="page-container pt-14 pb-6">
        <div className="lg:footer-columns grid grid-cols-2 gap-6 lg:min-h-51.75 lg:gap-12">
          <div className="col-span-2 pt-4.5 lg:col-span-1">
            <p className="max-w-90 text-note leading-5.75 text-white/56">
              Every possibility starts with a first move. Play clearly and responsibly.
            </p>
            <ul className="mt-4.5 flex h-16 items-center gap-3 font-black text-white">
              <li className="flex h-6.75 w-12 items-center justify-center bg-licence text-xs">GCB</li>
              <li className="flex size-9 items-center justify-center rounded-full border-2 text-xs">18+</li>
              <li className="rounded-md border border-white/20 px-2.5 py-1.5 font-level text-micro font-extrabold text-white/72">
                Peluuri.fi
              </li>
            </ul>
          </div>
          {COLUMNS.map(({ title, items }) => (
            <div key={title}>
              <h3 className="mb-5.25 text-label font-extrabold tracking-column text-white uppercase">{title}</h3>
              <Decorative>
                <ul className="space-y-2.75 text-white/58">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Decorative>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-2.75 flex items-center gap-1.5 text-label font-extrabold tracking-column text-white uppercase">
              <Icon name="globe" className="size-3.5" />
              Language
            </h3>
            <Decorative>
              <ul className="space-y-2 text-compact font-bold">
                {LANGUAGES.map(({ flag, label, isActive }) => (
                  <li
                    key={label}
                    className={`flex h-10 items-center gap-2 rounded-option border px-3.25 ${
                      isActive ? "border-accent bg-accent/12 text-white" : "border-white/15 bg-white/3 text-white/70"
                    }`}
                  >
                    <span className="text-base">{flag}</span>
                    {label}
                    {isActive && <span className="ml-auto text-accent">✓</span>}
                  </li>
                ))}
              </ul>
            </Decorative>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-fine leading-4.5 text-white/38">
          Demo project, no real money. Gambling is only for players aged 18 and over. Play responsibly.
        </p>
        <p className="mt-4 border-t border-white/8 pt-4.25 pb-8 text-fine text-white/46">© 2026 Test. All rights reserved.</p>
      </div>
    </footer>
  );
}
