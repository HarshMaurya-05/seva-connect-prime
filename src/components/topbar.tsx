import { Bell, Search, ChevronDown, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRole } from "@/lib/role-context";
import type { Role } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const roleLabels: Record<Role, string> = {
  admin: "Admin",
  coordinator: "Coordinator",
  volunteer: "Volunteer",
};
const roleDesc: Record<Role, string> = {
  admin: "Full dashboard, trust & analytics",
  coordinator: "Manage tasks, verify proofs",
  volunteer: "Assigned tasks & proof submit",
};

export function Topbar() {
  const { role, setRole } = useRole();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md md:px-6">
      <div className="relative w-full max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search requests, volunteers, tasks…"
          className="h-10 rounded-xl border-border bg-surface-muted pl-9 shadow-none focus-visible:ring-1 focus-visible:ring-primary/30"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <Button variant="ghost" size="icon" className="relative rounded-full">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2.5 rounded-full border bg-card py-1 pl-1 pr-3 text-left shadow-soft transition-colors hover:bg-surface-muted">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[12px] font-semibold text-primary-foreground">
                JL
              </div>
              <div className="hidden min-w-0 leading-tight md:block">
                <div className="truncate text-[13px] font-semibold">Justinus L.</div>
                <div className="truncate text-[11px] text-muted-foreground">{roleLabels[role]} · Helping Hands</div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 rounded-xl">
            <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">
              Switch role (demo)
            </DropdownMenuLabel>
            {(["admin", "coordinator", "volunteer"] as Role[]).map((r) => (
              <DropdownMenuItem key={r} onClick={() => setRole(r)} className="cursor-pointer">
                <div className="flex w-full items-start gap-2">
                  <Check className={cn("mt-0.5 h-4 w-4", role === r ? "text-primary" : "text-transparent")} />
                  <div>
                    <div className="text-sm font-medium">{roleLabels[r]}</div>
                    <div className="text-[11px] text-muted-foreground">{roleDesc[r]}</div>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile settings</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
