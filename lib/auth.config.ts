import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  providers: [],
  session: { strategy: "jwt" },
  pages: { signIn: "/dashboard/login" },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    authorized({ auth, request }) {
      const path = request.nextUrl.pathname;
      if (path === "/dashboard/login" || path === "/dashboard/signup") return true;
      const isEventDetails = /^\/dashboard\/events\/[^/]+$/.test(path) && path !== "/dashboard/events/new";
      if (isEventDetails) return true;
      return Boolean(auth?.user);
    },
  },
} satisfies NextAuthConfig;
