import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProvider } from "../../components/dashboard/AppProvider";
import { Navbar } from "../../components/dashboard/Navbar";
import { Footer } from "../../components/dashboard/Footer";
import styles from "./dashboard.module.css";

export const metadata: Metadata = { title: "Around Athens Dashboard | Outside Dawgs" };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <AppProvider><div className={styles.scope}><div className="site-shell">
    <a className="skip-link" href="#dashboard-content">Skip to content</a>
    <Navbar /><main id="dashboard-content">{children}</main><Footer />
  </div></div></AppProvider>;
}
