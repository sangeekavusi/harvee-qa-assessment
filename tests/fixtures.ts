import { test as base } from "@playwright/test";
import { env } from "../config/env";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { Header } from "../pages/Header";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";

type Fixtures = {
  loginPage: LoginPage;
  header: Header;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  productsPage: ProductsPage;
  loginAsStandardUser: () => Promise<void>;
};

// Every test gets a new browser context and its own page objects, so tests share nothing.
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  header: async ({ page }, use) => use(new Header(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  loginAsStandardUser: async ({ loginPage, header }, use) =>
    use(async () => {
      await loginPage.open();
      await loginPage.login(env.standardUser, env.password);
      await expect(header.title).toHaveText("Products");
    }),
});

export const expect = base.expect;
