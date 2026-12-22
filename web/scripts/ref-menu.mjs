import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto("https://ayoolawande.com/", { waitUntil: "networkidle", timeout: 60000 });
await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.evaluate(() => {
  const els = Array.from(document.querySelectorAll("button, [role=button]"));
  const el = els.find((e) => (e.offsetWidth || e.offsetHeight) && e.getBoundingClientRect().top < 120 && !(e.textContent || "").trim());
  el && el.click();
});
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const links = Array.from(document.querySelectorAll("a")).filter((a) => a.getBoundingClientRect().top < 844 && a.getBoundingClientRect().bottom > 0 && a.getBoundingClientRect().width > 0);
  return { count: links.length, texts: links.slice(0, 20).map((a) => (a.textContent || "").trim().slice(0, 25)), html: document.documentElement.scrollTop };
});
console.log(JSON.stringify(info, null, 1));
await page.screenshot({ path: "..\\docs\\screenshots-audit\\reference\\ref-390-menu.png", animations: "disabled" });
await browser.close();
