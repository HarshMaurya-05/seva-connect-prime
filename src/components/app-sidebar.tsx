import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Inbox, ListChecks, Users, BarChart3, ShieldCheck, Settings, Sparkles, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRole } from "@/lib/role-context";
// types imported below

import type { Role } from "@/lib/mock-data";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; roles: Role[] };
const items: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "coordinator", "volunteer"] },
  { to: "/requests", label: "Requests", icon: Inbox, roles: ["admin", "coordinator"] },
  { to: "/tasks", label: "Tasks", icon: ListChecks, roles: ["admin", "coordinator", "volunteer"] },
  { to: "/volunteers", label: "Volunteers", icon: Users, roles: ["admin", "coordinator"] },
  { to: "/analytics", label: "Analytics", icon: BarChart3, roles: ["admin"] },
  { to: "/trust", label: "Trust & Safety", icon: ShieldCheck, roles: ["admin"] },
  { to: "/settings", label: "Settings", icon: Settings, roles: ["admin", "coordinator", "volunteer"] },
];

export function AppSidebar() {
  const { role } = useRole();
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden w-[244px] shrink-0 border-r bg-sidebar md:flex md:flex-col">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
          <Heart className="h-4.5 w-4.5" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-[15px] font-semibold tracking-tight text-sidebar-foreground">SevaSync</div>
          <div className="-mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Coordination OS</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2">
        <p className="px-2 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Workspace</p>
        <ul className="space-y-0.5">
          {items.filter((i) => i.roles.includes(role)).map((item) => {
            const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                  <span>{item.label}</span>
                  {item.label === "Trust & Safety" && (
                    <span className="ml-auto rounded-full bg-destructive/10 px-1.5 text-[10px] font-semibold text-destructive">3</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="m-3 rounded-2xl border bg-gradient-soft p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <p className="text-xs font-semibold">AI Insights enabled</p>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
          Gemini sentiment + auto-prioritization is live across your workspace.
        </p>
      </div>
    </aside>
  );
}
