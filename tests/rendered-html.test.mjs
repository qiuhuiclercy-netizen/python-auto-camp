import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Python course overview", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /Python 自动化训练营/);
  assert.match(html, /完整课程表/);
  assert.match(html, /Day 1—5/);
  assert.match(html, /综合毕业项目/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("keeps the audited video catalog lazy and actionable", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /"必看" \| "选看" \| "参考"/);
  assert.match(page, /审核后的观看顺序/);
  assert.match(page, /看完动作/);
  assert.match(page, /player\.bilibili\.com\/player\.html/);
  assert.match(page, /loading="lazy"/);
  assert.match(page, /Requests 官方快速上手/);
  assert.match(page, /Playwright Python 安装说明/);
  assert.doesNotMatch(page, /BV1H8411x7uK/);
  assert.match(css, /\.lazy-player/);
  assert.match(css, /\.course-link-card/);
});
