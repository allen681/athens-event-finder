"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState, type FormEvent } from "react";
import { Card } from "./Card";

export function AuthForm({ signup = false }: { signup?: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (signup) {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
        });
        const result: unknown = await response.json();
        if (!response.ok) {
          const message = result && typeof result === "object" && "error" in result &&
            typeof result.error === "string"
            ? result.error
            : "Unable to create your account.";
          setError(message);
          return;
        }
      }

      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(signup
          ? "Your account was created, but sign in failed. Please try logging in."
          : "Invalid email or password.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(signup
        ? "Could not create your account. Check your connection and try again."
        : "Could not sign in. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="shell login-page">
      <p className="eyebrow">GOOD PLANS START HERE</p>
      <h1>{signup ? "JOIN THE CROWD." : "WELCOME BACK."}</h1>
      <p className="intro">Your next Athens plan is waiting.</p>
      <Card className="login-card">
        <h2>{signup ? "Create your account" : "Login to your account"}</h2>
        <p>Use your email and password to {signup ? "create an account" : "sign in"}.</p>
        <form onSubmit={submit}>
          {signup && (
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={50}
              />
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={254}
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={signup ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              maxLength={128}
            />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button primary" type="submit" disabled={submitting}>
            {submitting ? "Please wait…" : signup ? "Create account" : "Login"}
          </button>
        </form>
        <Link className="back-link" href="/">Browse events without logging in →</Link>
      </Card>
    </div>
  );
}
