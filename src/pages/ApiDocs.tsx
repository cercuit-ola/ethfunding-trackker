import { toast } from "sonner";
import { Copy } from "lucide-react";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/v1/rfps",
    description: "List all RFPs with optional filters",
    params: [
      { name: "category", type: "string", desc: "Filter by category: grant | bounty | rfp" },
      { name: "status", type: "string", desc: "Filter by status: open | closing_soon | closed" },
      { name: "tag", type: "string", desc: "Filter by tag (repeatable)" },
      { name: "q", type: "string", desc: "Full-text search query" },
      { name: "limit", type: "integer", desc: "Max results (default: 50)" },
      { name: "offset", type: "integer", desc: "Pagination offset" },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/rfps/:id",
    description: "Retrieve a single RFP by ID",
    params: [],
  },
  {
    method: "POST",
    path: "/api/v1/rfps",
    description: "Submit a new RFP entry",
    params: [
      { name: "title", type: "string", desc: "Required. Title of the opportunity" },
      { name: "organization", type: "string", desc: "Required. Issuing organization" },
      { name: "category", type: "string", desc: "Required. grant | bounty | rfp" },
      { name: "description", type: "string", desc: "Required. Detailed description" },
      { name: "budget", type: "string", desc: "Budget range or fixed amount" },
      { name: "deadline", type: "string", desc: "ISO 8601 date" },
      { name: "tags", type: "string[]", desc: "Array of topic tags" },
      { name: "link", type: "string", desc: "External URL" },
    ],
  },
  {
    method: "GET",
    path: "/api/v1/tags",
    description: "List all available tags with counts",
    params: [],
  },
  {
    method: "GET",
    path: "/api/v1/stats",
    description: "Aggregated statistics (total open, by category, etc.)",
    params: [],
  },
];

function MethodBadge({ method }: { method: string }) {
  const colors: Record<string, string> = {
    GET: "bg-success text-success-foreground",
    POST: "bg-primary text-primary-foreground",
    PUT: "bg-accent text-accent-foreground",
    DELETE: "bg-destructive text-destructive-foreground",
  };
  return (
    <span className={`font-mono text-[10px] font-bold px-2 py-0.5 ${colors[method] || "bg-muted text-muted-foreground"}`}>
      {method}
    </span>
  );
}

export default function ApiDocs() {
  const handleTry = (method: string, path: string) => {
    const url = `https://api.rfphub.xyz${path}`;
    navigator.clipboard.writeText(`curl -X ${method} "${url}"`);
    toast.success("cURL command copied to clipboard");
  };

  return (
    <div className="container py-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">API Reference</h1>
        <p className="text-sm text-muted-foreground">
          RESTful API for programmatic access to the RFP Hub directory.
        </p>
        <div className="mt-3 font-mono text-xs bg-card border px-3 py-2 inline-block">
          Base URL: <span className="text-primary">https://api.rfphub.xyz/v1</span>
        </div>
      </div>

      <div className="space-y-4">
        {ENDPOINTS.map((ep, i) => (
          <div key={i} className="bg-card border">
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-b">
              <div className="flex items-center gap-3">
                <MethodBadge method={ep.method} />
                <code className="font-mono text-sm text-foreground">{ep.path}</code>
              </div>
              <button
                onClick={() => handleTry(ep.method, ep.path)}
                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-widest uppercase text-primary hover:text-primary/80 transition-colors"
              >
                <Copy className="h-3 w-3" />
                Try
              </button>
            </div>
            <div className="px-5 py-3">
              <p className="text-sm text-muted-foreground mb-3">{ep.description}</p>
              {ep.params.length > 0 && (
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground pb-2 pr-4">Param</th>
                      <th className="text-left font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground pb-2 pr-4">Type</th>
                      <th className="text-left font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground pb-2">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ep.params.map((p) => (
                      <tr key={p.name} className="border-b last:border-0">
                        <td className="py-2 pr-4 font-mono text-primary">{p.name}</td>
                        <td className="py-2 pr-4 font-mono text-muted-foreground">{p.type}</td>
                        <td className="py-2 text-muted-foreground">{p.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
