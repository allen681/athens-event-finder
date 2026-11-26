import Link from "next/link";
import { AppProvider } from "../components/dashboard/AppProvider";
import { Navbar } from "../components/dashboard/Navbar";
import { Footer } from "../components/dashboard/Footer";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <AppProvider>
      <div className={styles.page}>
        <div className="site-shell">
          <a className="skip-link" href="#not-found-content">Skip to content</a>
          <Navbar />
          <main id="not-found-content" className={styles.content}>
            <div className="shell">
              <p className={styles.code}>404</p>
              <h1>Page not found.</h1>
              <p className={styles.message}>
                We couldn&apos;t find that page. The link may be wrong, or the page may have moved.
              </p>
              <div className={styles.actions}>
                <Link className="button primary" href="/">Back to home</Link>
                <Link className="button secondary" href="/events_list">Browse events</Link>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </AppProvider>
  );
}
