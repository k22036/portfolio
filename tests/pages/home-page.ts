import { expect, type Page } from "@playwright/test";

export const homePath = "./";

const pageHeadingLevel = 1;
const projectsTitle = "プロジェクト";
const researchTitle = "研究";
const featuredTitle = "ピックアップ";
const homeSectionTitles = [
  projectsTitle,
  researchTitle,
  featuredTitle,
] as const;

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
    const headings = this.section(featuredTitle)
      .getByRole("link")
      .getByRole("heading");
    await expect(headings).toHaveText([...titles]);
  }

  openFeaturedProject(title: string) {
    return this.openProject(featuredTitle, title);
  }

  openResearchProject(title: string) {
    return this.openProject(researchTitle, title);
  }

  private openProject(sectionTitle: string, title: string) {
    const heading = this.page.getByRole("heading", {
      name: title,
      exact: true,
    });
    return this.section(sectionTitle)
      .getByRole("link")
      .filter({ has: heading })
      .click();
  }

  private section(title: string) {
    return this.page.getByRole("region", { name: title, exact: true });
  }
}
