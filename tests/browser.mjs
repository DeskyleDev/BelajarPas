import { preview } from "vite";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1" } });
const base = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "msedge",
  });
  for (const width of [1440, 390, 360, 430, 768]) {
    const page = await browser.newPage({
      viewport: { width, height: width > 800 ? 950 : 844 },
      reducedMotion: "reduce",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const history = () =>
      page.evaluate(() =>
        JSON.parse(sessionStorage.getItem("bp.v1.events") ?? "[]"),
      );
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("request", (r) => {
      if (!r.url().startsWith(base)) errors.push(r.url());
    });
    page.setDefaultTimeout(4000);
    const shot = async (name) => {
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if ([1440, 390].includes(width))
        await page.screenshot({
          path: "docs/screenshots/" + width + "-" + name + ".png",
          fullPage: name !== "beranda",
        });
    };
    await page.goto(
      base +
        "?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas_kuis&utm_content=hero&utm_term=belajar",
    );
    await shot("beranda");
    if (width < 640) {
      await page.locator("#masalah").evaluate((el) => el.scrollIntoView());
      await page.locator(".bottom").waitFor();
    }
    await page.locator("header button").click();
    await shot("kuis");
    const pick = (i) => page.locator(".option").nth(i).click();
    await pick(1);
    await page.locator("header button").click();
    await page.locator("header button").click();
    await page.reload();
    await page.locator(".panel .plain").click();
    assert.equal(
      await page.locator(".option").nth(1).getAttribute("aria-pressed"),
      "true",
    );
    for (const i of [0, 1, 0, 0, 0, 0, 0, 1]) await pick(i);
    await page.locator("form .btn").click();
    assert.equal(await page.locator("[aria-invalid=true]").count(), 2);
    await page.fill("#name", "Dinda");
    await page.fill("#email", "salah");
    await page.locator("form .btn").click();
    assert.deepEqual(
      (await history()).map((e) => e.event),
      ["PageView", "ViewContent"],
    );
    await page.fill("#email", "dinda@contoh.id");
    await shot("form");
    await page.locator("form .btn").click();
    await page.waitForURL("**/hasil");
    await shot("hasil");
    assert.match(await page.innerText("h1"), /Dinda.*Visual/);
    assert.ok(
      !(await page.evaluate(() =>
        JSON.stringify([localStorage, sessionStorage]).includes("dinda@"),
      )),
    );
    await page.locator(".result .btn").click();
    await page.getByText("Tersalin!").waitFor();
    await page
      .getByText("Simulasi Tracking Log", { exact: true })
      .first()
      .click();
    assert.deepEqual(await page.locator("dialog li b").allTextContents(), [
      "PageView",
      "ViewContent",
      "Lead",
      "CompleteRegistration",
    ]);
    assert.match(await page.innerText("dialog"), /instagram/);
    const log = await history();
    assert.deepEqual(
      log.map((e) => e.payload),
      [
        {},
        { content_name: "Kuis Gaya Belajar" },
        {},
        { content_name: "Visual" },
      ],
    );
    for (const e of log)
      assert.deepEqual(e.utm, {
        utm_source: "instagram",
        utm_medium: "paid_social",
        utm_campaign: "belajarpas_kuis",
        utm_content: "hero",
        utm_term: "belajar",
      });
    await page.keyboard.press("Escape");
    await page.reload();
    await page.locator(".result").waitFor();
    assert.deepEqual(await history(), log);
    await page.getByRole("button", { name: "Simulasi Tracking Log" }).click();
    await page.getByText("Reset Log").click();
    assert.deepEqual(await history(), []);
    assert.match(await page.innerText("dialog"), /belajarpas_kuis/);
    await page.keyboard.press("Escape");
    await page.getByText("Ulangi Kuis").click();
    await page.locator(".option").first().waitFor();
    assert.equal(await page.locator("[aria-pressed=true]").count(), 0);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(width, "OK");
  }
} finally {
  await browser?.close();
  server.httpServer.close();
}
