# Weekly Status Report

**Project Name:** UGA & Athens Event Discovery and Review Platform

**Group Name:** Outside Dawgs

**Project Manager:** Angel Uribe

**Team Members:** Ryan Tornese, Angel Uribe, Allen Chang, Brady Foster


---

## Group Selfie
Upload image to `/images/` and link it below:

![Group Photo](../images/Grouppicture.HEIC)

---

## Proposed Week #1 Kickoff Plan

These are planned tasks, not completed work.

- **Angel Uribe:** Set up a team check-in. Agree on the first features to build (browse events, view event details, and add an event), then write down the decisions and assign next week's tasks.
- **Ryan Tornese:** Go through the mockups in [design/mockups.md](../design/mockups.md). Make a simple list of the pages the site needs and what a user should be able to do on each page.
- **Allen Chang:** Read the [Ticketmaster API docs](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/) and check what the Athens search returns. Share the results and any problems with the team.
- **Brady Foster:** Set up the Next.js project in this repository and check that everyone can start it on their computer. Write down the steps to run it and test the Athens API request.
- **Everyone:** Meet at the end of the week, share what you found or set up, and pick the next tasks.

**By the end of the week:** A list of the first features and pages, a check of Ticketmaster events for Athens, and a project that runs on each team member's computer.

---

## Progress Summary - **Week #1:**  Monday, October 12th -  Sunday, October 18th

** What we completed this week:**  
- **Ryan Tornese:** Our web app will consist of the following pages: Splash/non-authenticated page, authentification page, and an edit/add page. The splash/non-authenticated page will allow users to see what events are going on in Athens as well as prompt the user to log in. The authentification page will allow the user to log in and bring users back to the splash page. This will unlock access to the edit and add page for the user, who will be able to add events to the web app as well as edit existing ones that they previously added. 
- **Angel Uribe:** I got `npm run dev` working and got the API to return data, so we could run the app locally and see the API response.
- **Allen Chang:** Uploaded the mockups for the authenticated page so we had a design to follow.

** Issues / blockers encountered:**  
-  **Ryan Tornese:** Will require further exploration for the page index as the web app comes to fruition to see if there are any additional unexpected pages or edge cases to be aware of. 
- **Angel Uribe:** The API needed a key, and getting it set up was harder than I expected.

** Goals for next week:**
-  **Ryan Tornese:** Create a hierarchy of prioritized functionality to understand the most optimal order of implementation for each page. Will require communication with other team members to divide workload and understand implementation challenges.
- **Angel Uribe:** Build on the website and add more to it.

---

## Progress Summary - **Week #2:**  Monday, October 19th -  Sunday, October 25th

** What we completed this week:**  
- Developed the splash page with a background image, project description, and navigation options.
- Implemented multiple client-side routes using Next.js App Router.
- Created an event-list page that dynamically displays event components, an add-event form with React state, input change handlers, and form submission functionality, and a login and signup interface with conditional rendering, 
- Applied CSS styling to improve appearance and responsiveness.

** Issues / blockers encountered:**  
-  Slicing the deliverables into a balanced work load for each member.
-  Integrating independently developed components into the existing project.

** Goals for next week:**  
-  Solidify and smooth out the frontend design.
-  Begin thinking about backend implementation.

---

## Progress Summary - **Week #3:**  Monday, October 26th -  Sunday, November 1st

** What we completed this week:**  
- **Angel Uribe:** I spent time preparing for the next parts of the project and reviewing what still needed to be done.
- **Allen Chang:** The dashboard I added in Week #2 included the event list, add/edit forms, and delete confirmation.

** Issues / blockers encountered:**  
- **Angel Uribe:** I was dealing with several medical issues this week, which made it harder for me to stay in regular communication with the team.

** Goals for next week:**  
- **Angel Uribe:** Catch up with the team and continue moving the planned features forward.

---

## Progress Summary - **Week #4:**  Monday, November 2nd -  Sunday, November 8th

** What we completed this week:**  
- **Angel Uribe:** Started working on ways to make the event list easier to browse, including filtering events by category. I continued that work this week.
-  **Ryan Tornese:** Fixed an issue where expired or old events would display in the events page
- **Allen Chang:** My dashboard was still using browser storage for events and a demo login. Connecting it to the real login and database was still needed.

** Issues / blockers encountered:**  
-  Finding a specific event was difficult due to no filter feature. It was fixed and now event browsing is easier
-  Events page was keeping old events displayed. It was fixed so only current or upcoming events are presented.

** Goals for next week:**  
-  Fully implement the backend and make final polishes to the web app functionality.
-  Update README

---

## Progress Summary - **Final Week:**  Monday, November 9th -  Sunday, November 15th

** What we completed this week:**  
- **Angel Uribe:** Improved event browsing with category filters, live Ticketmaster listings, and saved events, and tested the filters, saved events after reload, and the layout at 320 pixels wide. I also completed the authentication and community-event CRUD code, reviewed the presentation and video requirements, and updated the README. The MongoDB connection still needs credentials and a live test. The production build passed.
- **Allen Chang:** I added a custom 404 page with links back to the home page and event list and set up our shared MongoDB Atlas database using the backend code already in the repo.
- Fixed blank descriptions and added an error for past event dates and times. Made event details public while keeping add/edit/delete protected.
- Tested signup, login, logout, and adding, editing, and deleting events. Checked that passwords were hashed and users could only change their own events.
- **Ryan Tornese:** I completed the demo and made sure the deliverables were met in timely fashion.


** Issues / blockers encountered:**  
- The first build attempt could not run because the project dependencies were not installed. I installed them from the lockfile, then the build passed.
- **Angel Uribe:** The MongoDB connection details were not available, so I could not verify signup or event CRUD against a live database.
- **Allen Chang:** Needed to share my env.local with MongoDB key with my team members so the project would function correctly.
- **Ryan Tornese:** When attempting the demo I ran into several slip ups and had to make edits/ restart certain sections. Fun challenge all around!

** Next steps (planned):**
- **Angel Uribe:** Connect the app to the shared MongoDB database and test signup and event CRUD end to end.
- **Allen Chang:** Make sure Atlas works with the IP Address of the presentation location. Add IP: 0.0.0.0/0 and test to see if Atlas will allow connection requests from any IP.
- **Ryan Tornese:** Communicate with team members to refine presentation and come up with a strategy for in class demo.

** Video preparation plans:**  
- **Angel Uribe:** I reviewed the rubric and plan to follow its order in the demo, from unauthenticated browsing through signup and event management to the source-code walkthrough. I will record after the MongoDB connection is configured and tested.
- **Allen Chang:** Provide Atlas invitations to team members so they can access the database.
- **Ryan Tornese:** Kudos to Angel and Allen for helping me along the way with the prep and helping fill any remaining gaps.

** Presentation preparation plans:**  
- **Angel Uribe:** I checked the technology, routes, models, API endpoints, authentication, and external API requirements and updated the README to match the project. The team member names still need to be added.
- **Allen Chang:** I need to start preparing a rough draft script for speaking parts for the presentation.
- **Ryan Tornese:** Coordinate familiarity and ownership with team members to ensure we hit every base and presentation goes smoothly.
---
