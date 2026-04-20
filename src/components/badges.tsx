import { cn } from "@/lib/utils";
import type { Priority, RequestStatus, TaskStatus, ProofStatus } from "@/lib/mock-data";

const tone: Record<string, string> = {
  primary: "bg-primary-soft text-primary border-primary/20",
  success: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/15 text-[color:var(--warning-foreground)] border-warning/30",
  danger: "bg-destructive/10 text-destructive border-destructive/20",
  info: "bg-info/10 text-info border-info/20",
  muted: "bg-muted text-muted-foreground border-border",
};

const priorityTone: Record<Priority, keyof typeof tone> = {
  low: "muted",
  medium: "info",
  high: "warning",
  critical: "danger",
};

const requestStatusTone: Record<RequestStatus, keyof typeof tone> = {
  new: "info",
  processing: "muted",
  assigned: "primary",
  in_progress: "primary",
  completed: "success",
  escalated: "danger",
};

const taskStatusTone: Record<TaskStatus, keyof typeof tone> = {
  pending: "muted",
  accepted: "info",
  in_progress: "primary",
  completed: "success",
  escalated: "danger",
};

const proofTone: Record<ProofStatus, keyof typeof tone> = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
};

function Pill({ children, t }: { children: React.ReactNode; t: keyof typeof tone }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize tracking-wide",
      tone[t]
    )}>
      {children}
    </span>
  );
}

export function PriorityBadge({ value }: { value: Priority }) {
  return <Pill t={priorityTone[value]}>{value}</Pill>;
}
export function RequestStatusBadge({ value }: { value: RequestStatus }) {
  return <Pill t={requestStatusTone[value]}>{value.replace("_", " ")}</Pill>;
}
export function TaskStatusBadge({ value }: { value: TaskStatus }) {
  return <Pill t={taskStatusTone[value]}>{value.replace("_", " ")}</Pill>;
}
export function ProofBadge({ value }: { value: ProofStatus }) {
  return <Pill t={proofTone[value]}>{value}</Pill>;
}
export function TrustBadge({ value }: { value: number }) {
  const t: keyof typeof tone = value >= 80 ? "success" : value >= 55 ? "info" : value >= 40 ? "warning" : "danger";
  return <Pill t={t}>Trust {value}</Pill>;
}
export function GenericBadge({ children, t = "muted" }: { children: React.ReactNode; t?: keyof typeof tone }) {
  return <Pill t={t}>{children}</Pill>;
}
