import { Icon } from "../ui/Icon";

export function LevelBar() {
  return (
    <div className="rounded-b-4xl border-y border-line bg-background">
      <div className="page-container flex h-13.75 items-center gap-3">
        <p className="flex items-center gap-1 font-level text-level">
          Level <span className="font-sans text-chip font-bold text-foreground">7</span>
        </p>
        <div className="h-1.25 flex-1 bg-foreground/7">
          <div className="h-full w-41/50 bg-linear-to-r from-primary/53 to-primary" />
        </div>
        <span className="text-micro text-level">82%</span>
        <div className="flex h-8.5 w-21.5 items-center gap-1.75 border border-accent/44 bg-primary/14 pl-2">
          <Icon name="target" className="size-4.5 text-accent" />
          <p className="font-bold">
            <span className="block text-nano tracking-wider text-faint uppercase">Next</span>
            <span className="block text-micro leading-none">10 FS</span>
          </p>
        </div>
      </div>
    </div>
  );
}
