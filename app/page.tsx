"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AppProvider } from "../components/dashboard/AppProvider";
import { Navbar } from "../components/dashboard/Navbar";
import navbarStyles from "./dashboard/dashboard.module.css";
import athensNight from "../images/Downtown-Athens-Things-to-do-in-Athens.jpg";
import { initialEvents } from "../components/dashboard/events";

type EventItem = {
  id: string;
  name: string;
  url?: string;
  date?: string;
  time?: string;
  venue?: string;
  image?: string;
};

const sampleEvents: EventItem[] = initialEvents.map((event) => ({
  id: event.id,
  name: event.name,
  date: event.date,
  time: event.time,
  venue: event.venue,
}));

export default function Home() {
  const [events, setEvents] = useState<EventItem[]>(sampleEvents);
  const [listingMessage, setListingMessage] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch("/api/events");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Could not load events.");
        }

        if (Array.isArray(result.events) && result.events.length >= 3) {
          setEvents(result.events);
        } else {
          setListingMessage("Showing sample events to keep the list ready for your demo.");
        }
      } catch {
        setListingMessage("Live listings are unavailable. Showing sample events.");
      }
    }

    void loadEvents();
  }, []);

  return (
    <AppProvider>
      <div className={`${navbarStyles.scope} splash-header`}>
        <Link className="skip-link" href="#splash-content">Skip to content</Link>
        <Navbar appName="Outside Dawgs" />
      </div>
    <main id="splash-content" tabIndex={-1}>
      <section className="splash" aria-labelledby="splash-heading">
        <div className="splash-art" aria-hidden="true">
          <Image
            src={athensNight}
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="splash-copy">
          <p className="splash-brand">Outside Dawgs</p>
          <p className="eyebrow">The Classic City. Your next plan.</p>
          <h1 id="splash-heading">Less<br />scrolling.<br />More <span>Athens.</span></h1>
          <p className="splash-description">
            Your next great night starts here. Outside Dawgs helps you discover
            events around UGA and Athens, explore venue details, and find
            your next plan with your community.
          </p>
          <Link className="splash-explore" href="#events-heading">Explore events <span aria-hidden="true">↗</span></Link>
          <p className="splash-note">For students. For locals. For Athens.</p>
        </div>
      </section>
      <div className="page home-events">
        <section aria-labelledby="events-heading">
          <h2 id="events-heading">Upcoming events</h2>
          {listingMessage && <p className="message" role="status">{listingMessage}</p>}
          <ul className="events">
            {events.map((event) => (
              <li className="event" key={event.id}>
                {event.image && (
                  <Image className="event-image" src={event.image} alt="" width={320} height={220} unoptimized />
                )}
                <div className="event-info">
                  <h3>{event.name}</h3>
                  <p>{[event.date, event.time].filter(Boolean).join(" · ")}</p>
                  {event.venue && <p>{event.venue}</p>}
                  {event.url && (
                    <a href={event.url} target="_blank" rel="noreferrer">
                      Event details
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <p className="credit">{listingMessage ? "Sample Athens events for the UI demo." : "Event listings from Ticketmaster."}</p>
      </div>
    </main>
    </AppProvider>
  );
}
