import { Link } from "react-router-dom";
import { MOCK_RFPS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function Index() {
  const openCount = MOCK_RFPS.filter((r) => r.status === "open").length;
  const closingSoon = MOCK_RFPS.filter((r) => r.status === "closing_soon").length;

  return (
    <div className="container py-16 max-w-3xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-3 tracking-tight">
          Ethereum Funding<br />Opportunities
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
          Open-source aggregation of grants, bounties, and RFPs across the
          Ethereum ecosystem. Discover opportunities, submit new entries, or
          integrate via our API.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-10">
        <div className="border bg-card p-5">
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
            Total Listings
          </span>
          <p className="text-3xl font-bold mt-1">{MOCK_RFPS.length}</p>
        </div>
        <div className="border bg-card p-5">
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-success">
            Open Now
          </span>
          <p className="text-3xl font-bold mt-1">{openCount}</p>
        </div>
        <div className="border bg-card p-5">
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-accent">
            Closing Soon
          </span>
          <p className="text-3xl font-bold mt-1">{closingSoon}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          to="/discover"
          className="bg-primary text-primary-foreground font-mono text-xs font-bold tracking-widest uppercase px-6 py-3 hover:opacity-90 transition-opacity inline-flex items-center gap-2"
        >
          Browse All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          to="/submit"
          className="border text-foreground font-mono text-xs font-bold tracking-widest uppercase px-6 py-3 hover:bg-muted transition-colors"
        >
          Submit Entry
        </Link>
        <Link
          to="/api"
          className="border text-foreground font-mono text-xs font-bold tracking-widest uppercase px-6 py-3 hover:bg-muted transition-colors"
        >
          API Docs
        </Link>
      </div>
    </div>
  );
}
