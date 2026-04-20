import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Filter, Plus, Search } from "lucide-react";
import { requests } from "@/lib/mock-data";
import { PriorityBadge, RequestStatusBadge, TrustBadge, GenericBadge } from "@/components/badges";

export const Route = createFileRoute("/requests/")({
  component: RequestsPage,
});

const categoryEmoji: Record<string, string> = {
  food: "🍱", medical: "🩺", shelter: "🏠", education: "📚", rescue: "🚨", supplies: "📦",
};

function RequestsPage() {
  return (
    <>
      <PageHeader
        title="Requests"
        description="All community needs across pincodes — auto-prioritized by AI."
        actions={
          <>
            <Button variant="outline" className="gap-1.5"><Filter className="h-4 w-4" /> Filters</Button>
            <Button className="gap-1.5"><Plus className="h-4 w-4" /> New request</Button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { l: "Total", v: 1248, t: "text-foreground" },
          { l: "New", v: 84, t: "text-info" },
          { l: "In progress", v: 312, t: "text-primary" },
          { l: "Escalated", v: 7, t: "text-destructive" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border bg-card p-4 shadow-soft">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</p>
            <p className={`mt-1 text-xl font-semibold ${s.t}`}>{s.v}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border bg-card shadow-soft">
        <div className="flex flex-wrap items-center gap-2 border-b p-4">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search title or pincode…" className="h-9 pl-9" />
          </div>
          <select className="h-9 rounded-md border bg-card px-3 text-sm">
            <option>Status: All</option><option>New</option><option>Assigned</option><option>Escalated</option>
          </select>
          <select className="h-9 rounded-md border bg-card px-3 text-sm">
            <option>Priority: All</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
          </select>
          <select className="h-9 rounded-md border bg-card px-3 text-sm">
            <option>Pincode: All</option><option>400001</option><option>110001</option><option>560001</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 font-medium">Request</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Location</th>
                <th className="px-5 py-3 font-medium">Priority</th>
                <th className="px-5 py-3 font-medium">Trust</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="group border-b transition-colors last:border-b-0 hover:bg-surface-muted">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{categoryEmoji[r.category]}</span>
                      <div>
                        <Link to={`/requests/${r.id}` as string} className="font-medium hover:text-primary">{r.title}</Link>
                        <div className="text-[11px] text-muted-foreground">{r.id} · {r.beneficiaries} beneficiaries</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><GenericBadge>{r.category}</GenericBadge></td>
                  <td className="px-5 py-3.5">
                    <div className="text-[13px]">{r.city}</div>
                    <div className="text-[11px] text-muted-foreground">{r.pincode}{r.cluster ? ` · ${r.cluster}` : ""}</div>
                  </td>
                  <td className="px-5 py-3.5"><PriorityBadge value={r.priority} /></td>
                  <td className="px-5 py-3.5"><TrustBadge value={r.trustScore} /></td>
                  <td className="px-5 py-3.5"><RequestStatusBadge value={r.status} /></td>
                  <td className="px-5 py-3.5 pr-5 text-right">
                    <Link to={`/requests/${r.id}` as string} className="text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">Open →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
