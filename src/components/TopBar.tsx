export function TopBar() {
  return (
    <div className="bg-foreground text-background border-b border-foreground">
      <div className="container flex items-center justify-between h-7 text-[10px]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-mono font-bold tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            API Live
          </span>
          <span className="font-mono text-background/50">v0.1.0-beta</span>
          <span className="font-mono text-background/40 hidden sm:inline">api.rfphub.xyz/v1</span>
        </div>
        <div className="font-mono text-background/50 hidden sm:block">
          Opens 23 Feb 2026 · Closes 23 Apr 2026
        </div>
      </div>
    </div>
  );
}
