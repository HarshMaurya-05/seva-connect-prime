import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { volunteers, tasks } from "@/lib/mock-data";
import { Star, Trophy, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { GenericBadge } from "@/components/badges";

export const Route = createFileRoute("/volunteers")({
  component: VolunteersPage,
});

const availTone = {
  available: "bg-success/10 text-success",
  busy: "bg-warning/15 text-[color:var(--warning-foreground)]",
  offline: "bg-muted text-muted-foreground",
};

function Bar({ value, tone = "primary" }: { value: number; tone?: "primary" | "success" | "info" }) {
  const c = { primary: "bg-primary", success: "bg-success", info: "bg-info" }[tone];
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
      <div className={`h-full rounded-full ${c}`} style={{ width: `${value}%` }} />
    </div>
  );
}

function VolunteersPage() {
  const [selected, setSelected] = useState(volunteers[0].id);
  const v = volunteers.find((x) => x.id === selected)!;
  const vTasks = tasks.filter((t) => t.volunteerId === v.id);

  return (
    <>
      <PageHeader
        title="Volunteers"
        description="Trusted community responders ranked by reliability and impact."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Input placeholder="Search volunteer or skill…" className="mb-3 h-10 max-w-xs" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {volunteers.map((vol) => (
              <button
                key={vol.id}
                onClick={() => setSelected(vol.id)}
                className={`group rounded-2xl border bg-card p-4 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card ${vol.id === selected ? "ring-2 ring-primary/40" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground">
                      {vol.avatar}
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card ${vol.availability === "available" ? "bg-success" : vol.availability === "busy" ? "bg-warning" : "bg-muted-foreground/40"}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold">{vol.name}</p>
                      <span className="flex items-center gap-0.5 text-[11px] font-medium">
                        <Star className="h-3 w-3 fill-warning text-warning" /> {vol.rating}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">#{vol.rank} · {vol.completedTasks} tasks · {vol.pincode}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {vol.skills.slice(0, 2).map((s) => (
                        <GenericBadge key={s}>{s}</GenericBadge>
                      ))}
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${availTone[vol.availability]}`}>{vol.availability}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-base font-semibold text-primary-foreground">{v.avatar}</div>
              <div>
                <h3 className="text-base font-semibold">{v.name}</h3>
                <p className="text-[11px] text-muted-foreground">Rank #{v.rank} · {v.completedTasks} completed tasks</p>
              </div>
              <Trophy className="ml-auto h-5 w-5 text-warning" />
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="flex items-center gap-1 text-muted-foreground"><Sparkles className="h-3 w-3" /> Reliability</span><span className="font-medium">{v.reliability}</span></div>
                <Bar value={v.reliability} tone="primary" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="flex items-center gap-1 text-muted-foreground"><ShieldCheck className="h-3 w-3" /> Trust score</span><span className="font-medium">{v.trustScore}</span></div>
                <Bar value={v.trustScore} tone="success" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="flex items-center gap-1 text-muted-foreground"><Star className="h-3 w-3" /> Avg rating</span><span className="font-medium">{v.rating}/5</span></div>
                <Bar value={v.rating * 20} tone="info" />
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {v.skills.map((s) => <GenericBadge key={s} t="primary">{s}</GenericBadge>)}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h4 className="mb-3 text-sm font-semibold">Assigned tasks</h4>
            {vTasks.length === 0 ? (
              <p className="text-xs text-muted-foreground">No active assignments.</p>
            ) : (
              <ul className="space-y-2">
                {vTasks.map((t) => (
                  <li key={t.id} className="rounded-lg bg-surface-muted p-3">
                    <p className="text-[13px] font-medium">{t.title}</p>
                    <p className="text-[11px] text-muted-foreground">{t.id} · due {new Date(t.dueAt).toLocaleString()}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h4 className="mb-2 text-sm font-semibold">Recent feedback</h4>
            <p className="text-[12px] italic text-muted-foreground">"Punctual, kind and well-prepared. A reliable presence in difficult moments."</p>
            <p className="mt-2 text-[11px] text-muted-foreground">— Helping Hands NGO · 2 days ago</p>
          </div>
        </div>
      </div>
    </>
  );
}
