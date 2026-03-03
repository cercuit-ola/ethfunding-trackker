import { ShieldCheck, ExternalLink } from "lucide-react";
import type { Rfp } from "@/lib/data";
import { CATEGORY_META, ECOSYSTEM_META } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

interface RfpCardProps {
  rfp: Rfp;
  onClick: () => void;
}

export function RfpCard({ rfp, onClick }: RfpCardProps) {
  const catMeta = CATEGORY_META[rfp.category];

  return (
    <article
      onClick={onClick}
      className={`bg-card border border-l-[3px] ${catMeta.color} p-4 sm:p-5 hover:border-primary/30 transition-colors cursor-pointer group`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_160px] gap-3 sm:gap-4">
        {/* left */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
              {rfp.funder}
            </span>
            {rfp.verified && (
              <span className="inline-flex items-center gap-0.5 font-mono text-[9px] font-bold tracking-wider uppercase text-primary">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </span>
            )}
          </div>
          <h3 className="text-sm sm:text-base font-semibold leading-snug mb-1.5 group-hover:text-primary transition-colors">
            {rfp.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
            {rfp.description}
          </p>
          <div className="flex gap-1.5 flex-wrap">
            <span className="font-mono text-[10px] border px-1.5 py-0.5 text-primary border-primary/40">
              {catMeta.label}
            </span>
            <span className="font-mono text-[10px] bg-muted px-1.5 py-0.5 text-muted-foreground">
              {ECOSYSTEM_META[rfp.ecosystem]}
            </span>
            {rfp.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] bg-muted px-1.5 py-0.5 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* right */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between sm:text-right gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
          <StatusBadge status={rfp.status} />
          <div className="space-y-1">
            <div className="font-mono text-[10px] text-muted-foreground">{rfp.deadline}</div>
            <div className="font-mono text-xs font-bold text-foreground">{rfp.budget}</div>
          </div>
          <a
            href={rfp.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-widest uppercase text-primary hover:underline"
          >
            Apply
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
