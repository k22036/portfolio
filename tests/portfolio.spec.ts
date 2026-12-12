import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { CategoryPage } from "./pages/category-page";
import { HomePage } from "./pages/home-page";
import { SiteHeader } from "./pages/site-header";

const homePath = "/portfolio/";
const homeTitle = "My Portfolio";
const categoryLinkText = "プロジェクトを見る";
const lastUpdatedLabel = "最終更新";
const httpOkStatus = 200;
const expectedAccessibilityViolations = [] as const;

const personalDevSlug = "personal-dev";
const categoryRoutes = [
  [personalDevSlug, "個人開発"],
  ["team-dev", "チーム開発"],
  ["small-program", "細かいプログラム"],
  ["test-program", "テスト系のプログラム"],
] as const;
const subpagePaths = [
  ...categoryRoutes.map(([slug]) => `${homePath}${slug}/`),
  `${homePath}404.html`,
];

const chatProject = {
  title: "チャットアプリケーション",
  repositoryUrl: "https://github.com/k22036/final-chat-app",
  screenshotAlt: "チャットアプリのトップ画面",
} as const;
const privateProjectTitle = "PDFの結合，抽出ができるアプリケーション";

test(`opens and reloads ${homePath}`, async ({ page }) => {
  const home = new HomePage(page);

  const initialResponse = await home.goto();
  expect(initialResponse?.status()).toBe(httpOkStatus);
  await home.expectHeadingVisible(homeTitle);

  const reloadResponse = await page.reload();
  expect(reloadResponse?.status()).toBe(httpOkStatus);
  await home.expectHeadingVisible(homeTitle);
});

test.describe("category pages", () => {
  categoryRoutes.forEach(([slug, title]) => {
    test(`opens and reloads ${homePath}${slug}/`, async ({ page }) => {
      const category = new CategoryPage(page);

      const initialResponse = await category.goto(slug);
      expect(initialResponse?.status()).toBe(httpOkStatus);
      await category.expectHeadingVisible(title);

      const reloadResponse = await page.reload();
      expect(reloadResponse?.status()).toBe(httpOkStatus);
      await category.expectHeadingVisible(title);
    });
  });
});

test("shows the same last-updated time in every page header", async ({
  page,
}) => {
  const header = new SiteHeader(page);
  await page.goto(homePath);
  const homeTimestamp = await header.expectLastUpdated(lastUpdatedLabel);

  for (const path of subpagePaths) {
    await page.goto(path);
    const timestamp = await header.expectLastUpdated(lastUpdatedLabel);
    expect(timestamp).toBe(homeTimestamp);
  }
});

test("links to all categories and back home", async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  await home.goto();
  for (const [slug, title] of categoryRoutes) {
    await home.expectCategoryLinkText(title, categoryLinkText);
    await home.openCategory(title);
    await expect(page).toHaveURL(`${homePath}${slug}/`);
    await category.backHome();
    await expect(page).toHaveURL(homePath);
  }
});

test("opens a public project with the keyboard and loads its screenshot", async ({
  page,
}) => {
  const category = new CategoryPage(page);
  await category.goto(personalDevSlug);
  const project = category.project(chatProject.title);
  await project.expectRepositoryLinkHidden(chatProject.repositoryUrl);
  await project.toggleWithKeyboard();
  await project.expectRepositoryLinkVisible(chatProject.repositoryUrl);
  await project.expectScreenshotLoaded(chatProject.screenshotAlt);
  await project.toggleWithKeyboard();
  await project.expectRepositoryLinkHidden(chatProject.repositoryUrl);
});

test("shows the private label without a repository link", async ({ page }) => {
  const category = new CategoryPage(page);
  await category.goto(personalDevSlug);
  const project = category.project(privateProjectTitle);
  await project.open();
  await project.expectPrivate();
});

test("passes accessibility checks on the home page and with a project expanded", async ({
  page,
}) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);

  await home.goto();
  const homeAudit = await new AxeBuilder({ page }).analyze();
  expect(homeAudit.violations).toEqual(expectedAccessibilityViolations);

  await category.goto(personalDevSlug);
  await category.project(chatProject.title).open();
  const categoryAudit = await new AxeBuilder({ page }).analyze();
  expect(categoryAudit.violations).toEqual(expectedAccessibilityViolations);
});
