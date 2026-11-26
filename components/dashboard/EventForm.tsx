"use client";
import Link from "next/link";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { useApp } from "./AppProvider";
import { Card } from "./Card";
import { isUpcomingEvent, type EventInput, type EventItem } from "./events";

const emptyForm: EventInput = { name: "", category: "Live music", date: "", time: "", venue: "", price: "", description: "", artwork: "music" };
export function EventForm({ event }: { event?: EventItem }) {
  const { addEvent, updateEvent } = useApp();
  const [form, setForm] = useState<EventInput>(event ? { name: event.name, category: event.category, date: event.date, time: event.time, venue: event.venue, price: event.price, description: event.description, artwork: event.artwork } : emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  function onChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value })); setMessage(""); setError("");
  }
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    const input = { ...form, name: form.name.trim(), venue: form.venue.trim(), description: form.description.trim(), price: form.price.trim() || "Free" };
    if (!input.name || !input.venue || !input.date || !input.time) {
      setError("Enter an event name, location, date, and time.");
      return;
    }

    if (!isUpcomingEvent(input, new Date())) {
      setError("Invalid date. Choose a future date and time.");
      return;
    }

    setSaving(true);
    try {
      if (event) {
        await updateEvent(event.id, input);
        setMessage("Your event was updated.");
      } else {
        await addEvent(input);
        setMessage("Your event was added. The form is ready for another event.");
        setForm({ ...emptyForm });
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save your event.");
    } finally {
      setSaving(false);
    }
  }
  return <div className="shell form-page">
    <Link className="back-link" href="/dashboard">← Back to events</Link>
    <p className="eyebrow">MAKE A PLAN. BRING YOUR PEOPLE.</p><h1>{event ? "EDIT YOUR EVENT." : "ADD AN EVENT."}</h1>
    <p className="intro">Share something happening around UGA and Athens.</p>
    <Card className="form-card"><form onSubmit={onSubmit}>
      <p className="form-hint">Fields marked * are required.</p>
      <div className="form-grid">
        <label className="span-two">Event name *<input name="name" value={form.name} onChange={onChange} required maxLength={100} placeholder="Give your event a name" /></label>
        <label>Category<select name="category" value={form.category} onChange={onChange}><option>Live music</option><option>Campus event</option><option>Game day</option><option>Arts & culture</option><option>Community</option></select></label>
        <label>Card artwork<select name="artwork" value={form.artwork} onChange={onChange}><option value="music">Live music photo</option><option value="film">Campus cinema poster</option><option value="game">Watch party photo</option></select></label>
        <label>Date *<input type="date" name="date" value={form.date} onChange={onChange} required /></label>
        <label>Time *<input type="time" name="time" value={form.time} onChange={onChange} required /></label>
        <label className="span-two">Location *<input name="venue" value={form.venue} onChange={onChange} required maxLength={160} placeholder="Venue · Athens or UGA" /></label>
        <label className="span-two">Price<input name="price" value={form.price} onChange={onChange} maxLength={40} placeholder="Free or $12" /></label>
        <label className="span-two">Description<textarea name="description" rows={4} value={form.description} onChange={onChange} maxLength={2000} placeholder="What should people know?" /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && <p className="form-success" role="status">{message} <Link href="/dashboard">View events</Link></p>}
      <div className="form-actions"><button className="button primary" type="submit" disabled={saving}>{saving ? "Saving…" : event ? "Save changes" : "Add event"}</button><Link className="button secondary" href="/dashboard">{message ? "Back to events" : "Cancel"}</Link></div>
    </form></Card>
  </div>;
}
