# Splash page review

The splash page at `/` reuses the existing Athens photo, red-and-cream styling,
dashboard navbar, logo, and simulated session provider. Only the navbar receives
an optional app name; its existing dashboard default remains Around Athens.
Dashboard pages, event forms, and authentication behavior are unchanged.

## Manual checks

1. Run `npm install` and `npm run dev`, then open `http://localhost:3000`.
2. With no demo session, check that the navbar displays Outside Dawgs, Events,
   Login, and Signup. Check that each link opens the expected route.
3. Select Login, enter a name, and continue. Return home using the brand link.
   Check that Login/Signup are replaced by the session controls and Logout.
4. Refresh `/` to check session restoration. Select Logout and confirm that
   Login/Signup return. Refresh again to confirm that logout persists.
5. Repeat with Signup. These routes simulate accounts; they do not create real
   users or verify credentials.
6. Check `/` at 1440, 768, 390, and 320 pixels wide, both logged in and out.
   Confirm no horizontal scrolling, readable hero text over the photo, accessible
   navigation, and a single column of event cards on small screens.
7. Use Tab and Enter to check the skip link, navbar, and Explore events link.
   Explore events should jump to Upcoming events; keyboard focus should be visible.
8. Copy `.env.example` to `.env.local`, supply your own Ticketmaster key, and
   restart the server to test live listings. Without a key, verify that an error
   appears below the hero and the splash page/navigation still work.
9. Run `npm run build` to check compilation and TypeScript validation.

## Assignment items needing group review

No actual assignment rubric is included, so this is not a complete rubric signoff.
Compare the instructor's rubric with the following existing project limitations:

- Login and signup use a simulated session stored in sessionStorage.
- Dashboard event changes persist in localStorage, not a shared database.
- Client-side demo guards are not server-side authorization.
- Ratings and reviews were not found in the implementation; the splash copy
  describes discovery and venue details instead.
- README still contains placeholder project/team information and example routes,
  database models, and technology claims that need updating.
- Weekly status entries and final presentation/video preparation remain incomplete.

These are group responsibilities to confirm, not features added by the splash work.
