import { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { MOCK_RFPS, type Rfp, type RfpCategory, type RfpStatus, type RfpEcosystem } from "@/lib/data";
import { RfpCard } from "@/components/RfpCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { RfpModal } from "@/components/RfpModal";
import { ExportDropdown } from "@/components/ExportDropdown";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

type SortOption = "deadline" | "recent" | "budget";

const SORT_LABELS: Record<SortOption, string> = {
  deadline: "Deadline Soonest",
  recent: "Recently Added",
  budget: "Budget High→Low",
};

const PAGE_SIZE = 4;

export default function Discover() {
  const isMobile = useIsMobile();
  const [search, setSearch] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<RfpStatus[]>([]);
  const [selectedFunders, setSelectedFunders] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<RfpCategory[]>([]);
  const [selectedEcosystems, setSelectedEcosystems] = useState<RfpEcosystem[]>([]);
  const [sort, setSort] = useState<SortOption>("deadline");
  const [sortOpen, setSortOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedRfp, setSelectedRfp] = useState<Rfp | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" focuses search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const toggle = <T,>(arr: T[], val: T) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const filtered = useMemo(() => {
    let results = MOCK_RFPS.filter((rfp) => {
      if (search) {
        const q = search.toLowerCase();
        if (!rfp.title.toLowerCase().includes(q) && !rfp.funder.toLowerCase().includes(q) && !rfp.description.toLowerCase().includes(q)) return false;
      }
      if (selectedStatuses.length && !selectedStatuses.includes(rfp.status)) return false;
      if (selectedFunders.length && !selectedFunders.includes(rfp.funder)) return false;
      if (selectedCategories.length && !selectedCategories.includes(rfp.category)) return false;
      if (selectedEcosystems.length && !selectedEcosystems.includes(rfp.ecosystem)) return false;
      return true;
    });

    results.sort((a, b) => {
      if (sort === "deadline") return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      if (sort === "recent") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.budgetNum - a.budgetNum;
    });

    return results;
  }, [search, selectedStatuses, selectedFunders, selectedCategories, selectedEcosystems, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openCount = filtered.filter((r) => r.status === "open").length;
  const activeFilterCount = selectedStatuses.length + selectedFunders.length + selectedCategories.length + selectedEcosystems.length;

  const filterSidebarProps = {
    selectedStatuses,
    selectedFunders,
    selectedCategories,
    selectedEcosystems,
    onStatusToggle: (s: RfpStatus) => { setSelectedStatuses(toggle(selectedStatuses, s)); setPage(1); },
    onFunderToggle: (f: string) => { setSelectedFunders(toggle(selectedFunders, f)); setPage(1); },
    onCategoryToggle: (c: RfpCategory) => { setSelectedCategories(toggle(selectedCategories, c)); setPage(1); },
    onEcosystemToggle: (e: RfpEcosystem) => { setSelectedEcosystems(toggle(selectedEcosystems, e)); setPage(1); },
    onClearAll: () => {
      setSelectedStatuses([]);
      setSelectedFunders([]);
      setSelectedCategories([]);
      setSelectedEcosystems([]);
      setPage(1);
    },
  };

  return (
    <>
      <div className="container py-4 md:py-8">
        {/* Mobile filter button */}
        {isMobile && (
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 mb-3 font-mono text-[10px] font-bold tracking-widest uppercase border px-3 py-2 bg-card text-muted-foreground hover:text-foreground transition-colors w-full justify-center"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-primary text-primary-foreground px-1.5 py-0.5 text-[9px]">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        {/* Mobile filter sheet */}
        {isMobile && (
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetContent side="left" className="w-[300px] p-4 overflow-y-auto">
              <SheetHeader className="mb-4">
                <SheetTitle className="font-mono text-xs tracking-widest uppercase">Filters</SheetTitle>
              </SheetHeader>
              <FilterSidebar {...filterSidebarProps} />
            </SheetContent>
          </Sheet>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          {!isMobile && <FilterSidebar {...filterSidebarProps} />}

          <div className="flex-1 min-w-0">
            {/* search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                ref={searchRef}
                type="text"
                placeholder='Search by title, funder, or keyword... (press "/" to focus)'
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full bg-card border px-10 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>

            {/* sort + meta + export */}
            <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
              <p className="font-mono text-[11px] text-muted-foreground">
                <span className="text-foreground font-bold">{openCount} open</span> opportunities ·{" "}
                {filtered.length} total · last synced 4 min ago
              </p>

              <div className="flex items-center gap-2">
                <ExportDropdown data={filtered} />
                <div className="relative">
                  <button
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground border px-3 py-1.5 bg-card transition-colors"
                  >
                    {SORT_LABELS[sort]}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-card border z-20 min-w-[180px]">
                      {(Object.entries(SORT_LABELS) as [SortOption, string][]).map(([key, label]) => (
                        <button
                          key={key}
                          onClick={() => { setSort(key); setSortOpen(false); }}
                          className={`block w-full text-left font-mono text-[10px] tracking-wider uppercase px-3 py-2 hover:bg-muted transition-colors ${sort === key ? "text-primary font-bold" : "text-muted-foreground"}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* cards */}
            <div className="space-y-3">
              {paged.length === 0 ? (
                <div className="border bg-card p-12 text-center">
                  <p className="font-mono text-xs text-muted-foreground mb-2">
                    No matching opportunities found.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Try broader filters or{" "}
                    <a href="/submit" className="text-primary hover:underline">submit a new RFP</a>.
                  </p>
                </div>
              ) : (
                paged.map((rfp) => (
                  <RfpCard key={rfp.id} rfp={rfp} onClick={() => setSelectedRfp(rfp)} />
                ))
              )}
            </div>

            {/* pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 border bg-card text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`font-mono text-xs px-3 py-1.5 border transition-colors ${
                      p === page
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 border bg-card text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <RfpModal rfp={selectedRfp} onClose={() => setSelectedRfp(null)} />
    </>
  );
}
