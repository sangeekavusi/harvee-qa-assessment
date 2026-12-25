# A1. Manual test suite: shop and check out

Application: [Sauce Demo](https://www.saucedemo.com). Users and the shared password are listed on its login page.

## 1. Questions and assumptions

| # | Question for the product owner | Assumption I test against |
|---|---|---|
| Q1 | Is the postal code checked against a format, or only for being filled in? | Any text is accepted, but spaces alone count as empty. |
| Q2 | Can a customer start checkout with an empty cart? | No. An order needs at least one item. |
| Q3 | Which tax rate applies, and how is it rounded? | One rate on the item total, rounded to the nearest cent. |
| Q4 | Where should Cancel on the overview page take the customer? | To the products page, with the cart unchanged. |
| Q5 | When two products have the same price, in what order should they appear? | Any order is fine, as long as the prices are in order. |
| Q6 | Is an account locked after several wrong passwords? | Not in scope. Only the supplied locked-out user is locked. |
| Q7 | Should the cart survive a page refresh? | Yes. |
| Q8 | Which browsers and screen sizes are supported? | Latest Chrome, Firefox, Safari and Edge, from 375 px wide. |

## 2. Test cases

"Logged in" means logged in as `standard_user`, with an empty cart unless stated. Details = first name `Asha`, last name `Kumar`, postal code `600001`.

| ID | Area | Type | Title | Pre-conditions | Steps | Test data | Expected result | Priority | Automate? and why |
|---|---|---|---|---|---|---|---|---|---|
| TC01 | Login | Positive | Standard user logs in | On the login page | 1. Enter username and password 2. Click Login | `standard_user` | Products page is shown with products | P1 | Yes – smoke test on every build |
| TC02 | Login | Negative | Locked-out user sees an error | On the login page | 1. Enter username and password 2. Click Login | `locked_out_user` | Error says the user has been locked out; stays on login page | P1 | Yes – access rule, stable |
| TC03 | Login | Negative | Wrong password is rejected | On the login page | 1. Enter username and a wrong password 2. Click Login | `standard_user` / `wrong-password` | Error says username and password do not match; stays on login page | P1 | Yes – access rule, stable |
| TC04 | Login | Negative | Empty username or password is rejected | On the login page | 1. Click Login with both empty 2. Enter only the username, click Login | Empty; `standard_user` | 1. "Username is required" 2. "Password is required" | P2 | Yes – next batch, simple to parameterize |
| TC05 | Products | Positive | Sorts by name, A to Z and Z to A | Logged in | 1. Choose Name (Z to A) 2. Choose Name (A to Z) | – | The whole list is in the chosen order each time | P2 | Yes – next batch, same pattern as TC07 |
| TC06 | Products | Positive | Sorts by price high to low | Logged in | 1. Choose Price (high to low) 2. Read every price | – | Every price is equal to or lower than the one before; no product is missing | P1 | Yes – easy to miss by eye |
| TC07 | Products | Positive | Sorts by price low to high | Logged in | 1. Choose Price (low to high) 2. Read every price | – | Every price is equal to or higher than the one before; no product is missing | P1 | Yes – easy to miss by eye |
| TC08 | Products | Positive | Product details match the products page | Logged in | 1. Note a product's name, price and picture 2. Click its name | Sauce Labs Backpack | Same name, price and picture on the details page | P2 | No – the picture needs a person to judge |
| TC09 | Cart | Positive | Add two items, remove one | Logged in | 1. Add both items 2. Remove the first on the products page 3. Open the cart | Backpack, Bike Light | Badge shows 1, 2, then 1; cart holds only the Bike Light | P1 | Yes – core flow |
| TC10 | Cart | Positive | Remove an item from the cart page | Logged in, one item in cart | 1. Open the cart 2. Click Remove | Backpack | Cart is empty; badge disappears | P2 | Yes – next batch |
| TC11 | Cart | Boundary | Add every product, then remove them all | Logged in | 1. Add all products 2. Remove them all | All 6 products | Badge shows 6, then disappears | P2 | Yes – next batch |
| TC12 | Cart | Positive | Cart survives a refresh | Logged in, one item in cart | 1. Refresh the page | Backpack | Badge still shows 1; item still in cart (Q7) | P3 | No – low risk, quick by hand |
| TC13 | Checkout | Positive | Full checkout | Logged in | 1. Add both items 2. Open the cart, click Checkout 3. Enter details, Continue 4. Check the amounts 5. Finish 6. Open the cart | Backpack, Bike Light, Details | Item total = sum of the prices; total = item total + tax; thank-you message; cart is empty | P1 | Yes – the flow that earns money |
| TC14 | Checkout | Negative | Missing first name, last name or postal code | Logged in, one item in cart, on Your Information | 1. Leave one field empty, fill the others 2. Click Continue 3. Repeat for each field | Details, less one field | "First Name / Last Name / Postal Code is required"; stays on the page | P1 | Yes – one parameterized test |
| TC15 | Checkout | Positive | Cancel on the overview places no order | Logged in, one item in cart, on the overview | 1. Click Cancel 2. Open the cart | Backpack, Details | No thank-you page; products page is shown; item still in cart (Q4) | P1 | Yes – business rule |
| TC16 | Checkout | Negative | Postal code of only spaces is rejected | Logged in, one item in cart, on Your Information | 1. Enter the names 2. Enter three spaces as the postal code 3. Click Continue | Postal code: 3 spaces | "Postal Code is required" (Q1) | P2 | No – wait for the answer to Q1 |
| TC17 | Checkout | Boundary | Very short, very long and special-character names | Logged in, one item in cart, on Your Information | 1. Enter each set of data 2. Click Continue | 1 character; 256 characters; `O'Brien-Ü` | Accepted, or a clear message; the page layout does not break | P3 | No – limits unknown; belongs at API layer |
| TC18 | Checkout | Negative | Checkout with an empty cart | Logged in, cart empty | 1. Open the cart 2. Try to click Checkout | – | Checkout cannot be started (Q2) | P2 | No – wait for the answer to Q2 |
| TC19 | Checkout | Boundary | Amounts are rounded to the cent, at the smallest, largest and mixed orders | Logged in | 1. Go to the overview with the first cart 2. Repeat with the other carts | Onesie ($7.99); all 6 products; Bike Light + Fleece Jacket | Item total, tax and total each show two decimals; total = item total + tax (Q3) | P2 | No – many combinations, belongs at unit layer |
| TC20 | Security | Negative | Products page by URL after logging out | Logged in | 1. Log out from the menu 2. Type the products page URL | `/inventory.html` | Login page with an error; no products shown | P1 | Yes – security rule |
| TC21 | Security | Negative | Other inner pages by URL when logged out | Logged out | 1. Type each URL | `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html` | Login page with an error each time | P1 | Yes – next batch, parameterized |
| TC22 | Security | Negative | Browser Back after logging out | Logged in | 1. Log out 2. Press the browser's Back button | – | Products are not shown; login page stays | P2 | No – browser caches differ, check by hand |
| TC23 | Usability | Usability | Checkout errors are easy to understand and fix | Logged in, one item in cart, on Your Information | 1. Click Continue with empty fields 2. Read the message 3. Fix the field and continue | – | Message names the field, is easy to see, and typed values are kept | P2 | No – needs human judgement |
| TC24 | Compatibility | Browser / screen size | Full flow on a phone-sized screen and other browsers | On the login page | 1. Repeat TC13 on each setup | 375×667 in Chrome; Firefox; Safari | All steps work; no text is cut off or overlapping | P2 | No – layout judged by eye; the flow can be added as browser projects later |
| TC25 | Accessibility | Accessibility | Full flow with the keyboard only | On the login page | 1. Repeat TC13 using only Tab, Shift+Tab, Enter, Space and arrow keys | – | Focus is always visible and in a logical order; every control can be used | P2 | No – focus order needs a person; automated scans find only some problems |

## 3. Exploratory charter (15 minutes)

**EX01. Explore** the products, cart and checkout pages **as** `problem_user`, comparing with `standard_user` side by side, **to discover** where the shop shows wrong information or blocks an order.

- **Minutes 0–5, products:** pictures, names, prices, details pages, all four sort options.
- **Minutes 5–10, cart:** add and remove every product; compare the badge with the cart.
- **Minutes 10–15, checkout:** type in every field, read back what is shown, try to finish an order.
- **Record:** steps, screenshot and browser console errors for each problem, then rank them by effect on the customer.

## 4. Strategy

- **UI automation:** login, sorting, cart, checkout and access after logout. They are the main customer path, run on every build and rarely change.
- **API or unit layer, if the client has one:** tax and rounding, field limits and formats, sorting logic and access rules for every page. These need many data combinations and run faster there.
- **Manual:** usability, accessibility, layout on different screens, and exploratory testing, because they need human judgement.

**Biggest remaining risk:** the demo has no real payment, stock or order record. The tests prove the thank-you page appears, not that an order was saved or charged correctly. I would ask the client for access to order data or an API to check this before go-live.

## 5. Problems found on the site

| Case | What happens | Expected | Status |
|---|---|---|---|
| TC19 | A cart with the Bike Light and the Fleece Jacket shows `Item total: $59.980000000000004` | `Item total: $59.98` | Bug: the amount is not rounded |
| TC16 | A postal code of only spaces is accepted and the overview page opens | "Postal Code is required" | To confirm with the product owner (Q1) |
| TC18 | Checkout can be started with an empty cart | Checkout cannot be started | To confirm with the product owner (Q2) |
