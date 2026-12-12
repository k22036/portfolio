const buildDate = new Date();

export const buildTime = {
  iso: buildDate.toISOString(),
  jst: new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Tokyo",
    hourCycle: "h23",
  }).format(buildDate),
};
