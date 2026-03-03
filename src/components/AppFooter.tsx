import { Link } from "react-router-dom";

export function AppFooter() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container py-8">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-primary">
              RFP Hub
            </span>
            <p className="text-xs text-muted-foreground mt-1.5 max-w-sm">
              The canonical index of Ethereum ecosystem funding opportunities.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/api" className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              API Docs
            </Link>
            <Link to="/schema" className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              Schema
            </Link>
            <a href="https://github.com/rfphub" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              GitHub
            </a>
            <Link to="/submit" className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              Submit RFP
            </Link>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t">
          <p className="font-mono text-[10px] text-muted-foreground/60">
            Built for the Ethereum ecosystem · MIT License
          </p>
        </div>
      </div>
      {/* Kente-inspired bar */}
      <div className="flex h-[3px]">
        <div className="flex-1 bg-success" />
        <div className="flex-1 bg-accent" />
        <div className="flex-1 bg-destructive" />
      </div>
    </footer>
  );
}
