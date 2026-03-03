import {
  STATUSES,
  FUNDERS_WITH_COUNTS,
  CATEGORIES,
  ECOSYSTEMS,
  type RfpCategory,
  type RfpStatus,
  type RfpEcosystem,
} from "@/lib/data";

interface FilterSidebarProps {
  selectedStatuses: RfpStatus[];
  selectedFunders: string[];
  selectedCategories: RfpCategory[];
  selectedEcosystems: RfpEcosystem[];
  onStatusToggle: (s: RfpStatus) => void;
  onFunderToggle: (f: string) => void;
  onCategoryToggle: (c: RfpCategory) => void;
  onEcosystemToggle: (e: RfpEcosystem) => void;
  onClearAll: () => void;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-2.5">
      {children}
    </h3>
  );
}

function CheckboxItem({
  checked,
  label,
  count,
  onChange,
}: {
  checked: boolean;
  label: string;
  count?: number;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group py-0.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="accent-[hsl(var(--primary))] h-3.5 w-3.5"
      />
      <span className="text-xs group-hover:text-foreground text-muted-foreground flex-1 truncate">
        {label}
      </span>
      {count !== undefined && (
        <span className="font-mono text-[10px] text-muted-foreground/60">{count}</span>
      )}
    </label>
  );
}

export function FilterSidebar({
  selectedStatuses,
  selectedFunders,
  selectedCategories,
  selectedEcosystems,
  onStatusToggle,
  onFunderToggle,
  onCategoryToggle,
  onEcosystemToggle,
  onClearAll,
}: FilterSidebarProps) {
  const hasFilters =
    selectedStatuses.length > 0 ||
    selectedFunders.length > 0 ||
    selectedCategories.length > 0 ||
    selectedEcosystems.length > 0;

  return (
    <aside className="w-full md:w-[260px] shrink-0 md:sticky md:top-20 md:self-start space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
          Filters
        </h2>
        {hasFilters && (
          <button
            onClick={onClearAll}
            className="font-mono text-[10px] text-primary hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Status */}
      <div>
        <SectionLabel>Status</SectionLabel>
        <div className="space-y-0.5">
          {STATUSES.map((s) => (
            <CheckboxItem
              key={s.value}
              checked={selectedStatuses.includes(s.value)}
              label={s.label}
              count={s.count}
              onChange={() => onStatusToggle(s.value)}
            />
          ))}
        </div>
      </div>

      {/* Funder */}
      <div>
        <SectionLabel>Funder</SectionLabel>
        <div className="space-y-0.5">
          {FUNDERS_WITH_COUNTS.map((f) => (
            <CheckboxItem
              key={f.name}
              checked={selectedFunders.includes(f.name)}
              label={f.name}
              count={f.count}
              onChange={() => onFunderToggle(f.name)}
            />
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <SectionLabel>Category</SectionLabel>
        <div className="space-y-0.5">
          {CATEGORIES.map((c) => (
            <CheckboxItem
              key={c.value}
              checked={selectedCategories.includes(c.value)}
              label={c.label}
              onChange={() => onCategoryToggle(c.value)}
            />
          ))}
        </div>
      </div>

      {/* Ecosystem */}
      <div>
        <SectionLabel>Ecosystem</SectionLabel>
        <div className="space-y-0.5">
          {ECOSYSTEMS.map((e) => (
            <CheckboxItem
              key={e.value}
              checked={selectedEcosystems.includes(e.value)}
              label={e.label}
              onChange={() => onEcosystemToggle(e.value)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
