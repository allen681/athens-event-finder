import mongoose, { Schema, type Model } from "mongoose";
import type { EventItem } from "../components/dashboard/events";

export type EventRecord = Omit<EventItem, "id">;
export type EventDoc = mongoose.HydratedDocument<EventRecord>;

const eventSchema = new Schema<EventRecord>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, trim: true, maxlength: 60 },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    time: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
    venue: { type: String, required: true, trim: true, maxlength: 160 },
    price: { type: String, required: true, maxlength: 40 },
    description: { type: String, default: "", maxlength: 2000 },
    artwork: { type: String, required: true, enum: ["music", "film", "game"] },
    ownerId: { type: String, required: true, index: true },
  },
  { timestamps: true },
);

export const Event: Model<EventRecord> =
  (mongoose.models.Event as Model<EventRecord>) ||
  mongoose.model<EventRecord>("Event", eventSchema);

export default Event;