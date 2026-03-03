import { useEffect, useCallback } from "react";
import { X, ExternalLink, ShieldCheck, Clock } from "lucide-react";
import type { Rfp } from "@/lib/data";
import { CATEGORY_META, ECOSYSTEM_META } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

interface RfpModalProps {
  rfp: Rfp | null;
  onClose: () => void;
}

export function RfpModal({ rfp, onClose }: RfpModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (rfp) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [rfp, handleKeyDown]);

  if (!rfp) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      {/* overlay */}
      <div className="absolute inset-0 bg-foreground/40 animate-in fade-in duration-200" />

      {/* panel */}
      <div
        className="relative w-full max-w-2xl bg-card border-l overflow-y-auto animate-in slide-in-from-right duration-300 max-md:max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="sticky top-0 bg-card border-b px-4 sm:px-6 py-4 z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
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
              <h2 className="text-lg font-bold leading-tight">{rfp.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 p-1 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* meta */}
        <div className="px-4 sm:px-6 py-4 border-b">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={rfp.status} />
            <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-muted px-2 py-0.5">
              <Clock className="h-3 w-3" />
              {rfp.deadline}
            </span>
            <span className="font-mono text-[10px] font-bold bg-muted px-2 py-0.5">
              {rfp.budget}
            </span>
            <span className="font-mono text-[10px] border px-2 py-0.5 text-primary border-primary">
              {CATEGORY_META[rfp.category].label}
            </span>
            <span className="font-mono text-[10px] border px-2 py-0.5 text-muted-foreground">
              {ECOSYSTEM_META[rfp.ecosystem]}
            </span>
          </div>
        </div>

        {/* body */}
        <div className="px-4 sm:px-6 py-5 space-y-6">
          {/* description */}
          <section>
            <h3 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">
              Description
            </h3>
            <p className="text-sm leading-relaxed text-foreground">{rfp.description}</p>
          </section>

          {/* requirements */}
          {rfp.requirements.length > 0 && (
            <section>
              <h3 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">
                Requirements
              </h3>
              <ul className="space-y-1.5">
                {rfp.requirements.map((r, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-muted-foreground shrink-0">—</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* eligibility */}
          {rfp.eligibility.length > 0 && (
            <section>
              <h3 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">
                Eligibility
              </h3>
              <ul className="space-y-1.5">
                {rfp.eligibility.map((e, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-muted-foreground shrink-0">—</span>
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* resources */}
          {rfp.resources.length > 0 && (
            <section>
              <h3 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2">
                Resources
              </h3>
              <div className="space-y-1">
                {rfp.resources.map((r, i) => (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="h-3 w-3 shrink-0" />
                    {r.label}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* footer */}
        <div className="sticky bottom-0 bg-card border-t px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="h-3 w-3 text-success" />
            <span className="font-mono text-[10px]">
              Verified · Last synced 4 min ago · {rfp.id}
            </span>
          </div>
          <a
            href={rfp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground font-mono text-[11px] font-bold tracking-widest uppercase px-4 py-2 hover:opacity-90 transition-opacity"
          >
            Apply at Source
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
