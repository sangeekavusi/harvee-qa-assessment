import { expect, test } from "./fixtures";
import { toCents } from "./money";

const customer = { firstName: "Asha", lastName: "Kumar", postalCode: "600001" };

test.beforeEach(async ({ loginAsStandardUser }) => {
  await loginAsStandardUser();
});

test("TC13 full checkout shows the right total and empties the cart", async ({
  productsPage,
  header,
  cartPage,
  checkoutPage,
}) => {
  const products = ["Sauce Labs Backpack", "Sauce Labs Bike Light"];
  let expectedItemTotal = 0;
  for (const product of products) {
    expectedItemTotal += toCents(await productsPage.priceOf(product));
    await productsPage.addToCart(product);
  }

  await header.openCart();
  await cartPage.checkout();
  await checkoutPage.submitDetails(customer);

  await expect(header.title).toHaveText("Checkout: Overview");
  await expect(checkoutPage.itemNames).toHaveText(products);
  const itemTotal = toCents(await checkoutPage.itemTotal.innerText());
  const tax = toCents(await checkoutPage.tax.innerText());
  const total = toCents(await checkoutPage.total.innerText());
  expect(itemTotal, "item total = sum of the product prices").toBe(expectedItemTotal);
  expect(total, "total = item total + tax").toBe(itemTotal + tax);

  await checkoutPage.finish();
  await expect(checkoutPage.completeMessage).toHaveText("Thank you for your order!");
  await expect(header.cartBadge).toBeHidden();

  await header.openCart();
  await expect(header.title).toHaveText("Your Cart");
  await expect(cartPage.items).toHaveCount(0);
});

// One parameterized test: the same steps run once for each missing field.
const missingFields = [
  { field: "first name", details: { ...customer, firstName: "" }, error: "First Name is required" },
  { field: "last name", details: { ...customer, lastName: "" }, error: "Last Name is required" },
  { field: "postal code", details: { ...customer, postalCode: "" }, error: "Postal Code is required" },
];

for (const { field, details, error } of missingFields) {
  test(`TC14 checkout is stopped when the ${field} is missing`, async ({
    productsPage,
    header,
    cartPage,
    checkoutPage,
  }) => {
    await productsPage.addToCart("Sauce Labs Backpack");
    await header.openCart();
    await cartPage.checkout();

    await checkoutPage.submitDetails(details);

    await expect(checkoutPage.error).toContainText(error);
    await expect(header.title).toHaveText("Checkout: Your Information");
  });
}

test("TC15 cancel on the overview keeps the cart and places no order", async ({
  productsPage,
  header,
  cartPage,
  checkoutPage,
}) => {
  await productsPage.addToCart("Sauce Labs Backpack");
  await header.openCart();
  await cartPage.checkout();
  await checkoutPage.submitDetails(customer);
  await expect(header.title).toHaveText("Checkout: Overview");

  await checkoutPage.cancel();

  await expect(header.title).toHaveText("Products");
  await expect(header.cartBadge).toHaveText("1");
  await header.openCart();
  await expect(cartPage.itemNames).toHaveText(["Sauce Labs Backpack"]);
});
