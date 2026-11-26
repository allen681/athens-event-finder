import Image from "next/image";
import { eventDate, type EventItem } from "./events";
import { FavoriteButton } from "./FavoriteButton";

export function EventArtwork({ event, owned = false, priority = false }: { event: EventItem; owned?: boolean; priority?: boolean }) {
  const date = eventDate(event);
  const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(date).toUpperCase();
  const favorite = {
    id: event.id,
    source: "community" as const,
    name: event.name,
    category: event.category,
    date: event.date,
    time: event.time,
    venue: event.venue,
    price: event.price,
  };
  return <div className={`event-artwork ${event.artwork === "film" ? "film-artwork" : ""}`}>
    {event.artwork === "film" ? <div className="film-poster" aria-hidden="true">
      <span className="cinema-label">CAMPUS CINEMA</span>
      <strong>FILM NIGHT</strong>
      <span className="cinema-venue">{event.venue.split(" · ")[0].toUpperCase()}</span>
      <span className="cinema-date">{new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date).toUpperCase()} · {month} {date.getDate()}</span>
    </div> : <Image unoptimized src={event.artwork === "music" ? "/dashboard/assets/live-music.png" : "/dashboard/assets/watch-party.png"} alt={event.artwork === "music" ? "A crowd enjoying a live concert in warm red stage light" : "Fans gathering at an Athens watch party"} fill sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 1100px) 45vw, 420px" priority={priority} />}
    <time className="date-badge" dateTime={event.date}><span>{month}</span><strong>{date.getDate()}</strong></time>
    <FavoriteButton favorite={favorite} />
    {owned && <span className="ownership">Your event</span>}
  </div>;
}
