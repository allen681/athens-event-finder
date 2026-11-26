import type { EventInput } from "../components/dashboard/events";

function isArtwork(value: unknown): value is EventInput["artwork"] {
  return value === "music" || value === "film" || value === "game";
}

export function parseEventInput(value: unknown): EventInput | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;

  if (
    typeof input.name !== "string" ||
    typeof input.category !== "string" ||
    typeof input.date !== "string" ||
    typeof input.time !== "string" ||
    typeof input.venue !== "string" ||
    (input.price !== undefined && typeof input.price !== "string") ||
    (input.description !== undefined && typeof input.description !== "string") ||
    !isArtwork(input.artwork)
  ) {
    return null;
  }

  const name = input.name.trim();
  const category = input.category.trim();
  const venue = input.venue.trim();
  const price = typeof input.price === "string" ? input.price.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const dateValue = new Date(`${input.date}T00:00:00.000Z`);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(input.date) &&
    Number.isFinite(dateValue.getTime()) &&
    dateValue.toISOString().slice(0, 10) === input.date;

  if (
    !name || name.length > 100 ||
    !category || category.length > 60 ||
    !validDate ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(input.time) ||
    !venue || venue.length > 160 ||
    price.length > 40 ||
    description.length > 2000
  ) {
    return null;
  }

  return {
    name,
    category,
    date: input.date,
    time: input.time,
    venue,
    price: price || "Free",
    description,
    artwork: input.artwork,
  };
}
