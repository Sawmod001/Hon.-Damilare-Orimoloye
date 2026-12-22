import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";
const out = path.resolve("..\\docs\\screenshots-audit\\local");
await mkdir(out, { recursive: true });
const pages = [["about","/about"],["vision","/vision"],["initiatives","/initiatives"],["news","/news"],["get-involved","/get-involved"],["youth","/get-involved/youth"],["contact","/contact"],["notfound","/no-such-page-xyz"]];
const b = await chromium.launch({ channel: "chrome", headless: true });
for (const [name, url] of pages) {
  for (const [w, h] of [[390,844],[1440,900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    try { await p.goto("http://localhost:3000" + url, { waitUntil: "networkidle", timeout: 45000 }); } catch {}
    await p.screenshot({ path: path.join(out, `local-${name}-${w}.png`) }).catch(()=>{});
    await ctx.close();
  }
}
await b.close();
console.log("done");
