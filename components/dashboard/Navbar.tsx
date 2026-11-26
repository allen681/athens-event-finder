"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useApp } from "./AppProvider";
import { Icon } from "./Icon";

export function Navbar({ appName = "Outside Dawgs" }: { appName?: string }) {
  const { user } = useApp();
  const path = usePathname();
  const eventsPath = user ? "/dashboard" : "/events_list";
  const active = path.startsWith("/dashboard/events") || path === "/dashboard";

  return <header className="site-header shell">
    <nav className="navbar" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label={`${appName} home`}>
        <span className="brand-mark"><Icon name="brand-pin" /></span>
        <span>{appName.toUpperCase()}</span>
      </Link>
      <Link className={`nav-events${active ? " active" : ""}`} href={eventsPath} aria-current={active ? "page" : undefined}>Events</Link>
      <div className="account">
        {user ? <>
          <span className="avatar" aria-hidden="true">{user.initials}</span>
          <span className="welcome">Welcome, {user.name.split(" ")[0]}</span>
          <button className="button secondary logout" onClick={() => void signOut({ callbackUrl: "/" })}>Logout</button>
        </> : <>
          <Link className="login-link" href="/dashboard/login">Login</Link>
          <Link className="button primary signup" href="/dashboard/signup">Signup</Link>
        </>}
      </div>
    </nav>
  </header>;
}
