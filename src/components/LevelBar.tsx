export function LevelBar() {
  return (
    <div className="border-t border-line">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2 text-xs">
        <p>
          Level <span className="font-bold">7</span>
        </p>
        <div className="h-1 flex-1 rounded-full bg-field">
          <div className="h-full w-4/5 rounded-full bg-primary" />
        </div>
        <span className="text-muted">82%</span>
        <p className="rounded-control border border-line px-3 py-1">
          <span className="block text-muted uppercase">Next</span>
          <span className="font-bold">10 FS</span>
        </p>
      </div>
    </div>
  );
}
