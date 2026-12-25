# QA Automation assessment: Sauce Demo

Manual and automated tests for one use case: log in, browse and sort, add to cart, check out.

- Manual test suite (A1): [docs/manual-test-suite.md](docs/manual-test-suite.md)
- Automated tests (A2): [tests/](tests)
- Section B answers: [ANSWERS.md](ANSWERS.md)
- AI use: [AI_USAGE.md](AI_USAGE.md)

## Setup

Needs Node.js 20 or later.

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

`.env` holds the site URL and users. The example file already has the public practice values from the Sauce Demo login page.

## Run

```bash
npm test                      # all tests, no browser window
npm run test:headed           # watch the browser
npx playwright test -g TC07   # one test case
npm run report                # open the HTML report
```

Results: `reports/html` (HTML) and `reports/junit.xml` (JUnit). A failed test also saves a screenshot and a trace in `test-results/`, and both appear in the HTML report.

## Structure

| Folder | Contents |
|---|---|
| `config/` | Reads the URL and users from `.env` |
| `pages/` | Page objects: all locators and page actions |
| `tests/` | Tests, shared fixtures and the price helper |
| `docs/` | Manual test suite |

Each test starts in a new browser context and logs in for itself, so tests can run alone and in any order. Retries are off so that a flaky test is seen, not hidden.

## Manual case to automated test

| Manual case | Automated test |
|---|---|
| TC01 | `login.spec.ts` – TC01 standard user logs in |
| TC02 | `login.spec.ts` – TC02 locked-out user sees an error |
| TC03 | `login.spec.ts` – TC03 wrong password is rejected |
| TC06 | `products.spec.ts` – TC06 sorts by price high to low |
| TC07 | `products.spec.ts` – TC07 sorts by price low to high |
| TC09 | `cart.spec.ts` – TC09 adding two items and removing one updates the badge and the cart |
| TC13 | `checkout.spec.ts` – TC13 full checkout shows the right total and empties the cart |
| TC14 | `checkout.spec.ts` – TC14 checkout is stopped when the first name / last name / postal code is missing (3 runs) |
| TC15 | `checkout.spec.ts` – TC15 cancel on the overview keeps the cart and places no order |
| TC20 | `login.spec.ts` – TC20 products page cannot be opened by URL after logging out |
| TC04, TC05, TC10, TC11, TC21 | Not automated yet (marked "Yes – next batch") |
| TC08, TC12, TC16, TC17, TC18, TC19, TC22, TC23, TC24, TC25, EX01 | Manual only |

## Growing to 200 tests

I would keep one page object per page and one spec file per feature, and tag tests `@smoke` or `@regression`, so a small smoke set runs on every build and the full set runs nightly. Tests that differ only in data would become parameterized tests. Most new tax, validation and sorting checks would go to the API or unit layer, so the UI suite covers customer journeys rather than every combination. To keep it fast, tests would reuse a saved login session (except the login tests) and run in parallel shards in CI. Test data would be created through an API, so tests never share it. A flaky test would be tracked and fixed as a defect, not hidden behind retries.
