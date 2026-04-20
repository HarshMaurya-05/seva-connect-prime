import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Bell, User, KeyRound } from "lucide-react";
import { useRole } from "@/lib/role-context";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function Section({ icon, title, desc, children }: { icon: React.ReactNode; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-soft">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">{icon}</div>
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Row({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t py-3 first:border-t-0 first:pt-0">
      <div>
        <p className="text-[13px] font-medium">{label}</p>
        {desc && <p className="text-[11px] text-muted-foreground">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

function SettingsPage() {
  const { role } = useRole();
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, security and notifications." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Section icon={<User className="h-4 w-4" />} title="Profile" desc="How others see you in SevaSync.">
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-muted-foreground">Full name</label>
              <Input defaultValue="Justinus Lhaksana" />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-muted-foreground">Email</label>
              <Input defaultValue="justinus@helpinghands.org" />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-muted-foreground">Pincode</label>
              <Input defaultValue="400001" />
            </div>
            <div className="pt-1">
              <Button>Save profile</Button>
            </div>
          </div>
        </Section>

        <Section icon={<ShieldCheck className="h-4 w-4" />} title="Role & permissions" desc="Your current role and granted scopes.">
          <Row label="Active role" desc="Switch role from the topbar to test other views.">
            <span className="rounded-full border bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium capitalize">{role}</span>
          </Row>
          <Row label="Org" desc="Helping Hands NGO">
            <span className="text-[11px] text-muted-foreground">Verified</span>
          </Row>
          <Row label="Trust score" desc="Calculated from history & verifications.">
            <span className="text-sm font-semibold text-success">94 / 100</span>
          </Row>
        </Section>

        <Section icon={<Bell className="h-4 w-4" />} title="Notifications" desc="Choose how you receive updates.">
          <Row label="Critical alerts" desc="Escalations and emergencies"><Switch defaultChecked /></Row>
          <Row label="Task reminders" desc="15 min before due time"><Switch defaultChecked /></Row>
          <Row label="Weekly digest" desc="Summary every Monday"><Switch /></Row>
          <Row label="Email feedback" desc="When someone rates your work"><Switch defaultChecked /></Row>
        </Section>

        <Section icon={<KeyRound className="h-4 w-4" />} title="Security" desc="Multi-factor authentication and sessions.">
          <Row label="Multi-factor auth" desc="TOTP via authenticator app">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-medium text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Enabled
            </span>
          </Row>
          <Row label="Active sessions" desc="2 devices signed in"><Button variant="outline" size="sm">Manage</Button></Row>
          <Row label="Change password" desc="Last changed 32 days ago"><Button variant="outline" size="sm">Update</Button></Row>
        </Section>
      </div>
    </>
  );
}
