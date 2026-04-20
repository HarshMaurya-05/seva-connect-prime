import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app-layout";
import { useState } from "react";
import { Star, Sparkles, ThumbsUp, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GenericBadge } from "@/components/badges";

export const Route = createFileRoute("/feedback")({
  component: FeedbackPage,
});

const tags = ["Helpful", "Punctual", "Polite", "Late", "Rude", "Unprepared"];

function FeedbackPage() {
  const [rating, setRating] = useState(4);
  const [text, setText] = useState("Volunteer arrived on time and handled the situation with great empathy. Distribution was well organized.");
  const [picked, setPicked] = useState<string[]>(["Helpful", "Punctual"]);
  const [submitted, setSubmitted] = useState(false);

  const sentiment = rating >= 4 ? "Positive" : rating >= 3 ? "Neutral" : "Negative";
  const sentimentTone = rating >= 4 ? "success" : rating >= 3 ? "info" : "danger";

  return (
    <>
      <PageHeader title="Feedback & rating" description="Help us improve coordination — analyzed by Gemini AI." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border bg-card p-6 shadow-soft">
          <h3 className="text-sm font-semibold">Rate your experience</h3>
          <p className="mt-1 text-xs text-muted-foreground">Task TSK-9001 · Aarav Mehta · Mumbai 400001</p>

          <div className="mt-5 flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)} className="transition-transform hover:scale-110">
                <Star className={`h-9 w-9 ${n <= rating ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
              </button>
            ))}
            <span className="ml-3 text-sm font-medium">{rating}.0 / 5</span>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your feedback</label>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className="resize-none" />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tags</label>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => {
                const on = picked.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => setPicked(on ? picked.filter((x) => x !== t) : [...picked, t])}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${on ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-muted-foreground hover:bg-surface-muted"}`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSubmitted(false)}>Reset</Button>
            <Button onClick={() => setSubmitted(true)} className="gap-1.5"><Sparkles className="h-4 w-4" /> Submit & analyze</Button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h4 className="text-sm font-semibold">Gemini AI analysis</h4>
              {!submitted && <span className="ml-auto text-[10px] text-muted-foreground">Preview</span>}
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Sentiment</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                  <GenericBadge t={sentimentTone as "success" | "info" | "danger"}>{sentiment}</GenericBadge>
                  {rating >= 4 ? <ThumbsUp className="h-4 w-4 text-success" /> : <AlertCircle className="h-4 w-4 text-warning" />}
                </p>
              </div>

              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Detected themes</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {picked.map((p) => <GenericBadge key={p} t="primary">{p}</GenericBadge>)}
                </div>
              </div>

              <div className="rounded-xl bg-surface-muted p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Issues detected</p>
                <ul className="mt-1.5 space-y-1 text-[12px]">
                  {picked.includes("Late") && <li className="text-destructive">• Punctuality concern</li>}
                  {picked.includes("Rude") && <li className="text-destructive">• Behavior concern</li>}
                  {!picked.some((p) => ["Late", "Rude", "Unprepared"].includes(p)) && <li className="text-muted-foreground">No issues detected</li>}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h4 className="mb-3 text-sm font-semibold">Score impact</h4>
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="text-muted-foreground">Rating boost</span><span className="font-medium text-success">+{(rating - 3).toFixed(1)} pts</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-success" style={{ width: `${rating * 20}%` }} /></div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="text-muted-foreground">Reliability</span><span className="font-medium">{rating >= 4 ? "+2" : "−3"}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${rating * 18}%` }} /></div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px]"><span className="text-muted-foreground">Trust delta</span><span className="font-medium">{rating >= 4 ? "+1" : "−2"}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-info" style={{ width: `${rating * 17}%` }} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
