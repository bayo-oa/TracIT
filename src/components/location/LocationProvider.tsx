"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";

export type Position = { latitude: number; longitude: number; accuracy: number; timestamp: number };
export type TrackingState = "off" | "requesting" | "tracking" | "error";

type LocationValue = {
  state: TrackingState;
  position: Position | null;
  error: string | null;
  online: boolean;
  start: () => void;
  stop: () => void;
};

const LocationContext = createContext<LocationValue | null>(null);

function subscribeOnline(notify: () => void) {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
}

// Lives in the root layout so tracking continues while you move between pages.
export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TrackingState>("off");
  const [position, setPosition] = useState<Position | null>(null);
  const [error, setError] = useState<string | null>(null);
  const watchId = useRef<number | null>(null);
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);

  const clearWatch = useCallback(() => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
  }, []);

  const stop = useCallback(() => {
    clearWatch();
    setState("off");
    setError(null);
  }, [clearWatch]);

  const start = useCallback(() => {
    if (!window.isSecureContext || !("geolocation" in navigator)) {
      setState("error");
      setError("Location needs a supported browser and a secure (HTTPS or localhost) address.");
      return;
    }
    clearWatch();
    setState("requesting");
    setError(null);
    watchId.current = navigator.geolocation.watchPosition(
      ({ coords, timestamp }) => {
        setPosition({ latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy, timestamp });
        setState("tracking");
        setError(null);
      },
      (err) => {
        setState("error");
        if (err.code === err.PERMISSION_DENIED) {
          clearWatch();
          setError("Location permission was denied. Allow it in your browser settings, then try again.");
        } else if (err.code === err.TIMEOUT) {
          setError("Getting your location is taking too long. Still trying.");
        } else {
          setError("Your location is unavailable. Check that GPS or location services are on.");
        }
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 },
    );
  }, [clearWatch]);

  useEffect(() => clearWatch, [clearWatch]);

  return (
    <LocationContext.Provider value={{ state, position, error, online, start, stop }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const value = useContext(LocationContext);
  if (!value) throw new Error("useLocation must be used inside LocationProvider");
  return value;
}
