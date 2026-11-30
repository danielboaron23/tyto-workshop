// Walks the whole demo flow in a phone-sized browser and fails on the first broken step.
// Usage: node scripts/flow-check.mjs [outDir] [baseUrl=http://localhost:3005]
// With outDir, a screenshot of every step is saved there. The dev server must be running.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const [outDir, base = "http://localhost:3005"] = process.argv.slice(2);
if (outDir) mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 375, height: 812 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
const problems = [];
page.on("console", (message) => {
  if (message.type() === "error") problems.push(`console.error: ${message.text()}`);
});
page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
page.on("response", (response) => {
  if (response.status() >= 400) problems.push(`http ${response.status()}: ${response.url()}`);
});

let step = 0;
async function shot(name) {
  step += 1;
  if (!outDir) return;
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${outDir}/${String(step).padStart(2, "0")}-${name}.png` });
}
// Earlier pages stay mounted but hidden (cacheComponents), so every query targets visible elements.
const visible = (locator) => locator.filter({ visible: true }).first();
async function at(path) {
  await page.waitForURL((url) => url.pathname === path, { timeout: 10_000 });
  await page.waitForTimeout(250);
}

try {
  await page.goto(`${base}/?reset=1`, { waitUntil: "load" });
  await visible(page.getByText("How are you feeling today?")).waitFor();
  await shot("home");

  await visible(page.getByRole("link", { name: /Asthma management/ })).click();
  await at("/asthma");
  await shot("welcome");

  await visible(page.getByRole("link", { name: "Get Started" })).click();
  await at("/asthma/hub");
  await shot("hub-start");

  await visible(page.getByRole("link", { name: "Select member" })).click();
  await at("/asthma/select-member");
  await shot("select-member");

  await visible(page.getByRole("button", { name: /John Smith/ })).click();
  await at("/asthma/hub");
  await visible(page.getByText("John selected")).waitFor();
  await shot("hub-step-1-done");

  await visible(page.getByRole("link", { name: "Start personalization" })).click();
  await at("/asthma/score");
  await shot("score-intro");

  await visible(page.getByRole("link", { name: /Start assessment/ })).click();
  await at("/asthma/score/questions");
  for (let question = 1; question <= 11; question += 1) {
    await visible(page.getByRole("radio")).click();
    if (question === 1) await shot("question-1");
    await visible(page.getByRole("button", { name: /Next/ })).click();
    await page.waitForTimeout(120);
  }
  await at("/asthma/score/result");
  await shot("score-result");

  await visible(page.getByRole("button", { name: /Continue/ })).click();
  await at("/asthma/hub");
  await shot("hub-steps-1-2-done");

  await visible(page.getByRole("button", { name: "Show me how" })).click();
  await visible(page.getByRole("dialog")).waitFor();
  await shot("exam-sheet");
  await visible(page.getByRole("button", { name: "Mark as done" })).click();
  await at("/asthma/done");
  await shot("done");

  await visible(page.getByRole("link", { name: "Explore care center" })).click();
  await at("/care-center");
  await shot("care-center");

  for (const score of [23, 17, 12]) {
    await page.goto(`${base}/asthma/score/result?score=${score}`, { waitUntil: "load" });
    await visible(page.getByText(String(score), { exact: true })).waitFor();
    await shot(`result-${score}`);
  }
} catch (error) {
  problems.push(`step ${step + 1} failed: ${error.message.split("\n")[0]}`);
  if (outDir) await page.screenshot({ path: `${outDir}/failed.png` }).catch(() => {});
}

await browser.close();
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Flow OK: ${step} steps${outDir ? `, screenshots in ${outDir}` : ""}`);
