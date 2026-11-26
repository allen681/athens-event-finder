"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useApp } from "./AppProvider";
import { EventCard } from "./EventCard";
import { Icon } from "./Icon";
import { TicketmasterEventCard } from "./TicketmasterEventCard";
import { favoriteKey, isTicketmasterEvent, isUpcomingEvent, type EventFavorite, type TicketmasterEvent } from "./events";

type TicketmasterResult = {
  events?: unknown;
  error?: unknown;
};

function favoriteAsTicketmasterEvent(favorite: EventFavorite): TicketmasterEvent {
  return {
    id: favorite.id,
    name: favorite.name,
    category: favorite.category,
    date: favorite.date,
    time: favorite.time,
    venue: favorite.venue,
    url: favorite.url,
    image: favorite.image,
  };
}

export function EventBrowser({ authenticated = false }: { authenticated?: boolean }) {
  const { user, events, eventsError, ready, favorites, favoriteStorageError } = useApp();
  const canManageEvents = authenticated && Boolean(user);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [notice, setNotice] = useState("");
  const [ticketmasterEvents, setTicketmasterEvents] = useState<TicketmasterEvent[]>([]);
  const [ticketmasterLoading, setTicketmasterLoading] = useState(true);
  const [ticketmasterError, setTicketmasterError] = useState("");
  const [reloadTicketmaster, setReloadTicketmaster] = useState(0);
  const searchInput = useRef<HTMLInputElement>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const upcoming = (event: { date?: string; time?: string }) => now !== null && isUpcomingEvent(event, now);

  useEffect(() => {
    const controller = new AbortController();
    async function loadTicketmasterEvents() {
      setTicketmasterLoading(true);
      setTicketmasterError("");
      try {
        const response = await fetch("/api/events", { signal: controller.signal });
        const result: TicketmasterResult = await response.json();
        if (!response.ok) {
          throw new Error(typeof result.error === "string" ? result.error : "Could not load Ticketmaster events.");
        }
        const validEvents = Array.isArray(result.events) ? result.events.filter(isTicketmasterEvent) : [];
        setTicketmasterEvents(validEvents);
      } catch (error) {
        if (controller.signal.aborted) return;
        setTicketmasterError(error instanceof Error ? error.message : "Could not load Ticketmaster events.");
      } finally {
        if (!controller.signal.aborted) setTicketmasterLoading(false);
      }
    }

    void loadTicketmasterEvents();
    return () => controller.abort();
  }, [reloadTicketmaster]);

  const favoritesByKey = useMemo(() => new Set(favorites.map(favoriteKey)), [favorites]);
  const savedTicketmasterEvents = useMemo(() => {
    if (!favoritesOnly) return ticketmasterEvents;
    const currentByKey = new Map(ticketmasterEvents.map((event) => [`ticketmaster:${event.id}`, event]));
    const savedByKey = new Map<string, TicketmasterEvent>();
    for (const favorite of favorites) {
      if (favorite.source !== "ticketmaster") continue;
      const key = favoriteKey(favorite);
      savedByKey.set(key, currentByKey.get(key) ?? favoriteAsTicketmasterEvent(favorite));
    }
    return Array.from(savedByKey.values());
  }, [favorites, favoritesOnly, ticketmasterEvents]);

  const allCategories = useMemo(() => Array.from(new Set([
    ...events.filter(upcoming).map((event) => event.category),
    ...ticketmasterEvents.filter(upcoming).map((event) => event.category),
    ...favorites.filter(upcoming).map((favorite) => favorite.category),
  ])).sort((a, b) => a.localeCompare(b)), [events, favorites, ticketmasterEvents, now]);
  const search = query.trim().toLocaleLowerCase();
  const matchesFilters = (event: { name: string; venue: string; category: string }) =>
    (category === "all" || event.category === category) &&
    `${event.name} ${event.venue} ${event.category}`.toLocaleLowerCase().includes(search);
  const filteredCommunityEvents = events.filter((event) =>
    upcoming(event) && (!favoritesOnly || favoritesByKey.has(`community:${event.id}`)) && matchesFilters(event),
  );
  const filteredTicketmasterEvents = savedTicketmasterEvents.filter((event) => upcoming(event) && matchesFilters(event));
  const filteredCount = filteredCommunityEvents.length + filteredTicketmasterEvents.length;
  const hasFilters = Boolean(search) || category !== "all" || favoritesOnly;
  const savedCount = favorites.filter(upcoming).length;

  function submitSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuery(input);
    setNotice("");
  }

  function clearFilters() {
    setInput("");
    setQuery("");
    setCategory("all");
    setFavoritesOnly(false);
    searchInput.current?.focus();
  }

  return <div className="shell dashboard">
    <section className="dashboard-heading" aria-labelledby="page-heading">
      <div className="heading-copy"><p className="eyebrow">PLAN YOUR NEXT EVENT</p><h1 id="page-heading">EXPLORE EVENTS.</h1><p className="intro">Discover events around UGA and Athens.</p></div>
      {canManageEvents ? <Link className="button primary add-event" href="/dashboard/events/new"><Icon name="plus" />Add event</Link> : <Link className="button primary add-event" href="/dashboard/login">Login to add an event</Link>}
    </section>
    <div className="event-view-toggle" aria-label="Choose which events to show">
      <button className={`button ${favoritesOnly ? "secondary" : "dark"}`} type="button" aria-pressed={!favoritesOnly} onClick={() => setFavoritesOnly(false)}>All events</button>
      <button className={`button ${favoritesOnly ? "dark" : "secondary"}`} type="button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(true)}>Saved events <span>{savedCount}</span></button>
    </div>
    <form className="search-form" role="search" onSubmit={submitSearch}>
      <Icon name="search" /><label className="sr-only" htmlFor="event-search">Search events by name, location, or category</label>
      <input ref={searchInput} id="event-search" type="search" placeholder="Search events by name or location" value={input} onChange={(e) => { setInput(e.target.value); if (!e.target.value) setQuery(""); }} />
      <label className="sr-only" htmlFor="event-category">Filter events by category</label>
      <select id="event-category" value={category} onChange={(e) => { setCategory(e.target.value); setNotice(""); }}>
        <option value="all">All categories</option>
        {allCategories.map((eventCategory) => <option key={eventCategory} value={eventCategory}>{eventCategory}</option>)}
      </select>
      <button className="button dark" type="submit">Search</button>
    </form>
    <section className="events-section" aria-labelledby="events-heading">
      <div className="section-heading"><h2 id="events-heading">{favoritesOnly ? "SAVED EVENTS" : "EVENTS AROUND ATHENS"}</h2><p role="status" aria-live="polite">{filteredCount} {filteredCount === 1 ? "event" : "events"}</p></div>
      {favoriteStorageError && <p className="listing-alert" role="alert">{favoriteStorageError}</p>}
      {eventsError && <p className="listing-alert" role="alert">{eventsError}</p>}
      {notice && <p className="notice visible" role="status">{notice}</p>}
      {ticketmasterError && <div className="listing-alert" role="alert"><p>{ticketmasterError}</p><button className="button secondary" type="button" onClick={() => setReloadTicketmaster((current) => current + 1)}>Retry live events</button></div>}

      {!ready
        ? <p className="listing-message" role="status">Loading community events…</p>
        : filteredCount > 0 ? <>
        {filteredCommunityEvents.length > 0 && <section className="event-group" aria-labelledby="community-events-heading">
          <div className="section-heading"><h3 id="community-events-heading">COMMUNITY EVENTS</h3><p>{filteredCommunityEvents.length} {filteredCommunityEvents.length === 1 ? "event" : "events"}</p></div>
          <div className="event-grid">{filteredCommunityEvents.map((event, index) => <EventCard key={event.id} event={event} manage={canManageEvents} priority={index === 0} onDeleted={(name) => { setNotice(`“${name}” was deleted.`); searchInput.current?.focus(); }} />)}</div>
        </section>}
        {(filteredTicketmasterEvents.length > 0 || (ticketmasterLoading && !favoritesOnly)) && <section className="event-group" aria-labelledby="ticketmaster-events-heading">
          <div className="section-heading"><h3 id="ticketmaster-events-heading">LIVE TICKETMASTER EVENTS</h3>{!ticketmasterLoading && <p>{filteredTicketmasterEvents.length} {filteredTicketmasterEvents.length === 1 ? "event" : "events"}</p>}</div>
          {ticketmasterLoading
            ? <p className="listing-message" role="status">Loading live events around Athens…</p>
            : <div className="event-grid">{filteredTicketmasterEvents.map((event, index) => <TicketmasterEventCard key={event.id} event={event} priority={index === 0} />)}</div>}
        </section>}
      </> : ticketmasterLoading && !favoritesOnly
        ? <p className="listing-message" role="status">Loading events around Athens…</p>
        : <div className="empty-state">
          <h3>{favoritesOnly && savedCount === 0 ? "You haven’t saved any events yet." : hasFilters ? "No events match your filters." : "No events to show right now."}</h3>
          <p>{favoritesOnly && savedCount === 0 ? "Use the Save button on an event to keep it here." : hasFilters ? "Try another search or category, or show all events." : ticketmasterError ? "Community events are still available when listed above." : "Check back soon for more Athens events."}</p>
          {hasFilters && <button className="button secondary" type="button" onClick={clearFilters}>Clear filters</button>}
        </div>}
      {!favoritesOnly && !ticketmasterLoading && !ticketmasterError && filteredTicketmasterEvents.length === 0 && <p className="listing-message">No live Ticketmaster events match these filters.</p>}
      <p className="sample-note">Community events are saved to the project database. Live listings are provided by Ticketmaster.</p>
    </section>
  </div>;
}
