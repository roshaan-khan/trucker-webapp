# Truck Service Booking App

A small web app where customers can see truck services and book one. Built as a learning project: **React first, then Express**, using a real agile workflow (issues, a project board, sprints, pull requests and code review).

## Project phases

| Phase | Goal | Folder |
|-------|------|--------|
| 1. Frontend | React app (Vite) with two pages: the Bookings list and the Book a service form. Bookings are kept in state and saved in `localStorage`. | `web/` |
| 2. Backend | Express REST API and a database. The React app talks to the API instead of `localStorage`. | `server/` (added in phase 2) |

Do not start phase 2 until phase 1 is merged.

## Design

UI design in Figma: https://www.figma.com/design/hW3ptX5gCpWLGQonQdhyI0 (private: ask Roshaan for access). Start with the frame `Design notes (read first)`. Each ticket names the frames to use.

## Screenshots

### Bookings Page
![Bookings page](web/public/screenshots/bookings.png)

### Book a Service Page
![Book a service page](web/public/screenshots/book-service.png)

## Run the frontend

```bash
cd web
npm install
npm run dev
npm run lint
npm run build
```

## How we work

Read [CONTRIBUTING.md](CONTRIBUTING.md). Short version:

1. Pick a ticket from the **Ready** column on the project board and move it to **In progress**.
2. Create a branch named `type/issue-number-short-name`, for example `feat/12-service-card`.
3. Commit small and often. Push your branch.
4. Open a Pull Request. Write `Closes #12` in the description.
5. Fix the review comments in the same PR. After approval it is merged and the ticket moves to **Done**.
