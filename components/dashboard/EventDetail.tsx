"use client";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { EventArtwork } from "./EventArtwork";
import { EventForm } from "./EventForm";
import { DemoGate } from "./DemoGate";
import { dateLabel } from "./events";

export function EventDetail({ id, edit = false }: { id: string; edit?: boolean }) {
  const { events, eventsError, user, ready } = useApp();
  const eventsPath = user ? "/dashboard" : "/events_list";
  if (!ready) return <div className="shell state-panel" role="status">Loading event…</div>;
  const event = events.find((item) => item.id === id);
  if (!event) return <div className="shell state-panel"><h1>{eventsError ? "EVENTS COULD NOT LOAD." : "EVENT NOT FOUND."}</h1><p>{eventsError || "This event may have been removed."}</p><Link className="button primary" href={eventsPath}>Back to events</Link></div>;
  if (edit) return <DemoGate>{user?.id === event.ownerId ? <EventForm event={event} /> : <div className="shell state-panel"><h1>THIS EVENT ISN’T YOURS.</h1><p>You can edit events you created.</p><Link className="button primary" href="/dashboard">Back to events</Link></div>}</DemoGate>;
  return <div className="shell detail-page"><Link className="back-link" href={eventsPath}>← Back to events</Link><div className="detail-grid"><EventArtwork event={event} owned={user?.id === event.ownerId} priority /><div><p className="eyebrow">{event.category}</p><h1>{event.name}</h1><p className="intro">{dateLabel(event)}</p><p>{event.venue}</p><p className="event-price">{event.price}</p><p className="detail-description">{event.description || "More event details coming soon."}</p>{user?.id === event.ownerId && <Link className="button primary" href={`/dashboard/events/${event.id}/edit`}>Edit event</Link>}</div></div></div>;
}
