# SamStore — Product Listing App

A small, clean product catalogue app built with React and TypeScript using the Platzi Fake Store API.
The goal was simple: build something fast, responsive, and easy to use — while keeping the codebase structured and testable.

---

## Tech Stack

* **React 19 + Vite 8** — fast development and build
* **TypeScript (strict)** — type safety across the app
* **Tailwind CSS v4** — utility-first styling
* **React Router v7** — routing
* **Axios** — API calls
* **Zod** — runtime validation
* **Context API** — global cart state
* **Cypress** — end-to-end testing

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm run dev
```

Open: http://localhost:5173

### Production build

```bash
npm run build
npm run preview
```

---

## Running Tests

Make sure the dev server is running first.

```bash
# Terminal 1
npm run dev

# Terminal 2 (UI mode)
npm run cy:open

# Terminal 2 (headless)
npm run cy:run
```

---

## Project Structure

```
src/
├── components/     reusable UI (cards, layout, filters)
├── context/        cart state (Context API)
├── hooks/          filtering + sorting logic
├── pages/          main screens (home, product, cart)
├── router/         route configuration
└── services/       API client + validation

cypress/
└── e2e/            end-to-end tests

docs/
└── TESTING.md      testing notes
```

---

## What’s Inside

* Product listing powered by the Platzi API
* Filter by multiple categories (URL-based state)
* Sorting (price + name)
* Pagination with simple caching (no refetch when going back)
* Cart system (add/remove/update quantity)
* Cart persistence using localStorage
* Loading skeletons while fetching data
* Error handling with retry option
* Fully responsive layout

---

## Notes & Decisions

* The API only supports filtering by one category, so multi-category filtering is handled on the client.
* Because of that, filtered results may look “incomplete” on a single page.
* Products with price = 0 are ignored to avoid invalid entries.
* Product ratings are mocked (based on price) since the API doesn’t provide them.
* Image fallback is used for broken/missing images.

---

## Limitations

* No real checkout flow (UI only)
* Client-side filtering can feel inconsistent with pagination
* Ratings are not real user data

---

## Extras

* URL keeps full state (filters, sort, page) — easy to share
* Simple in-memory cache for better navigation experience
* Zod validation before updating state
* Code-splitting for smaller production bundles
* Cypress test suite (~40 tests across core flows)

---

## Final Thoughts

This project focuses more on structure, reliability, and UX rather than adding unnecessary complexity.
It’s meant to reflect how I approach building real-world frontend applications — clean, predictable, and user-friendly.
