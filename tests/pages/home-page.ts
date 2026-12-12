import { expect, type Page } from "@playwright/test";

const pageHeadingLevel = 1;
const categoryLinkNameSuffix = "のプロジェクトを見る";

export class HomePage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  goto() {
    return this.page.goto(".");
  }

  async expectHeadingVisible(title: string) {
    await expect(
      this.page.getByRole("heading", { name: title, level: pageHeadingLevel }),
    ).toBeVisible();
  }

  async expectCategoryLinkText(title: string, expectedText: string) {
    await expect(this.categoryLink(title)).toHaveText(expectedText);
  }

  openCategory(title: string) {
    return this.categoryLink(title).click();
  }

  private categoryLink(title: string) {
    return this.page.getByRole("link", {
      name: `${title}${categoryLinkNameSuffix}`,
      exact: true,
    });
  }
}
