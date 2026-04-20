import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { tasks, requests, volunteers } from "@/lib/mock-data";
import { PriorityBadge, TaskStatusBadge, ProofBadge } from "@/components/badges";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, AlertTriangle, Clock, User } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/tasks")({
  component: TasksPage,
});

function TasksPage() {
  const [selected, setSelected] = useState(tasks[0].id);
  const task = tasks.find((t) => t.id === selected)!;
  const req = requests.find((r) => r.id === task.requestId);
  const vol = volunteers.find((v) => v.id === task.volunteerId);

  return (
    <>
      <PageHeader
        title="Tasks"
        description="Assignments, escalations and proof-of-work verification."
        actions={<Button variant="outline">Export</Button>}
      />

      <Tabs defaultValue="all">
        <TabsList className="bg-surface-muted">
          <TabsTrigger value="all">All ({tasks.length})</TabsTrigger>
          <TabsTrigger value="mine">Assigned to me</TabsTrigger>
          <TabsTrigger value="open">Available</TabsTrigger>
          <TabsTrigger value="escalated">
            Escalated
            <span className="ml-1.5 rounded-full bg-destructive/15 px-1.5 text-[10px] font-semibold text-destructive">
              {tasks.filter((t) => t.escalated).length}
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
            <div className="lg:col-span-2 rounded-2xl border bg-card shadow-soft">
              <ul className="divide-y">
                {tasks.map((t) => {
                  const r = requests.find((x) => x.id === t.requestId);
                  const active = t.id === selected;
                  return (
                    <li key={t.id}>
                      <button
                        onClick={() => setSelected(t.id)}
                        className={`w-full p-4 text-left transition-colors ${active ? "bg-primary-soft/60" : "hover:bg-surface-muted"}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-medium">{t.title}</p>
                              {t.escalated && <AlertTriangle className="h-3.5 w-3.5 text-destructive" />}
                            </div>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">{t.id} · {r?.city}</p>
                          </div>
                          <PriorityBadge value={t.priority} />
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <TaskStatusBadge value={t.status} />
                          <ProofBadge value={t.proofStatus} />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-2xl border bg-card p-5 shadow-soft">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold">{task.title}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{task.id} · {req?.id}</p>
                  </div>
                  <div className="flex gap-2">
                    <PriorityBadge value={task.priority} />
                    <TaskStatusBadge value={task.status} />
                  </div>
                </div>
                {task.escalated && (
                  <div className="mb-3 flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-[12px] text-destructive">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    Auto-escalated. SLA exceeded — please reassign or expedite.
                  </div>
                )}
                <p className="text-[13px] leading-relaxed text-muted-foreground">{req?.description}</p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-surface-muted p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Volunteer</p>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      {vol?.name ?? "Unassigned"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-muted p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Due</p>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium">
                      <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                      {new Date(task.dueAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-muted p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Pincode</p>
                    <p className="mt-1 text-[13px] font-medium">{req?.pincode}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-5 shadow-soft">
                <h4 className="mb-3 text-sm font-semibold">Timeline</h4>
                <ol className="relative space-y-3 border-l border-border pl-4">
                  {task.timeline.map((e, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
                      <p className="text-[13px] font-medium">{e.label}</p>
                      <p className="text-[11px] text-muted-foreground">{e.ts} · {e.actor}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border bg-card p-5 shadow-soft">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="flex items-center gap-2 text-sm font-semibold">
                    <ImageIcon className="h-4 w-4 text-primary" /> Proof of work
                  </h4>
                  <ProofBadge value={task.proofStatus} />
                </div>
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed bg-surface-muted py-8 text-center transition-colors hover:border-primary/40 hover:bg-primary-soft/40">
                  <Upload className="h-5 w-5 text-primary" />
                  <p className="text-sm font-medium">Drag & drop image, or click to upload</p>
                  <p className="text-[11px] text-muted-foreground">JPG/PNG up to 10MB</p>
                  <input type="file" className="hidden" />
                </label>
                <div className="mt-3 flex justify-end gap-2">
                  <Button variant="outline" size="sm">Reject</Button>
                  <Button size="sm">Approve proof</Button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="mine" className="mt-4">
          <div className="rounded-2xl border bg-card p-10 text-center text-sm text-muted-foreground">
            Showing tasks assigned to you. Switch to Volunteer role from the topbar to test this view.
          </div>
        </TabsContent>
        <TabsContent value="open" className="mt-4">
          <div className="rounded-2xl border bg-card p-10 text-center text-sm text-muted-foreground">
            Available tasks waiting for acceptance.
          </div>
        </TabsContent>
        <TabsContent value="escalated" className="mt-4">
          <div className="rounded-2xl border bg-card p-10 text-center text-sm text-muted-foreground">
            Filtered to escalated tasks only.
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
