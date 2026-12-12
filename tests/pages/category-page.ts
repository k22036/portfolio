import { expect, type Locator, type Page } from "@playwright/test";

const pageHeadingLevel = 1;
const homeLinkName = "Home";
const projectCardSelector = "details";
const projectSummarySelector = "summary";
const privateProjectLabel = "非公開";
const privateProjectLinkCount = 0;
const unloadedImageWidth = 0;

export class CategoryPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  goto(slug: string) {
    return this.page.goto(`${slug}/`);
  }

  async expectHeadingVisible(title: string) {
    await expect(
      this.page.getByRole("heading", { name: title, level: pageHeadingLevel }),
    ).toBeVisible();
  }

  backHome() {
    return this.page
      .getByRole("link", { name: homeLinkName, exact: true })
      .click();
  }

  project(title: string) {
    const summary = this.page.locator(projectSummarySelector);
    const card = this.page.locator(projectCardSelector).filter({
      has: summary.getByText(title, { exact: true }),
    });
    return new ProjectCard(card);
  }
}

class ProjectCard {
  private readonly card: Locator;
  private readonly summary: Locator;

  constructor(card: Locator) {
    this.card = card;
    this.summary = card.locator(projectSummarySelector);
  }

  open() {
    return this.summary.click();
  }

  async toggleWithKeyboard() {
    await this.summary.focus();
    await this.summary.press("Enter");
  }

  async expectRepositoryLinkVisible(url: string) {
    const link = this.repositoryLink(url);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", url);
  }

  async expectRepositoryLinkHidden(url: string) {
    await expect(this.repositoryLink(url)).toBeHidden();
  }

  async expectScreenshotLoaded(alt: string) {
    const screenshot = this.card.getByRole("img", { name: alt });
    await screenshot.scrollIntoViewIfNeeded();
    await expect(screenshot).toBeVisible();
    await expect
      .poll(
        () =>
          screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth),
        { message: `Expected the screenshot "${alt}" to load` },
      )
      .toBeGreaterThan(unloadedImageWidth);
  }

  async expectPrivate() {
    await expect(
      this.card.getByText(privateProjectLabel, { exact: true }),
    ).toBeVisible();
    await expect(this.card.getByRole("link")).toHaveCount(
      privateProjectLinkCount,
    );
  }

  private repositoryLink(url: string) {
    return this.card.getByRole("link", { name: url, exact: true });
  }
}
