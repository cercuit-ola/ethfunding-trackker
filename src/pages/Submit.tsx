import { useState } from "react";
import { CATEGORIES } from "@/lib/data";
import { toast } from "sonner";

export default function Submit() {
  const [form, setForm] = useState({
    title: "",
    organization: "",
    category: "developer_tooling",
    budget: "",
    deadline: "",
    tags: "",
    description: "",
    link: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("RFP submitted successfully! (demo mode)");
    setForm({
      title: "",
      organization: "",
      category: "developer_tooling",
      budget: "",
      deadline: "",
      tags: "",
      description: "",
      link: "",
    });
  };

  return (
    <div className="container py-8 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Submit an Opportunity</h1>
        <p className="text-sm text-muted-foreground">
          Add a new grant, bounty, or RFP to the directory.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
              Title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full bg-card border px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
              Organization *
            </label>
            <input
              required
              value={form.organization}
              onChange={(e) => update("organization", e.target.value)}
              className="w-full bg-card border px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full bg-card border px-3 py-2 text-sm focus:outline-none focus:border-primary"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
              Budget
            </label>
            <input
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              placeholder="$10,000–$50,000"
              className="w-full bg-card border px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
              Deadline
            </label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => update("deadline", e.target.value)}
              className="w-full bg-card border px-3 py-2 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
            Tags
          </label>
          <input
            value={form.tags}
            onChange={(e) => update("tags", e.target.value)}
            placeholder="Comma-separated: ZK, Security, L2"
            className="w-full bg-card border px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
            Description *
          </label>
          <textarea
            required
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full bg-card border px-3 py-2 text-sm resize-none focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="font-mono text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1 block">
            External Link
          </label>
          <input
            type="url"
            value={form.link}
            onChange={(e) => update("link", e.target.value)}
            placeholder="https://..."
            className="w-full bg-card border px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="bg-primary text-primary-foreground font-mono text-xs font-bold tracking-widest uppercase px-6 py-3 hover:opacity-90 transition-opacity"
        >
          Submit Entry →
        </button>
      </form>
    </div>
  );
}
