"use client"

import { useEffect, useState } from "react";
import { Navbar } from "../../components/dashboard/Navbar"
import { Footer } from "../../components/dashboard/Footer"
import { AppProvider } from "../../components/dashboard/AppProvider";
import styles from "../dashboard/dashboard.module.css";
import { EventBrowser } from "../../components/dashboard/EventBrowser";

export default function EventList() {
    const dummyEventsList = [
        {id: 0, name: ""}
    ]

    return(
        <AppProvider>
            <div className={styles.scope}>
                <div className="site-shell">
                    <a className="skip-link" href="#dashboard-content">Skip to content</a>
                        <Navbar />
                        <main id="dashboard-content">
                            <EventBrowser authenticated></EventBrowser>
                        </main>
                        <Footer />
                </div>
            </div>
        </AppProvider>
    );
}