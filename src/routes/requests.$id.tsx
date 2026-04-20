import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { requests } from "@/lib/mock-data";
import { PriorityBadge, RequestStatusBadge, TrustBadge, GenericBadge } from "@/components/badges";
import { ArrowLeft, MapPin, Users, AlertTriangle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/requests/$id")({
  loader: ({ params }) => {
    const r = requests.find((x) => x.id === params.id);
    if (!r) throw notFound();
    return { request: r };
  },
  component: RequestDetail,
  notFoundComponent: () => (
    <div className="rounded-2xl border bg-card p-10 text-center">
      <p className="text-sm font-medium">Request not found</p>
      <Link to="/requests" className="mt-2 inline-block text-xs text-primary">← Back to requests</Link>
    </div>
  ),
});

function Bar({ label, value, tone = "primary" }: { label: string; value: number; tone?: "primary" | "warning" | "info" | "success" }) {
  const c = { primary: "bg-primary", warning: "bg-warning", info: "bg-info", success: "bg-success" }[tone];
  return (
    <div>
      <div className="mb-1 flex justify-between text-[11px] text-muted-foreground"><span>{label}</span><span className="font-medium text-foreground">{value}/100</span></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full ${c}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function RequestDetail() {
  const { request: r } = Route.useLoaderData();
  return (
    <>
      <Link to="/requests" className="mb-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to requests
      </Link>
      <PageHeader
        title={r.title}
        description={`${r.id} · created ${new Date(r.createdAt).toLocaleString()}`}
        actions={
          <>
            <Button variant="outline">Reassign</Button>
            <Button>Approve & dispatch</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <PriorityBadge value={r.priority} />
              <RequestStatusBadge value={r.status} />
              <TrustBadge value={r.trustScore} />
              <GenericBadge>{r.category}</GenericBadge>
              {r.cluster && <GenericBadge t="info">Cluster: {r.cluster}</GenericBadge>}
            </div>
            <h3 className="mb-2 text-sm font-semibold">Description</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{r.description}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Requester</p>
                <p className="mt-1 text-sm font-medium">{r.requester}</p>
              </div>
              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Pincode</p>
                <p className="mt-1 text-sm font-medium">{r.pincode}</p>
              </div>
              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">City</p>
                <p className="mt-1 text-sm font-medium">{r.city}</p>
              </div>
              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Beneficiaries</p>
                <p className="mt-1 text-sm font-medium">{r.beneficiaries}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4 text-primary" /> Location</h3>
            <div className="flex h-56 items-center justify-center rounded-xl bg-gradient-soft text-xs text-muted-foreground">
              Map view available on the dashboard · {r.lat.toFixed(3)}, {r.lng.toFixed(3)}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI priority breakdown</h3>
            <div className="space-y-3">
              <Bar label="Urgency signal" value={r.priority === "critical" ? 95 : r.priority === "high" ? 78 : r.priority === "medium" ? 55 : 30} tone="warning" />
              <Bar label="Vulnerability index" value={Math.min(95, r.beneficiaries / 10)} tone="info" />
              <Bar label="Cluster severity" value={r.cluster ? 82 : 40} tone="primary" />
              <Bar label="Verification confidence" value={r.trustScore} tone="success" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-primary" /> Trust score explanation</h3>
            <ul className="space-y-2 text-[13px]">
              <li className="flex justify-between"><span className="text-muted-foreground">Account age</span><span className="font-medium text-success">+18</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Verified org</span><span className="font-medium text-success">+24</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Past completions</span><span className="font-medium text-success">+30</span></li>
              <li className="flex justify-between"><span className="text-muted-foreground">Anomaly signals</span><span className="font-medium text-destructive">−{100 - r.trustScore}</span></li>
            </ul>
          </div>

          {r.cluster && (
            <div className="rounded-2xl border bg-card p-5 shadow-soft">
              <h3 className="mb-2 text-sm font-semibold">Cluster grouping</h3>
              <p className="text-[13px] text-muted-foreground">Grouped with other requests in <span className="font-medium text-foreground">{r.cluster}</span> for batch dispatch.</p>
              <div className="mt-3 space-y-2">
                {requests.filter((x) => x.cluster === r.cluster && x.id !== r.id).map((x) => (
                  <Link to={`/requests/${x.id}` as string} key={x.id} className="block rounded-lg bg-surface-muted p-2.5 text-[12px] hover:bg-primary-soft">
                    <div className="font-medium">{x.title}</div>
                    <div className="text-[11px] text-muted-foreground">{x.id} · {x.pincode}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {r.status === "escalated" && (
            <div className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-4">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-destructive" />
              <div>
                <p className="text-sm font-semibold text-destructive">Auto-escalated</p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">No volunteer accepted within 18 minutes. Coordinator action required.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
