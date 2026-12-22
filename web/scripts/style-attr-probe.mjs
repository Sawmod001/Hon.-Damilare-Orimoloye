import { chromium } from "@playwright/test";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await p.goto("http://localhost:3000/", { waitUntil: "load" });
await p.waitForTimeout(1500);
const found = await p.evaluate(() =>
  Array.from(document.querySelectorAll("[style]")).map((e) => ({
    tag: e.tagName, cls: (e.className || "").toString().slice(0, 50), style: e.getAttribute("style"),
  })),
);
console.log(JSON.stringify(found, null, 1));
await b.close();
