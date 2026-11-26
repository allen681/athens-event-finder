import { redirect } from "next/navigation";
import { auth } from "../../lib/auth";
import { DemoGate } from "../../components/dashboard/DemoGate";
import { EventBrowser } from "../../components/dashboard/EventBrowser";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/dashboard/login");
  return <DemoGate><EventBrowser authenticated /></DemoGate>;
}
