import { expect, type Locator, type Page } from "@playwright/test";

const pageHeadingLevel = 1;
const projectHeadingLevel = 3;
const homeLinkName = "k22036 ホーム";
const projectCardSelector = "details";
const projectSummarySelector = "summary";
const projectToggleKey = "Enter";
const privateProjectLabel = "非公開";
const privateProjectLinkCount = 0;
const unloadedImageWidth = 0;
const repositoryLinkName = "ソースコードを見る";

export class CategoryPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  goto(path: string) {
    return this.page.goto(path);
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
      has: summary.getByRole("heading", {
        name: title,
        exact: true,
        level: projectHeadingLevel,
      }),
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

  toggleWithKeyboard() {
    return this.summary.press(projectToggleKey);
  }

  async expectRepositoryLinkVisible(url: string) {
    const link = this.repositoryLink();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", url);
  }

  async expectRepositoryLinkHidden() {
    await expect(this.repositoryLink()).toBeHidden();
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

  private repositoryLink() {
    return this.card.getByRole("link", {
      name: repositoryLinkName,
      exact: true,
    });
  }
}
