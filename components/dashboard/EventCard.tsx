"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { dateLabel, type EventItem } from "./events";
import { useApp } from "./AppProvider";
import { Card } from "./Card";
import { EventArtwork } from "./EventArtwork";
import { Icon } from "./Icon";

export function EventCard({ event, manage = false, priority = false, onDeleted }: { event: EventItem; manage?: boolean; priority?: boolean; onDeleted?: (name: string) => void }) {
  const { user, deleteEvent } = useApp();
  const dialog = useRef<HTMLDialogElement>(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const owned = manage && user?.id === event.ownerId;

  async function confirmDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteEvent(event.id);
      dialog.current?.close();
      onDeleted?.(event.name);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Could not delete the event.");
    } finally {
      setDeleting(false);
    }
  }

  return <Card className="event-card">
    <EventArtwork event={event} owned={owned} priority={priority} />
    <div className="event-info">
      <p className="category">{event.category}</p>
      <Link prefetch={false} className="event-info-link" href={`/dashboard/events/${event.id}`} aria-label={event.name}><h3>{event.name}</h3></Link>
      <p className="event-meta"><Icon name="calendar" /><time dateTime={`${event.date}T${event.time}`}>{dateLabel(event)}</time></p>
      <p className="event-meta"><Icon name="pin" /><span>{event.venue}</span></p>
      <p className="event-price">{event.price}</p>
      <div className="event-actions">
        {owned && <>
          <Link prefetch={false} className="button secondary edit-button" href={`/dashboard/events/${event.id}/edit`} aria-label={`Edit ${event.name}`}><Icon name="edit" />Edit</Link>
          <button className="button danger delete-button" aria-label={`Delete ${event.name}`} onClick={() => dialog.current?.showModal()}><Icon name="delete" />Delete</button>
        </>}
        <Link prefetch={false} className="details-link" href={`/dashboard/events/${event.id}`} aria-label={`View event: ${event.name}`}>View event<Icon name="arrow" /></Link>
      </div>
    </div>
    {owned && <dialog ref={dialog} className="delete-dialog" aria-labelledby={`delete-title-${event.id}`} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <h2 id={`delete-title-${event.id}`}>Delete this event?</h2>
      <p>Remove “{event.name}” from your events?</p>
      {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
      <div className="dialog-actions"><button className="button secondary" autoFocus disabled={deleting} onClick={() => dialog.current?.close()}>Cancel</button><button className="button primary" disabled={deleting} onClick={() => void confirmDelete()}>{deleting ? "Deleting…" : "Delete event"}</button></div>
    </dialog>}
  </Card>;
}
