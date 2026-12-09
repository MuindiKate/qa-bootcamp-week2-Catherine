# QA Bootcamp Week 2: Catherine Muindi

Playwright UI and API tests for the Toolshop practice site (https://practicesoftwaretesting.com).

## Run it in three steps

1. `npm install`
2. `npx playwright install chromium`
3. `npx playwright test`

Optional: `cp .env.example .env` if you need to change the site or API address. Never commit `.env`.

## What's in it

| Folder / file | What it is |
|---|---|
| `tests/` | UI tests (home page, search, login, category filter) and API tests (products, cart) |
| `tests/pages/` | Page objects (HomePage) |
| `tests/helpers/cart-api.ts` | Cart API helpers (get a product id, create, add to, read and delete a cart) |
| `tests/capstone/` | Week 2 capstone: C2 filter by category (UI) and C4 add to cart (API) |
| `tests/drill/` | Flakiness drill: the fixed test and the original fixed-wait version |
| `features/cart-quantity.feature` | Cucumber scenarios for cart quantity |

## Useful commands

- Run one file: `npx playwright test tests/capstone/c4-add-to-cart.spec.ts`
- Watch the browser: `npx playwright test --headed`
- Record a trace: `npx playwright test --trace on`
- Open the report: `npx playwright show-report`- Flakiness drill, fixed version: `npx playwright test tests/drill --repeat-each=20`
- Flakiness drill, original flaky version: `RUN_UNFIXED=1 npx playwright test tests/drill --repeat-each=20`

## Cucumber

`features/cart-quantity.feature` documents the cart quantity rules in Gherkin. It is **not automated**: there are no step definitions and Cucumber is not installed.