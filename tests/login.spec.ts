import { env } from "../config/env";
import { expect, test } from "./fixtures";

test("TC01 standard user logs in", async ({ page, loginPage, header, productsPage }) => {
  await loginPage.open();
  await loginPage.login(env.standardUser, env.password);

  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(header.title).toHaveText("Products");
  await expect(productsPage.items).not.toHaveCount(0);
});

test("TC02 locked-out user sees an error", async ({ loginPage, header }) => {
  await loginPage.open();
  await loginPage.login(env.lockedOutUser, env.password);

  await expect(loginPage.error).toContainText("Sorry, this user has been locked out.");
  await expect(header.title).toBeHidden();
});

test("TC03 wrong password is rejected", async ({ loginPage, header }) => {
  await loginPage.open();
  await loginPage.login(env.standardUser, "wrong-password");

  await expect(loginPage.error).toContainText("Username and password do not match");
  await expect(header.title).toBeHidden();
});

test("TC20 products page cannot be opened by URL after logging out", async ({
  loginAsStandardUser,
  header,
  loginPage,
  productsPage,
}) => {
  await loginAsStandardUser();
  await header.logout();
  await expect(loginPage.loginButton).toBeVisible();

  await productsPage.openByUrl();

  await expect(loginPage.error).toContainText("when you are logged in");
  await expect(loginPage.loginButton).toBeVisible();
  await expect(productsPage.items).toHaveCount(0);
});
