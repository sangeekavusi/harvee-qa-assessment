import { expect, test } from "./fixtures";

test.beforeEach(async ({ loginAsStandardUser }) => {
  await loginAsStandardUser();
});

test("TC09 adding two items and removing one updates the badge and the cart", async ({
  productsPage,
  header,
  cartPage,
}) => {
  await productsPage.addToCart("Sauce Labs Backpack");
  await expect(header.cartBadge).toHaveText("1");
  await productsPage.addToCart("Sauce Labs Bike Light");
  await expect(header.cartBadge).toHaveText("2");

  await productsPage.removeFromCart("Sauce Labs Backpack");
  await expect(header.cartBadge).toHaveText("1");

  await header.openCart();
  await expect(header.title).toHaveText("Your Cart");
  await expect(cartPage.itemNames).toHaveText(["Sauce Labs Bike Light"]);
});
