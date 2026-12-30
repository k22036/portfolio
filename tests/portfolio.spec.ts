import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { CategoryPage } from "./pages/category-page";
import { HomePage, homePath } from "./pages/home-page";
import { SiteHeader } from "./pages/site-header";

const httpOkStatus = 200;
const expectedAccessibilityViolations = [] as const;

const personalDevelopment = { path: "personal-dev/", title: "個人開発" };
const teamDevelopment = { path: "team-dev/", title: "チーム開発" };
const categoryRoutes = [
  personalDevelopment,
  teamDevelopment,
  { path: "small-program/", title: "細かいプログラム" },
  { path: "test-program/", title: "テスト系のプログラム" },
];
const notFoundPath = "404.html";
const subpagePaths = [...categoryRoutes.map(({ path }) => path), notFoundPath];

const chatProject = {
  title: "チャットアプリケーション",
  repositoryUrl: "https://github.com/k22036/final-chat-app",
  screenshotAlt: "最近のトークと登録ユーザーの一覧が並ぶログイン後のホーム画面",
} as const;
const nifupotiProject = {
  title: "ニフぽち｜光回線プラン提案アプリ",
  screenshotAlt:
    "一戸建てかマンションかを選ぶ質問画面。回線の提供情報と残りの質問数を表示",
} as const;
const infoFlowTitle = "InfoFlow Mobile｜分散型 IoT 基盤の iOS 対応（卒業研究）";
const expectedFeaturedOrder = [
  "課題の締切を管理する Web アプリ",
  nifupotiProject.title,
  "教室の使用状況を確認できるアプリケーション",
] as const;
const privateProjectTitle = "PDFの結合，抽出ができるアプリケーション";

test("opens and reloads the home page", async ({ page }) => {
  const home = new HomePage(page);

  const initialResponse = await home.goto();
  expect(initialResponse?.status()).toBe(httpOkStatus);
  await home.expectSectionsVisible();

  const reloadResponse = await page.reload();
  expect(reloadResponse?.status()).toBe(httpOkStatus);
  await home.expectSectionsVisible();
});

test.describe("category pages", () => {
  categoryRoutes.forEach(({ path, title }) => {
    test(`opens and reloads ${path}`, async ({ page }) => {
      const category = new CategoryPage(page);

      const initialResponse = await category.goto(path);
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
  const homeTimestamp = await header.expectLastUpdated();

  for (const path of subpagePaths) {
    await page.goto(path);
    const timestamp = await header.expectLastUpdated();
    expect(timestamp).toBe(homeTimestamp);
  }
});

test("links to all categories and back home", async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  await home.goto();
  for (const { path, title } of categoryRoutes) {
    await home.openCategory(title);
    await expect(page).toHaveURL(path);
    await category.backHome();
    await expect(page).toHaveURL(homePath);
  }
});

test("opens the linked project from the home page", async ({ page }) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  await home.goto();
  await home.expectFeaturedOrder(expectedFeaturedOrder);
  await home.openFeaturedProject(nifupotiProject.title);
  await category.expectHeadingVisible(teamDevelopment.title);
  await category
    .project(nifupotiProject.title)
    .expectScreenshotLoaded(nifupotiProject.screenshotAlt);
});

test("opens InfoFlow Mobile from the home page research section", async ({
  page,
}) => {
  const home = new HomePage(page);
  const category = new CategoryPage(page);
  await home.goto();
  await home.openResearchProject(infoFlowTitle);
  await category.expectHeadingVisible(teamDevelopment.title);
  await expect(page.getByRole("heading", { name: "研究背景" })).toBeVisible();
});

test("opens a public project with the keyboard and loads its screenshot", async ({
  page,
}) => {
  const category = new CategoryPage(page);
  await category.goto(personalDevelopment.path);
  const project = category.project(chatProject.title);
  await project.expectRepositoryLinkHidden();
  await project.toggleWithKeyboard();
  await project.expectRepositoryLinkVisible(chatProject.repositoryUrl);
  await project.expectScreenshotLoaded(chatProject.screenshotAlt);
  await project.toggleWithKeyboard();
  await project.expectRepositoryLinkHidden();
});

test("shows the private label without a repository link", async ({ page }) => {
  const category = new CategoryPage(page);
  await category.goto(personalDevelopment.path);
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

  await category.goto(personalDevelopment.path);
  await category.project(chatProject.title).open();
  const categoryAudit = await new AxeBuilder({ page }).analyze();
  expect(categoryAudit.violations).toEqual(expectedAccessibilityViolations);
});
