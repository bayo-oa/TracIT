"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { MapPin, Signal } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useLocation } from "./LocationProvider";

const LiveMap = dynamic(() => import("./LiveMap"), { ssr: false });
const STALE_MS = 60_000;
const POOR_ACCURACY_M = 100;

export function LocationPanel() {
  const { state, position, error, online, start, stop } = useLocation();
  const [now, setNow] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(timer);
  }, []);

  const active = state === "requesting" || state === "tracking" || (state === "error" && !error?.includes("denied"));
  const stale = position !== null && (state !== "tracking" || now - position.timestamp > STALE_MS);
  const warnings = [
    error,
    !online && "You are offline. The map may not load.",
    stale && "This is your last known position, not necessarily where you are now.",
    position && position.accuracy > POOR_ACCURACY_M && "GPS accuracy is poor. You may be far from the marker.",
  ].filter(Boolean);

  const status = { off: "Not tracking", requesting: "Finding you…", tracking: "Tracking", error: "Problem" }[state];

  return (
    <>
      <Card>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Your live location</h2>
          <button
            onClick={active ? stop : start}
            className="rounded-lg bg-brand px-4 py-2 font-medium text-white focus-visible:outline-2"
          >
            {active ? "Stop tracking" : "Start tracking"}
          </button>
        </div>
        <div aria-live="polite">
          {warnings.map((w) => (
            <p key={String(w)} className="mt-2 rounded-lg bg-amber-50 p-2 text-sm">{w}</p>
          ))}
        </div>
        <div className="relative z-0 mt-3">
          {position ? (
            <LiveMap position={position} />
          ) : (
            <div className="flex h-72 xl:h-[32rem] items-center justify-center rounded-xl bg-mist p-4 text-center text-ink/70">
              Press Start tracking and allow location access to see the map.
            </div>
          )}
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
      <Card className="flex items-center gap-4">
        <MapPin className="size-9 shrink-0 text-brand" aria-hidden />
        <div>
          <p className="text-sm">Current location: {status}</p>
          <p className="text-lg font-bold">
            {position ? `${position.latitude.toFixed(5)}, ${position.longitude.toFixed(5)}` : "Unknown"}
          </p>
          <p className="text-sm text-ink/70">
            Last update: {position ? new Date(position.timestamp).toLocaleTimeString() : "none"}
          </p>
        </div>
      </Card>
      <Card className="flex items-center gap-4">
        <Signal className="size-9 shrink-0 text-brand" aria-hidden />
        <div>
          <p className="text-sm">GPS accuracy</p>
          <p className="text-xl font-bold">{position ? `± ${Math.round(position.accuracy)} m` : "Unknown"}</p>
        </div>
      </Card>
      </div>
    </>
  );
}
