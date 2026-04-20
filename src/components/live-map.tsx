import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { requests } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, KeyRound } from "lucide-react";

export function LiveMap({ height = 380 }: { height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [token, setToken] = useState<string>(() =>
    typeof window !== "undefined" ? localStorage.getItem("mapbox-token") || "" : ""
  );
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!token || !ref.current || mapRef.current) return;
    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({
      container: ref.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [78.9629, 22.5937],
      zoom: 3.6,
      attributionControl: false,
    });
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      requests.forEach((r) => {
        const el = document.createElement("div");
        const color =
          r.priority === "critical" ? "var(--destructive)"
          : r.priority === "high" ? "var(--warning)"
          : r.priority === "medium" ? "var(--info)" : "var(--primary)";
        el.style.cssText = `
          width:14px;height:14px;border-radius:9999px;
          background:${color};border:2px solid white;
          box-shadow:0 0 0 4px color-mix(in oklab, ${color} 25%, transparent);
          cursor:pointer;`;
        new mapboxgl.Marker({ element: el })
          .setLngLat([r.lng, r.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 14, closeButton: false }).setHTML(
              `<div style="min-width:180px">
                <div style="font-size:11px;color:var(--muted-foreground);text-transform:uppercase;letter-spacing:.05em">${r.city} • ${r.pincode}</div>
                <div style="font-weight:600;margin-top:2px;font-size:13px">${r.title}</div>
                <div style="margin-top:6px;font-size:11px;color:var(--muted-foreground)">${r.priority.toUpperCase()} • ${r.beneficiaries} beneficiaries</div>
              </div>`
            )
          )
          .addTo(map);
      });
    });
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [token]);

  const save = () => {
    if (!draft.trim()) return;
    localStorage.setItem("mapbox-token", draft.trim());
    setToken(draft.trim());
  };

  if (!token) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-surface-muted p-6 text-center"
        style={{ height }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <MapPin className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold">Enable the live request map</p>
          <p className="mt-1 max-w-md text-xs text-muted-foreground">
            Paste your Mapbox public token (pk.…) — get one free at{" "}
            <a className="text-primary underline" href="https://account.mapbox.com/access-tokens/" target="_blank" rel="noreferrer">
              mapbox.com
            </a>. Stored locally in your browser.
          </p>
        </div>
        <div className="flex w-full max-w-md gap-2">
          <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="pk.eyJ1Ijoi…" className="bg-card" />
          <Button onClick={save} className="gap-1.5">
            <KeyRound className="h-4 w-4" /> Save
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border shadow-soft" style={{ height }}>
      <div ref={ref} className="h-full w-full" />
    </div>
  );
}
