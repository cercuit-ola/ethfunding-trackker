import type { RfpStatus } from "@/lib/data";

const STATUS_STYLES: Record<RfpStatus, string> = {
  open: "bg-success text-success-foreground",
  closing_soon: "bg-accent text-accent-foreground",
  closed: "bg-muted text-muted-foreground",
};

const STATUS_LABELS: Record<RfpStatus, string> = {
  open: "OPEN",
  closing_soon: "CLOSING SOON",
  closed: "CLOSED",
};

export function StatusBadge({ status }: { status: RfpStatus }) {
  return (
    <span
      className={`font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 uppercase inline-block ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
