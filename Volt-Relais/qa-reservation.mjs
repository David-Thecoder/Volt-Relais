import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const { chromium } = await import(
  process.env.PW_PATH ? pathToFileURL(process.env.PW_PATH).href : "playwright"
);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const site = process.env.TEST_URL || "http://127.0.0.1:4321";
const errors = [];
const paths = [
  "/",
  "/groupes/",
  "/services/",
  ...Array.from({ length: 5 }, (_, i) => "/groupes/" + (i + 1) + "/"),
];
async function inspect(width, height, reducedMotion = "no-preference") {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion,
    serviceWorkers: "block",
  });
  if (!process.env.TEST_URL)
    await page.route(site + "/**", (route) => {
      const pathname = new URL(route.request().url()).pathname;
      return route.fulfill({
        path: "dist" + pathname + (pathname.endsWith("/") ? "index.html" : ""),
      });
    });
  page.setDefaultTimeout(18000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log(msg.text().slice(0, 240));
  });
  await page.route("https://wa.me/**", (route) => route.abort());
  const snap = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({ path: "test-" + name + ".jpg", quality: 87 });
  };
  for (const path of paths) {
    const response = await page.goto(site + path);
    assert.equal(response.status(), 200);
    if(path==='/') await page.waitForSelector('.quoteGrid[data-ready="true"]');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    if (overflow > 1) errors.push([path, width, overflow]);
    assert.match(
      await page.locator(".direct").getAttribute("href"),
      /^https:\/\/wa.me\/237656495288\?text=/,
    );
    if (path === "/") {
      await page.waitForTimeout(1200);
      await snap(width);
      if (width < 920) {
        await page.click(".toggle");
        assert(await page.locator("nav").isVisible());
        await page.keyboard.press("Escape");
      }
      await page.click('.slides button:last-child');
      assert.equal(await page.locator('#subject').textContent(), 'service.');
      await page.click('.slides button:first-child');
      await page.locator('.quoteGrid[data-ready=true]').waitFor();
      await page.selectOption('#estimate-model', '2');
      await page.fill('#estimate-days', '3');
      assert.equal(await page.innerText('#estimate-total'), '150 000 FCFA');
      await page.click('.receipt button[data-book]');
      assert.equal(await page.inputValue('[name=days]'), '3');
      assert.equal(await page.inputValue('[name=model]'), '2');
      await page.keyboard.press('Escape');
      await page.click('.rentSwitch button:last-child');
      assert.equal(await page.innerText('#estimate-total'), '465 000 FCFA');
      await page.click('.hero [data-book]');
      await page.waitForTimeout(300);
      await snap("form" + width);
      await page.fill("[name=start]", "2020-01-01");
      await page.fill("[name=place]", "Douala & Akwa");
      assert.equal(
        await page.locator("form").evaluate((f) => f.checkValidity()),
        false,
      );
      await page.fill("[name=start]", "2030-10-08");
      await page.fill("[name=days]", "3");
      await page.selectOption("[name=model]", "2");
      await page.fill("[name=notes]", "Éclairage + son");
      await page.click("[type=submit]");
      const url = new URL(await page.locator("#send").getAttribute("href"));
      assert.equal(url.origin + url.pathname, "https://wa.me/237656495288");
      const msg = url.searchParams.get("text");
      for (const token of [
        "3,5 kVA",
        "08/10/2030",
        "3 jours",
        "150 000 FCFA",
        "Douala & Akwa",
        "Éclairage + son",
      ])
        assert(msg.includes(token), msg);
      await page.click("#edit");
      await page.click("[value=Achat]");
      await page.click("[type=submit]");
      assert(
        !new URL(await page.locator("#send").getAttribute("href")).searchParams
          .get("text")
          .includes("2030"),
      );
      await page.keyboard.press("Escape");
      await page.evaluate(() =>
        document
          .querySelector("#experience")
          .scrollIntoView({ behavior: "instant" }),
      );
      if(reducedMotion!=="reduce" && await page.evaluate(()=>!!document.createElement("canvas").getContext("webgl2"))){
        await page.locator('.live .viewer canvas').waitFor();
      }
      await page.waitForTimeout(500);
      const live = await page.locator(".live canvas").count();
      assert.equal(
        (await page.locator(".stage h2").textContent()).replace(/\s+/g," ").trim(),
        "Le groupe sous tous les angles.",
      );
      console.log("scene", width, live);
      if (reducedMotion === "reduce") assert(!live);
      await snap("scene" + width);
      if (live) {
        await page.locator(".orbit button").last().click();
        await page.evaluate(() => scrollBy({ top: 230, behavior: "instant" }));
        await page.waitForTimeout(800);
        await snap("turn" + width);
      }
      await page.locator("summary").first().click();
      assert(await page.locator("details[open]").count());
    }
    if (path === "/groupes/") {
      await snap("catalog" + width);
      await page.click("[data-category=Diesel]");
      assert.equal(await page.locator(".product:visible").count(), 2);
      await page.click("[data-category=Tous]");
      assert.equal(await page.locator(".product:visible").count(), 5);
    }
    if (path === "/services/") {
      await page.click("[data-mode=conseil]");
      assert(await page.locator("[value=Conseil]").isChecked());
      assert(!(await page.locator("fieldset").isVisible()));
      await page.click("[value=Froid]");
      await page.fill("[name=place]", "Akwa");
      await page.click("[type=submit]");
      assert((await page.locator(".preview").innerText()).includes("Froid"));
    }
    if (path.startsWith("/groupes/") && path.length > 9) {
      await page.click("[data-mode=achat]");
      assert.equal(await page.inputValue("[name=model]"), path.split("/")[2]);
      assert(await page.locator("[value=Achat]").isChecked());
    }
  }
  await page.close();
  console.log("8 routes passed at", width);
}
try {
  await Promise.all([
    inspect(1440, 900),
    inspect(390, 844),
    inspect(320, 660, "reduce"),
    inspect(820, 1024, "reduce"),
  ]);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
