import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectMongoDB from "../../../../config/mongodb";
import { auth } from "../../../../lib/auth";
import { parseEventInput } from "../../../../lib/event-validation";
import { isUpcomingEvent } from "../../../../components/dashboard/events";
import { Event } from "../../../../models/eventSchema";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
  }

  try {
    await connectMongoDB();
    const record = await Event.findById(id).lean();
    if (!record) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }
    return NextResponse.json({
      event: { ...record, id: String(record._id), ownerId: String(record.ownerId) },
    });
  } catch (error) {
    console.error("Could not load event:", error);
    return NextResponse.json({ error: "Could not load the event." }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "You must be signed in to update an event." }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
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
    const record = await Event.findOneAndUpdate(
      { _id: id, ownerId: session.user.id },
      { $set: input },
      { new: true, runValidators: true },
    ).lean();

    if (!record) {
      const exists = await Event.exists({ _id: id });
      return NextResponse.json(
        { error: exists ? "You can only edit events you created." : "Event not found." },
        { status: exists ? 403 : 404 },
      );
    }

    return NextResponse.json({
      event: { ...record, id: String(record._id), ownerId: String(record.ownerId) },
    });
  } catch (error) {
    console.error("Could not update event:", error);
    return NextResponse.json({ error: "Could not update the event." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "You must be signed in to delete an event." }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid event ID." }, { status: 400 });
  }

  try {
    await connectMongoDB();
    const record = await Event.findOneAndDelete({ _id: id, ownerId: session.user.id });
    if (!record) {
      const exists = await Event.exists({ _id: id });
      return NextResponse.json(
        { error: exists ? "You can only delete events you created." : "Event not found." },
        { status: exists ? 403 : 404 },
      );
    }
    return NextResponse.json({ message: "Event deleted." });
  } catch (error) {
    console.error("Could not delete event:", error);
    return NextResponse.json({ error: "Could not delete the event." }, { status: 500 });
  }
}
