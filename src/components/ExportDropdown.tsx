import { useState, useRef, useEffect } from "react";
import { Download, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import type { Rfp } from "@/lib/data";

interface ExportDropdownProps {
  data: Rfp[];
}

export function ExportDropdown({ data }: ExportDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rfp-export.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported as JSON");
    setOpen(false);
  };

  const exportCsv = () => {
    const headers = ["id", "title", "funder", "category", "ecosystem", "status", "budget", "deadline"];
    const rows = data.map((r) =>
      [r.id, r.title, r.funder, r.category, r.ecosystem, r.status, r.budget, r.deadline]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rfp-export.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported as CSV");
    setOpen(false);
  };

  const copyApiUrl = () => {
    navigator.clipboard.writeText("https://api.rfphub.xyz/v1/rfps");
    toast.success("API URL copied to clipboard");
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground border px-3 py-1.5 bg-card transition-colors"
      >
        <Download className="h-3 w-3" />
        Export
        <ChevronDown className="h-3 w-3" />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-card border z-20 min-w-[180px]">
          <button onClick={exportJson} className="block w-full text-left font-mono text-[10px] tracking-wider uppercase px-3 py-2 text-muted-foreground hover:bg-muted transition-colors">
            Export as JSON
          </button>
          <button onClick={exportCsv} className="block w-full text-left font-mono text-[10px] tracking-wider uppercase px-3 py-2 text-muted-foreground hover:bg-muted transition-colors">
            Export as CSV
          </button>
          <button onClick={copyApiUrl} className="block w-full text-left font-mono text-[10px] tracking-wider uppercase px-3 py-2 text-muted-foreground hover:bg-muted transition-colors">
            Copy API URL
          </button>
        </div>
      )}
    </div>
  );
}
