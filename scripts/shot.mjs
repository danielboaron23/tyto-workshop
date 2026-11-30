// Full-page screenshot at device scale factor 2.
// Usage: node scripts/shot.mjs <url> <out.png> [width=375] [height=812]
// The page is loaded at width x height, then the viewport is grown to the full page height
// so that sticky bars (tab bar, footers) are captured at the end of the page, as in Figma.
import { chromium } from "playwright";

const [url, out, width = "375", height = "812"] = process.argv.slice(2);

if (!url || !out) {
  console.error("Usage: node scripts/shot.mjs <url> <out.png> [width=375] [height=812]");
  process.exit(1);
}

const browser = await chromium.launch();
let failed = false;
try {
  const context = await browser.newContext({
    viewport: { width: Number(width), height: Number(height) },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") console.error(`[console.error] ${message.text()}`);
  });
  page.on("pageerror", (error) => console.error(`[pageerror] ${error.message}`));
  page.on("requestfailed", (request) => console.error(`[requestfailed] ${request.url()}`));
  page.on("response", (response) => {
    if (response.status() >= 400) console.error(`[http ${response.status()}] ${response.url()}`);
  });

  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  if (fullHeight > Number(height)) {
    await page.setViewportSize({ width: Number(width), height: fullHeight });
    await page.waitForTimeout(200);
  }
  await page.screenshot({ path: out, fullPage: true });
  console.log(`Saved ${out} (${width}x${height} viewport, full page, @2x)`);
} catch (error) {
  failed = true;
  console.error(error);
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
