/* Read-only responsive smoke check against a local development server. */
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.RESPONSIVE_BASE_URL || "http://127.0.0.1:4173";
const sizes = [320, 375, 430, 768, 1024, 1440, 1920, 2560];
const routes = ["/", "/villas", "/availability", "/complexe", "/investment", "/track-record", "/about", "/faq", "/australia", "/brochure", "/reserver", "/terms-and-conditions", "/privacy", "/cookie-policy", "/legal-notice", "/villa-owner", "/partners"];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 900 }, reducedMotion: "reduce" });
    for (const lang of ["en", "fr"]) {
      for (const route of routes) {
        const url = new URL(route, base);
        url.searchParams.set("lang", lang);
        const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 45000 });
        if (!response || !response.ok()) {
          failures.push(lang + " " + route + ": HTTP " + response?.status());
          continue;
        }
        await page.locator("main").waitFor({ timeout: 15000 });
        await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 3000))]));
        for (const width of sizes) {
          await page.setViewportSize({ width, height: 900 });
          await page.waitForTimeout(100);
          const result = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            documentWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
          }));
          if (result.documentWidth > result.viewport + 2) {
            failures.push(lang + " " + route + " at " + width + "px: horizontal overflow " + (result.documentWidth - result.viewport) + "px");
          }
        }
      }
    }
  } finally {
    await browser.close();
  }
  assert.equal(failures.length, 0, failures.join("\n"));
  console.log("Responsive overflow checks passed for all configured routes, languages and viewport widths.");
})().catch(error => { console.error(error); process.exitCode = 1; });
