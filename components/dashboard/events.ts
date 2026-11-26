export type EventItem = {
  id: string;
  name: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  price: string;
  description: string;
  artwork: "music" | "film" | "game";
  ownerId: string;
};

export type EventInput = Omit<EventItem, "id" | "ownerId">;

export type TicketmasterEvent = {
  id: string;
  name: string;
  category: string;
  url?: string;
  date?: string;
  time?: string;
  venue: string;
  image?: string;
};

export type EventFavorite = {
  id: string;
  source: "community" | "ticketmaster";
  name: string;
  category: string;
  date?: string;
  time?: string;
  venue: string;
  price?: string;
  url?: string;
  image?: string;
};

export function favoriteKey(favorite: Pick<EventFavorite, "source" | "id">) {
  return `${favorite.source}:${favorite.id}`;
}

// Event dates and times are local to Athens, regardless of the viewer's timezone.
// Keep events with an unannounced date, or time, until they are known to be past.
export function isUpcomingEvent(event: { date?: string; time?: string }, now: Date) {
  if (!event.date) return true;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)!.value;
  const today = `${part("year")}-${part("month")}-${part("day")}`;
  if (event.date !== today) return event.date > today;
  if (!event.time) return true;
  const time = event.time.length === 5 ? `${event.time}:00` : event.time;
  return time >= `${part("hour")}:${part("minute")}:${part("second")}`;
}

export const initialEvents: EventItem[] = [
  { id: "indie-night", name: "Amplify Athens: Indie Night", category: "Live music", date: "2026-11-06", time: "19:30", venue: "40 Watt Club · Downtown Athens", price: "$12", description: "A night of local indie music in downtown Athens. Bring a friend and discover your next favorite band.", artwork: "music", ownerId: "demo-allen" },
  { id: "film-night", name: "Campus Film Night", category: "Campus event", date: "2026-11-07", time: "20:00", venue: "Tate Student Center · UGA", price: "Free", description: "Meet up at Tate Student Center for a campus film screening and a relaxed evening with fellow Dawgs.", artwork: "film", ownerId: "demo-allen" },
  { id: "watch-party", name: "Red & Black Watch Party", category: "Game day", date: "2026-11-14", time: "15:30", venue: "Five Points · Athens", price: "Free", description: "Wear your red and black and catch the game with the Athens community in Five Points.", artwork: "game", ownerId: "demo-allen" },
];

export function eventDate(event: Pick<EventItem, "date" | "time">) {
  const [year, month, day] = event.date.split("-").map(Number);
  const [hour, minute] = event.time.split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute);
}

export function dateLabel(event: EventItem) {
  const date = eventDate(event);
  const day = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(date);
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
  return `${day} · ${time}`;
}

export function isEvent(value: unknown): value is EventItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  const fields = ["id", "name", "category", "date", "time", "venue", "price", "description", "ownerId"];
  return fields.every((field) => typeof item[field] === "string") &&
    ["music", "film", "game"].includes(String(item.artwork)) &&
    /^\d{4}-\d{2}-\d{2}$/.test(String(item.date)) && /^\d{2}:\d{2}$/.test(String(item.time)) &&
    Number.isFinite(eventDate(item as EventItem).getTime());
}

export function isTicketmasterEvent(value: unknown): value is TicketmasterEvent {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    typeof item.venue === "string" &&
    ["url", "date", "time", "image"].every((field) => item[field] === undefined || typeof item[field] === "string");
}

export function isEventFavorite(value: unknown): value is EventFavorite {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" &&
    (item.source === "community" || item.source === "ticketmaster") &&
    typeof item.name === "string" &&
    typeof item.category === "string" &&
    typeof item.venue === "string" &&
    ["date", "time", "price", "url", "image"].every((field) => item[field] === undefined || typeof item[field] === "string");
}

export function ticketmasterDateLabel(event: Pick<TicketmasterEvent, "date" | "time">) {
  if (!event.date) return "Date to be announced";
  const [year, month, day] = event.date.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (!Number.isFinite(date.getTime())) return "Date to be announced";
  const dateText = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(date);
  if (!event.time) return dateText;
  const [hour, minute] = event.time.split(":").map(Number);
  const time = new Date(year, month - 1, day, hour, minute);
  if (!Number.isFinite(time.getTime())) return dateText;
  return `${dateText} · ${new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(time)}`;
}
