import { EventDetail } from "../../../../../components/dashboard/EventDetail";
export default async function EditDashboardEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; return <EventDetail id={id} edit />;
}
