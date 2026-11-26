# Outside Dawgs

## Overview

Outside Dawgs helps UGA students and Athens locals find things to do around town. Anyone can browse upcoming community events and live Ticketmaster listings. After signing up, users can post events and manage the ones they created. You can also search, filter by category, and save events in your browser.

We built the app for our CSCI 4300 – Web Programming project at UGA using Next.js, React, TypeScript, and MongoDB with Mongoose.

---

## Our Team - Outside Dawgs

| Member Name      | GitHub Username      | Role          |
|------------------|----------------------|---------------|
|         Ryan Tornese         |          @ryantornese            | Project Leader  |
|         Brady Foster         |          @bef15703           | Project Manager   |
|         Allen Chang         |           @allen681           | GitHub Captain |
|         Angel Uribe         |           @AngelTuribe           |(Communication Leader - opt.)   |

---

## Project Features

- Browse events around UGA and Athens, including live listings from the Ticketmaster Discovery API.
- Create an account and sign in with email and password. Passwords are hashed with bcrypt before they are stored.
- Create, view, update, and delete community events. Signed-in users can edit or delete only events they own.
- Search events by name, location, or category, and filter the list by category.
- Save community and Ticketmaster events in the browser and view them in the Saved Events list.
- Use the responsive interface on desktop and mobile screen sizes.
- Protect the dashboard and add/edit pages with NextAuth middleware and check authentication again in event-writing API routes. Anyone can view event details without logging in.
- Leave an event description blank if there is nothing else to add.
- Show an “Invalid date” error if someone tries to add or edit an event with a date and time that have already passed.

---

## Repository Structure

```text
.
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts
│   │   │   └── register/route.ts
│   │   └── events/
│   │       ├── [id]/route.ts
│   │       └── route.ts
│   ├── dashboard/
│   │   ├── events/
│   │   │   ├── [id]/
│   │   │   │   ├── edit/page.tsx
│   │   │   │   └── page.tsx
│   │   │   └── new/page.tsx
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── page.tsx
│   ├── events_list/page.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── Providers.tsx
│   └── dashboard/          # Event, form, navigation, and shared UI components
├── config/mongodb.ts        # MongoDB connection
├── design/                  # Design mockups and splash-page notes
├── images/                  # App images and project mockups
├── lib/                     # Authentication and event validation
├── models/                  # Mongoose User and Event models
├── status/                  # Weekly project status report
├── types/                   # NextAuth type definitions
├── middleware.ts            # Dashboard route protection
├── package.json
└── README.md
```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React 19 and Next.js 15 App Router           |
| Language          | TypeScript                                   |
| Backend           | Next.js Route Handlers / Node.js             |
| Database          | MongoDB with Mongoose                        |
| Styling           | CSS and CSS Modules                          |
| Authentication    | NextAuth.js credentials provider (v5 beta)   |
| Password security | bcryptjs                                     |
| External data     | Ticketmaster Discovery API v2                |

---

## Run the development server

Install the project dependencies:

```
npm install
```

Copy `.env.example` to `.env.local` and replace its placeholder values with the credentials for your MongoDB database, NextAuth, and Ticketmaster API. Keep `.env.local` private and do not commit it.

We use MongoDB Atlas so the team can connect to the same database. Each teammate needs the shared database connection in their own `.env.local` file.

The app does not seed MongoDB with sample records. User and event collections are populated as users sign up and create community events.

Start the app:

```
npm run dev
```

The project should now be running at:
    http://localhost:3000

To check a production build, run `npm run build`.

## API References

- [Ticketmaster Discovery API v2](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/): The app requests events in Athens, Georgia, and uses the returned event names, dates, venues, images, and event links in its listings.

## API Endpoints

| Method      | Endpoint                         | Description |
| ----------- | -------------------------------- | ----------- |
| POST        | `/api/auth/register`             | Validate signup details, hash the password, and create a user. Returns `201` on success; validation and duplicate-account errors use `400` and `409`. |
| GET/POST    | `/api/auth/[...nextauth]`         | NextAuth handler for credentials authentication and session-related requests. |
| GET         | `/api/events`                    | Fetch live Ticketmaster events for Athens. |
| GET         | `/api/events?source=community`   | Fetch community events stored in MongoDB. |
| POST        | `/api/events`                    | Create a community event for the signed-in user. Returns `201`; rejects unauthenticated requests with `401`. |
| GET         | `/api/events/[id]`               | Fetch one community event by ID. |
| PUT         | `/api/events/[id]`               | Update an event owned by the signed-in user. Returns `401` if signed out and `403` if the event belongs to someone else. |
| DELETE      | `/api/events/[id]`               | Delete an event owned by the signed-in user. Returns `401` if signed out and `403` if the event belongs to someone else. |

The event endpoints also return appropriate `400` responses for invalid input or IDs, `404` when an event is not found, and `500` when a database operation fails. Ticketmaster errors are returned as `502`.

## Database Models

**User** (`models/userSchema.ts`)

| Field    | Type   | Description |
| -------- | ------ | ----------- |
| name     | String | User's display name. |
| email    | String | Unique email address, normalized to lowercase. |
| password | String | bcrypt password hash; excluded from normal queries by default. |
| role     | String | User role, defaulting to `user`. |
| createdAt | Date | Mongoose-managed account creation time. |
| updatedAt | Date | Mongoose-managed last update time. |

**Event** (`models/eventSchema.ts`)

| Field       | Type   | Description |
| ----------- | ------ | ----------- |
| name        | String | Event name. |
| category    | String | Event category used for browsing and filtering. |
| date        | String | Event date in `YYYY-MM-DD` format. |
| time        | String | Event time in 24-hour `HH:mm` format. |
| venue       | String | Event location. |
| price       | String | Price or admission information. |
| description | String | Optional details about the event; this can be left blank. |
| artwork     | String | Card artwork choice: `music`, `film`, or `game`. |
| ownerId     | String | ID of the user who created the event; used to enforce ownership for edits and deletes. |
| createdAt   | Date   | Mongoose-managed event creation time. |
| updatedAt   | Date   | Mongoose-managed last update time. |

## Client Routes

| Route                         | Description |
| ----------------------------- | ----------- |
| `/`                           | Splash page and event preview. |
| `/events_list`                | Public event browser with search, filters, and saved events. |
| `/dashboard`                  | Protected community-event dashboard. |
| `/dashboard/login`            | Sign-in form. |
| `/dashboard/signup`           | Account registration form. |
| `/dashboard/events/new`       | Protected form to create a community event. |
| `/dashboard/events/[id]`      | Public community-event details page; no login is needed. |
| `/dashboard/events/[id]/edit` | Protected edit form; only the event owner can save changes. |

Unmatched routes use the app's custom `not-found.tsx` page.

Event date checks use Athens, Georgia time. Events with a start time that has already passed are hidden from the event list. Adding or editing an event with a past date and time shows “Invalid date. Choose a future date and time.”

## Future Improvements

We started with the splash page, event forms, and basic routes, then added Ticketmaster listings, search and category filters, saved events, sign-in, and database-backed community events. Getting the API setup right and bringing separately developed pages and components together took extra coordination. We also improved the event list so it is easier to find events and does not keep showing ones that have passed.

The shared MongoDB Atlas database is now connected. We tested signup, login, and adding, viewing, editing, and deleting events with MongoDB. We also tested public event details, access restrictions, blank descriptions, and past-date errors. Before recording the demonstration, our next step is to make sure everyone has the shared database and API settings in their own `.env.local` file and can run the app. After that, we would like to add more event details and filters, expand testing, and deploy the app.

## Acknowledgements

- Thanks to the CSCI 4300 instructional staff for their guidance and to our teammates for the work they put into Outside Dawgs.
- We used Ticketmaster's Discovery API to bring live Athens-area event listings into the app.
