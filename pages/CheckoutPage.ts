import type { Locator, Page } from "@playwright/test";

export type CustomerDetails = { firstName: string; lastName: string; postalCode: string };

// The checkout steps: your information, overview and complete.
export class CheckoutPage {
  readonly error: Locator;
  readonly itemNames: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly completeMessage: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  constructor(page: Page) {
    this.error = page.getByTestId("error");
    this.itemNames = page.getByTestId("inventory-item-name");
    this.itemTotal = page.getByTestId("subtotal-label");
    this.tax = page.getByTestId("tax-label");
    this.total = page.getByTestId("total-label");
    this.completeMessage = page.getByTestId("complete-header");
    this.firstName = page.getByTestId("firstName");
    this.lastName = page.getByTestId("lastName");
    this.postalCode = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.finishButton = page.getByTestId("finish");
    this.cancelButton = page.getByTestId("cancel");
  }

  async submitDetails(details: CustomerDetails) {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
