"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useApp } from "./AppProvider";

export function DemoGate({ children }: { children: ReactNode }) {
  const { user, ready } = useApp();
  if (!ready) return <div className="shell state-panel" role="status">Loading your dashboard…</div>;
  if (!user) return <div className="shell state-panel"><p className="eyebrow">YOUR ATHENS STARTS HERE</p><h1>MAKE YOURSELF AT HOME.</h1><p>Log in to add and manage events.</p><Link className="button primary" href="/dashboard/login">Login</Link></div>;
  return children;
}
