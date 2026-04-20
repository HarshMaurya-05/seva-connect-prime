import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { StatCard } from "@/components/stat-card";
import { LiveMap } from "@/components/live-map";
import { Inbox, ListChecks, CheckCircle2, Sparkles, ArrowUpRight, AlertTriangle, Activity, Users, Flag } from "lucide-react";
import { activity, requests, volunteers } from "@/lib/mock-data";
import { PriorityBadge, RequestStatusBadge } from "@/components/badges";
import { Button } from "@/components/ui/button";
import { useRole } from "@/lib/role-context";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

const iconMap = {
  accept: CheckCircle2, escalate: AlertTriangle, approve: CheckCircle2,
  flag: Flag, create: Inbox, rating: Activity,
};
const iconTone = {
  accept: "text-success bg-success/10",
  escalate: "text-destructive bg-destructive/10",
  approve: "text-success bg-success/10",
  flag: "text-destructive bg-destructive/10",
  create: "text-info bg-info/10",
  rating: "text-primary bg-primary-soft",
};

function Dashboard() {
  const { role } = useRole();
  const urgent = requests.filter((r) => r.priority === "critical" || r.priority === "high").slice(0, 4);

  return (
    <>
      <PageHeader
        title={role === "volunteer" ? "Welcome back, Justinus" : "Operations dashboard"}
        description="Real-time view of community needs, assignments and impact."
        actions={
          <>
            <Button variant="outline" className="gap-1.5"><Sparkles className="h-4 w-4 text-primary" /> AI summary</Button>
            <Link to="/requests"><Button className="gap-1.5">View requests <ArrowUpRight className="h-4 w-4" /></Button></Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total requests" value="1,248" delta="12.4%" tone="primary" icon={<Inbox className="h-5 w-5" />} />
        <StatCard label="Active tasks" value="86" delta="4.1%" tone="info" icon={<ListChecks className="h-5 w-5" />} />
        <StatCard label="Completed (7d)" value="412" delta="9.7%" tone="success" icon={<CheckCircle2 className="h-5 w-5" />} />
        <StatCard label="Impact score" value="92.4" delta="2.1pt" tone="warning" icon={<Sparkles className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border bg-card p-5 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold">Live request map</h3>
              <p className="text-xs text-muted-foreground">Pincode-clustered active requests across India</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive" /> Critical</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> High</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-info" /> Medium</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Low</span>
            </div>
          </div>
          <LiveMap height={420} />
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent activity</h3>
            <span className="flex items-center gap-1 text-[11px] text-success"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Live</span>
          </div>
          <ul className="space-y-3">
            {activity.map((a) => {
              const Icon = iconMap[a.type];
              return (
                <li key={a.id} className="flex items-start gap-3">
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconTone[a.type]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] leading-snug">{a.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{a.ts}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border bg-card shadow-soft">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold">Urgent requests</h3>
              <p className="text-xs text-muted-foreground">Auto-prioritized by urgency × trust</p>
            </div>
            <Link to="/requests" className="text-xs font-medium text-primary hover:underline">View all →</Link>
          </div>
          <ul className="divide-y">
            {urgent.map((r) => (
              <li key={r.id} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-surface-muted">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Inbox className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium">{r.title}</p>
                    {r.status === "escalated" && <span className="text-[10px] font-semibold uppercase tracking-wider text-destructive">⚡ Escalated</span>}
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{r.city} · {r.pincode} · {r.beneficiaries} people</p>
                </div>
                <PriorityBadge value={r.priority} />
                <RequestStatusBadge value={r.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Volunteer availability</h3>
            <Users className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-success/10 p-3">
              <p className="text-xl font-semibold text-success">{volunteers.filter((v) => v.availability === "available").length}</p>
              <p className="text-[11px] text-muted-foreground">Available</p>
            </div>
            <div className="rounded-xl bg-warning/15 p-3">
              <p className="text-xl font-semibold text-[color:var(--warning-foreground)]">{volunteers.filter((v) => v.availability === "busy").length}</p>
              <p className="text-[11px] text-muted-foreground">Busy</p>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <p className="text-xl font-semibold text-muted-foreground">{volunteers.filter((v) => v.availability === "offline").length}</p>
              <p className="text-[11px] text-muted-foreground">Offline</p>
            </div>
          </div>
          <div className="mt-4 space-y-2.5">
            {volunteers.slice(0, 4).map((v) => (
              <div key={v.id} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary">{v.avatar}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium">{v.name}</p>
                  <p className="text-[11px] text-muted-foreground">★ {v.rating} · {v.completedTasks} tasks</p>
                </div>
                <span className={`h-2 w-2 rounded-full ${v.availability === "available" ? "bg-success" : v.availability === "busy" ? "bg-warning" : "bg-muted-foreground/40"}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
