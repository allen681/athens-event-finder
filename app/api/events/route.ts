import { NextResponse } from "next/server";
import connectMongoDB from "../../../config/mongodb";
import { auth } from "../../../lib/auth";
import { parseEventInput } from "../../../lib/event-validation";
import { isUpcomingEvent } from "../../../components/dashboard/events";
import { Event } from "../../../models/eventSchema";

type TicketmasterEvent = {
  id: string;
  name: string;
  url?: string;
  dates?: { start?: { localDate?: string; localTime?: string } };
  images?: Array<{ url: string; width?: number }>;
  classifications?: Array<{
    primary?: boolean;
    segment?: { name?: string };
    genre?: { name?: string };
  }>;
  _embedded?: {
    venues?: Array<{
      name?: string;
      city?: { name?: string };
      state?: { name?: string };
    }>;
  };
};

type TicketmasterResponse = {
  _embedded?: { events?: TicketmasterEvent[] };
};

const FALLBACK_TICKETMASTER_API_KEY = "aeYA7eqKFxLRNCLBAIFbMWA5OqJGvLiI";

export async function GET(request: Request) {
  if (new URL(request.url).searchParams.get("source") === "community") {
    try {
      await connectMongoDB();
      const records = await Event.find().sort({ date: 1, time: 1 }).lean();
      const events = records.map((event) => ({
        ...event,
        id: String(event._id),
        ownerId: String(event.ownerId),
      }));
      return NextResponse.json({ events });
    } catch (error) {
      console.error("Could not load community events:", error);
      return NextResponse.json({ error: "Could not load community events." }, { status: 500 });
    }
  }

  const apiKey = process.env.TICKETMASTER_API_KEY || FALLBACK_TICKETMASTER_API_KEY;
  if (!apiKey) return NextResponse.json({ events: [] });

  const url = new URL("https://app.ticketmaster.com/discovery/v2/events.json");
  url.search = new URLSearchParams({
    apikey: apiKey,
    city: "Athens",
    stateCode: "GA",
    countryCode: "US",
    size: "30",
    sort: "date,asc",
  }).toString();

  let response: Response;
  try {
    response = await fetch(url, { cache: "no-store" });
  } catch {
    return NextResponse.json(
      { error: "Could not reach Ticketmaster. Check your internet connection and try again." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    const message = response.status === 401
      ? "Ticketmaster rejected the API key. Check TICKETMASTER_API_KEY in .env.local."
      : `Ticketmaster returned an error (${response.status}).`;
    return NextResponse.json({ error: message }, { status: 502 });
  }

  let data: TicketmasterResponse;
  try {
    data = await response.json() as TicketmasterResponse;
  } catch {
    return NextResponse.json(
      { error: "Ticketmaster returned a response the app could not read." },
      { status: 502 },
    );
  }

  const events = (data._embedded?.events ?? []).map((event) => {
    const venue = event._embedded?.venues?.[0];
    const classification = event.classifications?.find((item) => item.primary) ?? event.classifications?.[0];
    const genre = classification?.genre?.name;
    const segment = classification?.segment?.name;

    return {
      id: event.id,
      name: event.name,
      category: genre && !/undefined/i.test(genre)
        ? genre
        : segment && !/undefined/i.test(segment)
          ? segment
          : "Other",
      url: event.url,
      date: event.dates?.start?.localDate,
      time: event.dates?.start?.localTime,
      venue: [venue?.name, venue?.city?.name, venue?.state?.name].filter(Boolean).join(", "),
      image: event.images?.[0]?.url,
    };
  });

  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "You must be signed in to create an event." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const input = parseEventInput(body);
  if (!input) {
    return NextResponse.json({ error: "Enter valid event details and try again." }, { status: 400 });
  }
  if (!isUpcomingEvent(input, new Date())) {
    return NextResponse.json({ error: "Invalid date. Choose a future date and time." }, { status: 400 });
  }

  try {
    await connectMongoDB();
    const record = await Event.create({ ...input, ownerId: session.user.id });
    const event = {
      ...record.toObject(),
      id: String(record._id),
      ownerId: String(record.ownerId),
    };
    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    console.error("Could not create event:", error);
    return NextResponse.json({ error: "Could not create the event." }, { status: 500 });
  }
}
