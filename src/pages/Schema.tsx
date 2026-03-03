import { useState } from "react";
import { ChevronDown, ChevronRight, Download, Copy, Check } from "lucide-react";
import { toast } from "sonner";

const SCHEMA = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://rfphub.dev/schema/rfp-v0.1.0.json",
  title: "RFP Entry",
  description: "Schema for an RFP Hub funding opportunity entry — v0.1.0",
  type: "object" as const,
  required: ["title", "description", "funder", "categories", "ecosystem", "status", "apply_url"],
};

interface FieldDef {
  name: string;
  type: string;
  required: boolean;
  description: string;
  children?: FieldDef[];
}

const FIELDS: FieldDef[] = [
  { name: "id", type: "string (uuid)", required: false, description: "Unique identifier for the RFP entry" },
  { name: "schema_version", type: "string", required: false, description: "Schema version used (e.g. '0.1.0')" },
  { name: "title", type: "string", required: true, description: "Title of the funding opportunity" },
  { name: "description", type: "string", required: true, description: "Full description of the opportunity" },
  {
    name: "funder", type: "object", required: true, description: "Issuing organization details",
    children: [
      { name: "name", type: "string", required: true, description: "Organization name" },
      { name: "program", type: "string", required: false, description: "Specific program or round name" },
      { name: "verified", type: "boolean", required: false, description: "Whether the funder is verified by RFP Hub" },
      { name: "url", type: "string (uri)", required: false, description: "Funder website URL" },
      { name: "logo_url", type: "string (uri)", required: false, description: "URL to funder logo image" },
    ],
  },
  { name: "categories", type: "array<string>", required: true, description: "Category tags: developer_tooling, infrastructure, community_growth, daos_governance, defi, privacy_zk" },
  { name: "ecosystem", type: "array<string>", required: true, description: "Ecosystem tags: ethereum_l1, layer_2, cross_chain" },
  { name: "tags", type: "array<string>", required: false, description: "Additional topic tags for discoverability" },
  {
    name: "budget", type: "object", required: false, description: "Budget details for the opportunity",
    children: [
      { name: "type", type: "string", required: false, description: "Budget type: fixed | range | open" },
      { name: "min_usd", type: "number", required: false, description: "Minimum budget in USD" },
      { name: "max_usd", type: "number", required: false, description: "Maximum budget in USD" },
      { name: "currency", type: "string", required: false, description: "Currency code (e.g. 'USD', 'ETH')" },
      { name: "token", type: "string", required: false, description: "Token symbol if paid in token (e.g. 'ARB', 'OP')" },
    ],
  },
  { name: "opens_at", type: "string (date-time)", required: false, description: "When the opportunity opens for applications" },
  { name: "closes_at", type: "string (date-time)", required: false, description: "Application deadline" },
  { name: "status", type: "string", required: true, description: "Current status: open | closing_soon | closed" },
  { name: "duration_months", type: "number", required: false, description: "Expected project duration in months" },
  { name: "apply_url", type: "string (uri)", required: true, description: "External URL to apply" },
  { name: "requirements", type: "array<string>", required: false, description: "List of requirements for applicants" },
  { name: "eligibility", type: "array<string>", required: false, description: "Eligibility criteria" },
  {
    name: "resources", type: "array<object>", required: false, description: "Related links and resources",
    children: [
      { name: "label", type: "string", required: true, description: "Display label for the resource" },
      { name: "url", type: "string (uri)", required: true, description: "Resource URL" },
    ],
  },
  {
    name: "provenance", type: "object", required: false, description: "Data provenance and verification info",
    children: [
      { name: "submitted_by", type: "string", required: false, description: "Who submitted this entry" },
      { name: "submitted_at", type: "string (date-time)", required: false, description: "When the entry was submitted" },
      { name: "verified", type: "boolean", required: false, description: "Whether the entry has been verified" },
      { name: "verified_at", type: "string (date-time)", required: false, description: "When the entry was verified" },
      { name: "source_url", type: "string (uri)", required: false, description: "Original source URL" },
      { name: "last_synced", type: "string (date-time)", required: false, description: "Last sync timestamp" },
    ],
  },
  { name: "created_at", type: "string (date-time)", required: false, description: "Timestamp of creation" },
  { name: "updated_at", type: "string (date-time)", required: false, description: "Timestamp of last update" },
];

const EXAMPLE_JSON = {
  id: "esp-zk-001",
  schema_version: "0.1.0",
  title: "ZK-SNARK Prover Optimization for Client-Side Verification",
  description: "The Ethereum Foundation seeks teams to build optimized ZK-SNARK provers...",
  funder: {
    name: "Ethereum Foundation",
    program: "Ecosystem Support Program",
    verified: true,
    url: "https://esp.ethereum.foundation",
    logo_url: "https://ethereum.org/ef-logo.png",
  },
  categories: ["privacy_zk"],
  ecosystem: ["ethereum_l1"],
  tags: ["ZK", "Cryptography", "Performance"],
  budget: {
    type: "range",
    min_usd: 50000,
    max_usd: 120000,
    currency: "USD",
    token: null,
  },
  opens_at: "2026-02-15T00:00:00Z",
  closes_at: "2026-06-30T23:59:59Z",
  status: "open",
  duration_months: 6,
  apply_url: "https://esp.ethereum.foundation/apply",
  requirements: [
    "Working prototype with 10x proving time reduction",
    "Browser-compatible WASM build",
  ],
  eligibility: [
    "Open to individuals and teams worldwide",
    "Prior ZK experience required",
  ],
  resources: [
    { label: "ESP Grants Portal", url: "https://esp.ethereum.foundation" },
  ],
  provenance: {
    submitted_by: "rfphub-bot",
    submitted_at: "2026-02-15T12:00:00Z",
    verified: true,
    verified_at: "2026-02-16T08:30:00Z",
    source_url: "https://esp.ethereum.foundation/wishlist",
    last_synced: "2026-03-01T10:00:00Z",
  },
  created_at: "2026-02-15T12:00:00Z",
  updated_at: "2026-03-01T10:00:00Z",
};

function TypeBadge({ type }: { type: string }) {
  const base = type.split(" ")[0].replace(/<.*>/, "");
  const colorMap: Record<string, string> = {
    string: "bg-primary/10 text-primary",
    number: "bg-accent/10 text-accent",
    boolean: "bg-success/10 text-success",
    object: "bg-[hsl(270,60%,55%)]/10 text-[hsl(270,60%,55%)]",
    array: "bg-[hsl(185,80%,40%)]/10 text-[hsl(185,80%,40%)]",
  };
  const cls = colorMap[base] || "bg-muted text-muted-foreground";
  return (
    <span className={`font-mono text-[10px] px-1.5 py-0.5 ${cls}`}>
      {type}
    </span>
  );
}

function FieldRow({
  field,
  depth = 0,
  activeField,
  onSelect,
}: {
  field: FieldDef;
  depth?: number;
  activeField: string | null;
  onSelect: (name: string) => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = field.children && field.children.length > 0;
  const isActive = activeField === field.name;
  const fullPath = field.name;

  return (
    <div>
      <button
        onClick={() => {
          onSelect(fullPath);
          if (hasChildren) setExpanded(!expanded);
        }}
        className={`w-full text-left flex items-center gap-2 py-1.5 px-2 hover:bg-muted/50 transition-colors ${
          isActive ? "bg-primary/5 border-l-2 border-l-primary" : "border-l-2 border-l-transparent"
        }`}
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />
          )
        ) : (
          <span className="w-3 shrink-0" />
        )}
        <span className="font-mono text-xs text-primary">{field.name}</span>
        <TypeBadge type={field.type} />
        {field.required && (
          <span className="h-1.5 w-1.5 rounded-full bg-destructive shrink-0" title="Required" />
        )}
        <span className="text-[11px] text-muted-foreground truncate ml-auto max-w-[40%] text-right">
          {field.description}
        </span>
      </button>
      {hasChildren && expanded && (
        <div>
          {field.children!.map((child) => (
            <FieldRow
              key={child.name}
              field={child}
              depth={depth + 1}
              activeField={activeField}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function highlightJson(json: string, activeField: string | null): JSX.Element[] {
  return json.split("\n").map((line, i) => {
    const keyMatch = line.match(/"([^"]+)":/);
    const isHighlighted = activeField && keyMatch && keyMatch[1] === activeField;

    return (
      <div
        key={i}
        className={`${isHighlighted ? "bg-primary/10 border-l-2 border-l-primary -ml-[2px] pl-[2px]" : ""}`}
      >
        {line.split(/("(?:[^"\\]|\\.)*")/g).map((part, j) => {
          if (j % 2 === 1) {
            if (line.indexOf(part) < line.indexOf(":") && line.includes(":")) {
              return <span key={j} className="text-primary">{part}</span>;
            }
            return <span key={j} className="text-success">{part}</span>;
          }
          if (/\b(true|false|null)\b/.test(part)) {
            return (
              <span key={j}>
                {part.split(/\b(true|false|null)\b/).map((seg, k) =>
                  /^(true|false|null)$/.test(seg) ? (
                    <span key={k} className="text-accent">{seg}</span>
                  ) : /\d+/.test(seg) ? (
                    <span key={k}>{seg.split(/(\d+)/).map((n, l) =>
                      /^\d+$/.test(n) ? <span key={l} className="text-accent">{n}</span> : <span key={l} className="text-muted-foreground">{n}</span>
                    )}</span>
                  ) : (
                    <span key={k} className="text-muted-foreground">{seg}</span>
                  )
                )}
              </span>
            );
          }
          if (/\d+/.test(part)) {
            return (
              <span key={j}>
                {part.split(/(\d+)/).map((seg, k) =>
                  /^\d+$/.test(seg) ? (
                    <span key={k} className="text-accent">{seg}</span>
                  ) : (
                    <span key={k} className="text-muted-foreground">{seg}</span>
                  )
                )}
              </span>
            );
          }
          return <span key={j} className="text-muted-foreground">{part}</span>;
        })}
      </div>
    );
  });
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  toast.success(`Downloaded ${filename}`);
}

function jsonToYaml(obj: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (obj === null || obj === undefined) return `${pad}null\n`;
  if (typeof obj === "boolean") return `${pad}${obj}\n`;
  if (typeof obj === "number") return `${pad}${obj}\n`;
  if (typeof obj === "string") return `${pad}"${obj}"\n`;
  if (Array.isArray(obj)) {
    if (obj.length === 0) return `${pad}[]\n`;
    return obj.map((item) => {
      if (typeof item === "object" && item !== null) {
        const inner = jsonToYaml(item, indent + 1).trimStart();
        return `${pad}- ${inner}`;
      }
      return `${pad}- ${JSON.stringify(item)}\n`;
    }).join("");
  }
  if (typeof obj === "object") {
    return Object.entries(obj as Record<string, unknown>).map(([k, v]) => {
      if (typeof v === "object" && v !== null && !Array.isArray(v)) {
        return `${pad}${k}:\n${jsonToYaml(v, indent + 1)}`;
      }
      if (Array.isArray(v)) {
        return `${pad}${k}:\n${jsonToYaml(v, indent + 1)}`;
      }
      return `${pad}${k}: ${JSON.stringify(v)}\n`;
    }).join("");
  }
  return `${pad}${String(obj)}\n`;
}

export default function Schema() {
  const [activeField, setActiveField] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const jsonStr = JSON.stringify(EXAMPLE_JSON, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    toast.success("JSON copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container py-6 md:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">RFP Object Standard</h1>
          <p className="text-sm text-muted-foreground">
            The canonical schema for RFP Hub entries. All fields, types, and constraints.
          </p>
        </div>
        <div className="relative">
          <select
            className="font-mono text-[10px] font-bold tracking-widest uppercase bg-card border px-3 py-2 text-muted-foreground appearance-none pr-8 cursor-pointer"
            defaultValue="0.1.0"
          >
            <option value="0.1.0">v0.1.0</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* LEFT: Field tree */}
        <div className="bg-card border overflow-hidden">
          <div className="px-4 py-2.5 border-b bg-muted/50 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
              Field Explorer
            </span>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-destructive" />
              <span className="font-mono text-[10px] text-muted-foreground">= required</span>
            </div>
          </div>
          <div className="overflow-y-auto max-h-[600px]">
            {FIELDS.map((field) => (
              <FieldRow
                key={field.name}
                field={field}
                activeField={activeField}
                onSelect={setActiveField}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Live JSON */}
        <div className="bg-card border overflow-hidden">
          <div className="px-4 py-2.5 border-b bg-muted/50 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
              Example Object
            </span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="font-mono text-[11px] leading-5 p-4 overflow-x-auto overflow-y-auto max-h-[600px]">
            {highlightJson(jsonStr, activeField)}
          </pre>
        </div>
      </div>

      {/* Download buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            const fullSchema = { ...SCHEMA, properties: {} };
            downloadFile(JSON.stringify(fullSchema, null, 2), "rfp-schema-v0.1.0.json", "application/json");
          }}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-mono text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 hover:opacity-90 transition-opacity"
        >
          <Download className="h-3.5 w-3.5" />
          Download Schema (JSON)
        </button>
        <button
          onClick={() => {
            downloadFile(jsonToYaml(EXAMPLE_JSON), "rfp-schema-v0.1.0.yaml", "text/yaml");
          }}
          className="inline-flex items-center gap-2 border bg-card text-foreground font-mono text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 hover:bg-muted transition-colors"
        >
          <Download className="h-3.5 w-3.5" />
          Download Schema (YAML)
        </button>
      </div>
    </div>
  );
}
