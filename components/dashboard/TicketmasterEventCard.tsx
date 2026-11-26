"use client";

import Image from "next/image";
import Link from "next/link";
import { Card } from "./Card";
import { FavoriteButton } from "./FavoriteButton";
import { Icon } from "./Icon";
import { ticketmasterDateLabel, type TicketmasterEvent } from "./events";

export function TicketmasterEventCard({ event, priority = false }: { event: TicketmasterEvent; priority?: boolean }) {
  const favorite = {
    id: event.id,
    source: "ticketmaster" as const,
    name: event.name,
    category: event.category,
    date: event.date,
    time: event.time,
    venue: event.venue,
    url: event.url,
    image: event.image,
  };
  const dateLabel = ticketmasterDateLabel(event);

  return <Card className="event-card">
    <div className="event-artwork">
      {event.image && <Image src={event.image} alt="" fill sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 1100px) 45vw, 420px" unoptimized priority={priority} />}
      <FavoriteButton favorite={favorite} />
      <span className="source-badge">Ticketmaster</span>
    </div>
    <div className="event-info">
      <p className="category">{event.category}</p>
      {event.url
        ? <Link className="event-info-link" href={event.url} target="_blank" rel="noreferrer"><h3>{event.name}</h3></Link>
        : <h3>{event.name}</h3>
      }
      <p className="event-meta"><Icon name="calendar" /><span>{dateLabel}</span></p>
      {event.venue && <p className="event-meta"><Icon name="pin" /><span>{event.venue}</span></p>}
      <div className="event-actions">
        {event.url
          ? <Link className="details-link" href={event.url} target="_blank" rel="noreferrer">Tickets &amp; details<Icon name="arrow" /></Link>
          : <span className="details-unavailable">Ticket details unavailable</span>}
      </div>
    </div>
  </Card>;
}
