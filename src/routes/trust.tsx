import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { ShieldAlert, ShieldCheck, ShieldX, AlertTriangle, Eye } from "lucide-react";
import { requests, volunteers } from "@/lib/mock-data";
import { TrustBadge, GenericBadge } from "@/components/badges";

export const Route = createFileRoute("/trust")({
  component: TrustPage,
});

function TrustPage() {
  const flagged = requests.filter((r) => r.trustScore < 50);
  const suspicious = volunteers.filter((v) => v.trustScore < 80).slice(0, 3);

  return (
    <>
      <PageHeader title="Trust & safety" description="Fraud signals, anomalies and verification controls." />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Healthy accounts</p>
              <p className="text-xl font-semibold">94.2%</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/15 text-[color:var(--warning-foreground)]"><ShieldAlert className="h-5 w-5" /></div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Under review</p>
              <p className="text-xl font-semibold">17</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive"><ShieldX className="h-5 w-5" /></div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">High-risk</p>
              <p className="text-xl font-semibold">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card shadow-soft">
          <div className="border-b px-5 py-4">
            <h3 className="text-sm font-semibold">Flagged requests</h3>
            <p className="text-xs text-muted-foreground">Low trust score · likely fraud or duplication</p>
          </div>
          <ul className="divide-y">
            {flagged.length === 0 && <li className="p-6 text-center text-xs text-muted-foreground">No flagged requests right now.</li>}
            {flagged.map((r) => (
              <li key={r.id} className="flex items-start gap-3 px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{r.id} · {r.requester} · {r.city}</p>
                  <ul className="mt-2 space-y-0.5 text-[11px] text-muted-foreground">
                    <li>• New account, no verification</li>
                    <li>• Beneficiary count unusually high ({r.beneficiaries})</li>
                    <li>• Same pincode cluster as REQ-2041</li>
                  </ul>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <TrustBadge value={r.trustScore} />
                  <Link to={`/requests/${r.id}` as string} className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline">
                    <Eye className="h-3 w-3" /> Review
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border bg-card shadow-soft">
          <div className="border-b px-5 py-4">
            <h3 className="text-sm font-semibold">Suspicious users</h3>
            <p className="text-xs text-muted-foreground">Trust score below threshold</p>
          </div>
          <ul className="divide-y">
            {suspicious.map((v) => (
              <li key={v.id} className="flex items-center gap-3 px-5 py-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary">{v.avatar}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{v.name}</p>
                  <p className="text-[11px] text-muted-foreground">{v.id} · {v.completedTasks} tasks</p>
                </div>
                <TrustBadge value={v.trustScore} />
                <GenericBadge t={v.trustScore < 75 ? "warning" : "info"}>{v.trustScore < 75 ? "Medium risk" : "Low risk"}</GenericBadge>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border bg-card p-5 shadow-soft">
        <h3 className="mb-3 text-sm font-semibold">Fraud signal explanations</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { t: "Velocity anomaly", d: "Multiple requests created in short bursts from same IP/account." },
            { t: "Geographic mismatch", d: "Requester pincode does not match historical activity area." },
            { t: "Duplicate signature", d: "Description, amount or beneficiary list highly similar to recent request." },
          ].map((x) => (
            <div key={x.t} className="rounded-xl bg-surface-muted p-4">
              <p className="text-[13px] font-semibold">{x.t}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
