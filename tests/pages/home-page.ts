import { expect, type Page } from "@playwright/test";

export const homePath = "./";

const pageHeadingLevel = 1;
const projectsTitle = "プロジェクト";
const featuredTitle = "ピックアップ";
const homeSectionTitles = [projectsTitle, featuredTitle] as const;

export class HomePage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  goto() {
    return this.page.goto(homePath);
  }

  async expectSectionsVisible() {
    const main = this.page.getByRole("main");
    await expect(
      main.getByRole("heading", {
        name: projectsTitle,
        level: pageHeadingLevel,
      }),
    ).toBeVisible();
    await expect(main.getByRole("region")).toHaveCount(
      homeSectionTitles.length,
    );
    for (const name of homeSectionTitles) {
      await expect(
        main.getByRole("region", { name, exact: true }),
      ).toBeVisible();
    }
  }

  openCategory(title: string) {
    const categoryName = this.page.getByText(title, { exact: true });
    return this.page
      .getByRole("region", { name: projectsTitle, exact: true })
      .getByRole("link")
      .filter({ has: categoryName })
      .click();
  }

  async expectFeaturedOrder(titles: readonly string[]) {
    const headings = this.featuredSection()
      .getByRole("link")
      .getByRole("heading");
    for (const [position, title] of titles.entries()) {
      await expect(headings.nth(position)).toHaveText(title);
    }
  }

  openFeaturedProject(title: string) {
    const heading = this.page.getByRole("heading", {
      name: title,
      exact: true,
    });
    return this.featuredSection()
      .getByRole("link")
      .filter({ has: heading })
      .click();
  }

  private featuredSection() {
    return this.page.getByRole("region", { name: featuredTitle, exact: true });
  }
}
