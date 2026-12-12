import { expect, type Locator, type Page } from "@playwright/test";

const timestampSelector = "time";
const lastUpdatedSelector = `p:has(${timestampSelector})`;
const utcTimestampPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const lastUpdatedLabel = "最終更新";
const jstAbbreviation = "JST";
const jstFormatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "Asia/Tokyo",
  hourCycle: "h23",
});

export class SiteHeader {
  private readonly header: Locator;

  constructor(page: Page) {
    this.header = page.getByRole("banner");
  }

  async expectLastUpdated() {
    const lastUpdated = this.header.locator(lastUpdatedSelector);
    const timestamp = lastUpdated.locator(timestampSelector);
    await expect(timestamp).toBeVisible();

    const isoTimestamp = await timestamp.evaluate(
      (element: HTMLTimeElement) => element.dateTime,
    );
    expect(isoTimestamp).toMatch(utcTimestampPattern);
    const displayedTime = jstFormatter.format(new Date(isoTimestamp));
    await expect(lastUpdated).toHaveText(
      `${lastUpdatedLabel} ${displayedTime} ${jstAbbreviation}`,
    );

    return isoTimestamp;
  }
}
