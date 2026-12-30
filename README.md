# Toolshop Playwright tests

Automated tests for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com), a practice e-commerce site.
Written in JavaScript with [Playwright](https://playwright.dev) and the Page Object Model.

- **27 UI tests** that run in Chromium, Firefox and WebKit (the engine of Safari)
- **8 API tests**
- 89 test runs in total

All test cases are described in [TEST_CASES.md](TEST_CASES.md).

![Playwright HTML report](docs/report.png)

## Setup

You need [Node.js](https://nodejs.org) 20 or newer. Run these commands in this folder:

```bash
npm install
npx playwright install chromium firefox webkit
```

## Run the tests

| Command | What it does |
|---|---|
| `npx playwright test` | Runs everything (a few minutes) |
| `npx playwright test --project=chromium` | Runs the UI tests in one browser |
| `npx playwright test --project=api` | Runs only the API tests |
| `npx playwright test tests/ui/login.spec.js` | Runs one file |
| `npx playwright test -g "log out"` | Runs tests whose name contains the text |
| `npm run test:headed` | Shows the browser while the tests run |
| `npm run test:ui` | Opens Playwright's UI mode |

## See the report

```bash
npm run report
```

This opens the HTML report of the last run. A failed test has a screenshot, and its retry has a trace that shows every step.

## Folder structure

```text
api/          API clients
components/   Parts shared by several pages (header, address form)
fixtures/     Gives each test its page objects and API clients
pages/        Page objects: locators and actions
test-data/    Users, address and message used by the tests
tests/api/    API tests
tests/ui/     UI tests
utils/        Small helper functions
```

## Good to know

- The site is public and shared. Its data can reset, so the tests never hardcode product IDs or prices.
- A full run places 6 test orders (Cash on Delivery) and sends 3 contact messages on the practice site.
- Creating an account is mocked, so no real accounts are made.
- A test that fails is retried once. The site is sometimes slow, so a test marked "flaky" in the report passed on the retry.
- The login in `test-data/users.js` is the site's public demo account.
