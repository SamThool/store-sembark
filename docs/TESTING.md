# Cypress Testing Documentation

## Overview

This project uses **Cypress** for end-to-end (E2E) testing. All tests run against the live Vite dev server (`http://localhost:5173`) and exercise real API calls against the `escuelajs.co` backend — no mocking — so they test the full user journey including network behaviour.

---

## Directory Structure

```
cypress/
├── e2e/
│   ├── home.cy.ts        # Home page, product grid, and pagination tests
│   ├── filters.cy.ts     # Category + sort filter tests
│   ├── cart.cy.ts        # Cart lifecycle tests (add, remove, persist)
│   └── navigation.cy.ts  # Routing and navigation tests
├── support/
│   ├── commands.ts       # Custom Cypress commands
│   └── e2e.ts            # Support entry-point (imports commands)
└── tsconfig.json         # Cypress-specific TypeScript config

cypress.config.ts         # Cypress configuration
```

---

## Running the Tests

> **Prerequisite:** The Vite dev server must be running before launching Cypress.

```bash
# Terminal 1 — start the dev server
npm run dev

# Terminal 2 — interactive mode (recommended for development)
npm run cy:open

# Terminal 2 — headless CI mode
npm run cy:run
```

---

## Configuration (`cypress.config.ts`)

| Option | Value | Reason |
|---|---|---|
| `baseUrl` | `http://localhost:5173` | Matches the Vite dev server |
| `viewportWidth` | `1280` | Desktop breakpoint so FilterBar is fully visible |
| `defaultCommandTimeout` | `12 000 ms` | Generous timeout for live API responses |
| `video` | `false` | Disabled to keep CI artefacts lean |
| `specPattern` | `cypress/e2e/**/*.cy.ts` | All TypeScript spec files |

---

## Custom Commands (`cypress/support/commands.ts`)

| Command | Signature | Description |
|---|---|---|
| `cy.clearCart()` | `() => void` | Wipes `cartItems` from `localStorage` before each test to guarantee a clean state |
| `cy.waitForProducts()` | `() => void` | Waits until the product grid is in the DOM and the loading skeleton is gone. Works for both fresh loads and cached page re-visits. |
| `cy.addFirstProductToCart()` | `() => void` | Waits for the product grid then clicks the first `[data-cy="add-to-cart"]` button. Relies on `waitForProducts()` having been called in `beforeEach` first. |

> **Design note:** `waitForProducts` does **not** require the loading skeleton to appear first. This makes it safe to call multiple times within the same test (e.g. after returning to a cached page where the skeleton is never shown).

---

## Test Suites

### `home.cy.ts` — Home Page & Pagination

| Test | What is asserted |
|---|---|
| Displays the store headline | `"Discover"` and `"Premium"` text visible |
| Shows loading skeleton while fetching | `[data-cy="loading-skeleton"]` exists immediately after `cy.visit` |
| Renders the product grid after loading | `[data-cy="product-card"]` count > 0 |
| Shows max 20 products per page | card count ≤ 20 |
| Each card has name, price, add-to-cart | All three selectors exist within the card |
| Previous button disabled on page 1 | `[data-cy="prev-page"]` is `disabled` |
| Page indicator defaults to "Page 1" | indicator contains `Page 1` |
| Next navigates to page 2 | Grid settles, indicator shows `Page 2` |
| Previous returns to page 1 | Grid settles, indicator shows `Page 1` |
| Cache: revisiting page 1 skips skeleton | `product-grid` appears immediately, `loading-skeleton` never shows |

---

### `filters.cy.ts` — Filter Bar

> Category buttons are selected by `[data-cy^="category-"]:not([data-cy="category-all"])` — never by brittle `button:not(...)` chains — so tests are immune to new buttons being added to the page.

| Test | What is asserted |
|---|---|
| Category pills render | `[data-cy="category-all"]` visible |
| Category pill sets `categoryId` in URL | URL includes `categoryId=` |
| "All Products" clears `categoryId` from URL | URL does not include `categoryId=` |
| Sort defaults to `recommended` | select value = `recommended` |
| Selecting `price-asc` sets URL param | URL includes `sort=price-asc` |
| Selecting `price-desc` sets URL param | URL includes `sort=price-desc` |
| Selecting `name-asc` sets URL param | URL includes `sort=name-asc` |
| Selecting `name-desc` sets URL param | URL includes `sort=name-desc` |
| `price-asc` renders cards lowest-first | Extracted prices equal their sorted copy |
| `price-desc` renders cards highest-first | Extracted prices equal their reverse-sorted copy |
| `name-asc` renders cards A→Z | Extracted names equal their `localeCompare` sorted copy |
| `name-desc` renders cards Z→A | Extracted names equal their reverse `localeCompare` copy |
| Sort param persists on reload (link share) | After `cy.visit(url)`, select still shows the saved value |
| Category param persists on reload (link share) | After `cy.visit(url)`, URL still includes `categoryId=` |

---

### `cart.cy.ts` — Cart Lifecycle

| Test | What is asserted |
|---|---|
| Empty cart page on first visit | `[data-cy="empty-cart"]` visible |
| No badge when cart is empty | `[data-cy="cart-badge"]` does not exist |
| Badge shows `1` after adding a product | Badge contains `1` |
| Added product appears on `/cart` | One `[data-cy="cart-item"]` row |
| Adding same product twice increments qty | One row; qty reads `Qty: 2` |
| Cart total = price × quantity | `cart-item-total` matches `cart-total` |
| Trash removes the item → empty state | `[data-cy="empty-cart"]` visible |
| Badge disappears after removing only item | `cart-badge` does not exist |
| Cart persists across full page refresh | Badge still shows `1` after `cy.reload()` |
| Checkout button is visible | `[data-cy="checkout-button"]` visible |

---

### `navigation.cy.ts` — Routing

| Test | What is asserted |
|---|---|
| Logo click navigates to `/` | URL equals base URL |
| Cart icon navigates to `/cart` | URL includes `/cart` |
| Product card click → detail page | URL includes `/product/` |
| Detail page shows name, price, Add to Cart | All three elements visible |
| Back link on detail page → listing | URL equals base URL |
| Unknown route renders 404 | Page contains `404` |

---

## `data-cy` Attribute Reference

| Selector | Element | Location |
|---|---|---|
| `nav-logo` | Brand logo link | `Layout.tsx` |
| `nav-cart-link` | Cart icon link in header | `Layout.tsx` |
| `cart-badge` | Item-count badge on cart icon | `Layout.tsx` |
| `loading-skeleton` | Skeleton grid during API fetch | `Home.tsx` |
| `product-grid` | Grid of loaded product cards | `Home.tsx` |
| `empty-state` | "No products found" message | `Home.tsx` |
| `error-state` | API error container | `Home.tsx` |
| `error-message` | Error paragraph | `Home.tsx` |
| `retry-button` | Reload button in error state | `Home.tsx` |
| `pagination` | Pagination controls wrapper | `Home.tsx` |
| `prev-page` | Previous page button | `Home.tsx` |
| `next-page` | Next page button | `Home.tsx` |
| `page-indicator` | "Page N" label | `Home.tsx` |
| `category-all` | "All Products" pill | `FilterBar.tsx` |
| `category-{id}` | Per-category pill (dynamic) | `FilterBar.tsx` |
| `sort-select` | Sort dropdown `<select>` | `FilterBar.tsx` |
| `product-card` | Link wrapping each product card | `ProductCard.tsx` |
| `product-name` | Product title `<h3>` | `ProductCard.tsx` |
| `product-price` | Price `<span>` | `ProductCard.tsx` |
| `add-to-cart` | Add-to-cart button | `ProductCard.tsx` |
| `empty-cart` | Empty cart container | `Cart.tsx` |
| `cart-item-list` | `<ul>` of cart rows | `Cart.tsx` |
| `cart-item` | Individual `<li>` row | `Cart.tsx` |
| `cart-item-name` | Item name `<h3>` | `Cart.tsx` |
| `cart-item-qty` | Quantity badge | `Cart.tsx` |
| `remove-from-cart` | Trash icon button | `Cart.tsx` |
| `cart-item-total` | Line-item subtotal | `Cart.tsx` |
| `cart-subtotal` | Subtotal in order summary | `Cart.tsx` |
| `cart-total` | Grand total in order summary | `Cart.tsx` |
| `checkout-button` | Proceed to Checkout button | `Cart.tsx` |

---

## Known Behaviours & Design Decisions

### Why no API mocking?
Tests hit the real API to catch integration failures early (schema drifts, endpoint changes). `defaultCommandTimeout` is 12 s and `waitForProducts` uses a 25 s timeout to absorb network latency.

### `waitForProducts` design
The helper waits for `product-grid` to appear **and** `loading-skeleton` to disappear. It does **not** assert the skeleton must appear first — this makes it safe for cached page revisits where the skeleton is skipped entirely.

### `addFirstProductToCart` design
This command does **not** internally call `waitForProducts`. Every spec that uses it calls `waitForProducts` in its `beforeEach`, so the products are guaranteed to be visible by the time the command runs. Calling `waitForProducts` twice would cause the skeleton assertion to fail since the skeleton is already gone.

### `data-cy` over class selectors
Tailwind classes change during UI iteration. `data-cy` attributes are semantic, invisible to end-users, and only change when the underlying feature changes — making tests immune to style refactors.

### `cy.clearLocalStorage('cartItems')` in every `beforeEach`
Cart state is persisted to `localStorage`. Without clearing it before each test, state leaks between tests producing order-dependent flakiness.
