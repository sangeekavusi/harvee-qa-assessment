import { expect, test } from "./fixtures";
import { toCents } from "./money";

test.beforeEach(async ({ loginAsStandardUser }) => {
  await loginAsStandardUser();
});

test("TC06 sorts by price high to low", async ({ productsPage }) => {
  const before = await productsPage.prices.allInnerTexts();
  const expected = [...before].sort((a, b) => toCents(b) - toCents(a));
  expect(before, "the list must not be in this order already").not.toEqual(expected);

  await productsPage.sortBy("Price (high to low)");

  // Compares every price, in order, and the number of products.
  await expect(productsPage.prices).toHaveText(expected);
});

test("TC07 sorts by price low to high", async ({ productsPage }) => {
  const before = await productsPage.prices.allInnerTexts();
  const expected = [...before].sort((a, b) => toCents(a) - toCents(b));
  expect(before, "the list must not be in this order already").not.toEqual(expected);

  await productsPage.sortBy("Price (low to high)");

  await expect(productsPage.prices).toHaveText(expected);
});
