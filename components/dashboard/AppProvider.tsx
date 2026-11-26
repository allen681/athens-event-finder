"use client";

import { useSession } from "next-auth/react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  favoriteKey,
  isEvent,
  isEventFavorite,
  type EventFavorite,
  type EventInput,
  type EventItem,
} from "./events";

type AppUser = { id: string; name: string; initials: string };
type AppState = {
  user: AppUser | null;
  ready: boolean;
  events: EventItem[];
  eventsError: string;
  favorites: EventFavorite[];
  favoriteStorageError: string;
  toggleFavorite: (favorite: EventFavorite) => void;
  addEvent: (input: EventInput) => Promise<void>;
  updateEvent: (id: string, input: EventInput) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
};

const AppContext = createContext<AppState | null>(null);
const FAVORITES_KEY = "around-athens-dashboard-favorites-v1";

async function responseError(response: Response, fallback: string) {
  const result: unknown = await response.json().catch(() => null);
  if (
    result &&
    typeof result === "object" &&
    "error" in result &&
    typeof result.error === "string"
  ) {
    return result.error;
  }
  return fallback;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [eventsReady, setEventsReady] = useState(false);
  const [eventsError, setEventsError] = useState("");
  const [favorites, setFavorites] = useState<EventFavorite[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [favoriteStorageError, setFavoriteStorageError] = useState("");
  const user = useMemo(() => {
    const name = session?.user?.name || session?.user?.email || "";
    return session?.user?.id && name
      ? {
          id: session.user.id,
          name,
          initials: name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(),
        }
      : null;
  }, [session]);
  const ready = status !== "loading" && eventsReady;

  useEffect(() => {
    const controller = new AbortController();
    async function loadEvents() {
      try {
        const response = await fetch("/api/events?source=community", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) {
          throw new Error(await responseError(response, "Could not load community events."));
        }
        const result: unknown = await response.json();
        const records = result && typeof result === "object" && "events" in result
          ? result.events
          : null;
        if (!Array.isArray(records) || !records.every(isEvent)) {
          throw new Error("The server returned invalid event data.");
        }
        setEvents(records);
        setEventsError("");
      } catch (error) {
        if (controller.signal.aborted) return;
        setEventsError(error instanceof Error ? error.message : "Could not load community events.");
      } finally {
        if (!controller.signal.aborted) setEventsReady(true);
      }
    }

    void loadEvents();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "null");
      if (Array.isArray(saved)) setFavorites(saved.filter(isEventFavorite));
    } catch {
      setFavoriteStorageError("Saved events could not be loaded from this browser.");
    } finally {
      setFavoritesReady(true);
    }
  }, []);

  useEffect(() => {
    if (!favoritesReady) return;
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      setFavoriteStorageError("");
    } catch {
      setFavoriteStorageError("Saved events could not be stored in this browser.");
    }
  }, [favorites, favoritesReady]);

  function toggleFavorite(favorite: EventFavorite) {
    const key = favoriteKey(favorite);
    setFavorites((current) => current.some((item) => favoriteKey(item) === key)
      ? current.filter((item) => favoriteKey(item) !== key)
      : [...current, favorite]);
  }

  async function addEvent(input: EventInput) {
    const response = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(await responseError(response, "Could not create the event."));
    }
    const result: unknown = await response.json();
    const record = result && typeof result === "object" && "event" in result ? result.event : null;
    if (!isEvent(record)) throw new Error("The server returned invalid event data.");
    setEvents((current) => [...current, record]);
  }

  async function updateEvent(id: string, input: EventInput) {
    const response = await fetch(`/api/events/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      throw new Error(await responseError(response, "Could not update the event."));
    }
    const result: unknown = await response.json();
    const record = result && typeof result === "object" && "event" in result ? result.event : null;
    if (!isEvent(record)) throw new Error("The server returned invalid event data.");
    setEvents((current) => current.map((event) => event.id === id ? record : event));
    setFavorites((current) => current.map((favorite) =>
      favorite.source === "community" && favorite.id === id
        ? { ...favorite, ...input }
        : favorite,
    ));
  }

  async function deleteEvent(id: string) {
    const response = await fetch(`/api/events/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error(await responseError(response, "Could not delete the event."));
    }
    setEvents((current) => current.filter((event) => event.id !== id));
    setFavorites((current) => current.filter((favorite) =>
      favorite.source !== "community" || favorite.id !== id,
    ));
  }

  return (
    <AppContext.Provider value={{
      user,
      ready,
      events,
      eventsError,
      favorites,
      favoriteStorageError,
      toggleFavorite,
      addEvent,
      updateEvent,
      deleteEvent,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider.");
  return context;
}
