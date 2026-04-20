import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { requestsTrend, responseTime, categoryMix } from "@/lib/mock-data";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
});

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--info)"];

const heatmap = Array.from({ length: 7 }, () =>
  Array.from({ length: 12 }, () => Math.floor(Math.random() * 100))
);

function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Analytics" description="Operational performance and community impact metrics." />

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { l: "People helped", v: "48,210", d: "+8.2%" },
          { l: "Tasks completed", v: "3,128", d: "+11.4%" },
          { l: "Avg response time", v: "8.4 min", d: "−1.2 min" },
          { l: "Completion rate", v: "92%", d: "+2.1pt" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border bg-card p-4 shadow-soft">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</p>
            <p className="mt-1 text-xl font-semibold">{s.v}</p>
            <p className="text-[11px] text-success">▲ {s.d}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="mb-1 text-sm font-semibold">Requests over time</h3>
          <p className="mb-4 text-xs text-muted-foreground">Created vs completed (last 7 days)</p>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={requestsTrend} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="requests" stroke="var(--chart-1)" strokeWidth={2} fill="url(#g1)" />
                <Area type="monotone" dataKey="completed" stroke="var(--chart-2)" strokeWidth={2} fill="url(#g2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="mb-1 text-sm font-semibold">Category mix</h3>
          <p className="mb-3 text-xs text-muted-foreground">Where help is needed most</p>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={categoryMix} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} strokeWidth={2}>
                  {categoryMix.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="mb-1 text-sm font-semibold">Response time</h3>
          <p className="mb-3 text-xs text-muted-foreground">Median minutes to first acceptance</p>
          <div className="h-56">
            <ResponsiveContainer>
              <LineChart data={responseTime} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="min" stroke="var(--chart-3)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="mb-1 text-sm font-semibold">Completion rate</h3>
          <p className="mb-3 text-xs text-muted-foreground">Per day this week</p>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={requestsTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="completed" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="mb-1 text-sm font-semibold">Activity heatmap</h3>
          <p className="mb-3 text-xs text-muted-foreground">Requests by day × hour-of-day</p>
          <div className="space-y-1">
            {heatmap.map((row, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="w-7 text-[10px] text-muted-foreground">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span>
                <div className="flex flex-1 gap-1">
                  {row.map((v, j) => (
                    <div
                      key={j}
                      className="h-5 flex-1 rounded-sm"
                      style={{ background: `color-mix(in oklab, var(--primary) ${v}%, var(--surface-muted))` }}
                      title={`${v} requests`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
