import type { Locator, Page } from "@playwright/test";

export type SortOption =
  | "Name (A to Z)"
  | "Name (Z to A)"
  | "Price (low to high)"
  | "Price (high to low)";

export class ProductsPage {
  static readonly path = "/inventory.html";
  readonly items: Locator;
  readonly prices: Locator;
  private readonly sortSelect: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId("inventory-item");
    this.prices = page.getByTestId("inventory-item-price");
    this.sortSelect = page.getByTestId("product-sort-container");
  }

  // Opens the page by typing its URL, without using the menus.
  async openByUrl() {
    await this.page.goto(ProductsPage.path);
  }

  async sortBy(option: SortOption) {
    await this.sortSelect.selectOption({ label: option });
  }

  async addToCart(productName: string) {
    await this.item(productName).getByRole("button", { name: "Add to cart" }).click();
  }

  async removeFromCart(productName: string) {
    await this.item(productName).getByRole("button", { name: "Remove" }).click();
  }

  async priceOf(productName: string): Promise<string> {
    return this.item(productName).getByTestId("inventory-item-price").innerText();
  }

  private item(productName: string): Locator {
    return this.items.filter({ hasText: productName });
  }
}
