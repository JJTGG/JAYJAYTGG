const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "../..");
const { primaryNavigation, secondaryNavigation, siteNavigation, navigationState,
  findNavigation, normalizeNavigationQuery } = require("../../lib/portfolio/navigation.ts");

test("primary and secondary navigation match the approved information architecture", () => {
  assert.deepEqual(primaryNavigation.map(x => x.href), ["/","/work","/open-source","/collaborations","/about","/contact"]);
  assert.deepEqual(secondaryNavigation.map(x => x.href), ["/activity","/partners","/tgg-hub"]);
  assert.equal(new Set(siteNavigation.map(x => x.href)).size, 9);
  for (const route of siteNavigation) {
    assert.ok(fs.existsSync(path.join(root, "app", route.href, "page.tsx")), route.href);
  }
});
test("current page and parent section are distinguished without prefix collisions", () => {
  assert.equal(navigationState("/", "/"), "page");
  assert.equal(navigationState("/work", "/work"), "page");
  assert.equal(navigationState("/work/agore", "/work"), "location");
  assert.equal(navigationState("/workshop", "/work"), undefined);
  assert.equal(navigationState("/work", "/"), undefined);
});
test("navigation search is bounded, local and only returns approved routes", () => {
  assert.deepEqual(findNavigation("").map(x=>x.href),siteNavigation.map(x=>x.href));
  assert.deepEqual(findNavigation("  OPEN SOURCE ").map(x=>x.href),["/open-source"]);
  assert.deepEqual(findNavigation("contribution milestones").map(x=>x.href),["/activity"]);
  assert.deepEqual(findNavigation("world"),[]);
  assert.deepEqual(findNavigation("https://example.com"),[]);
  assert.deepEqual(findNavigation("<script>"),[]);
  assert.equal(normalizeNavigationQuery("x".repeat(200)).length,120);
  assert.equal(normalizeNavigationQuery(["work","about"]),"");
});
test("shell shares approved routes, retains native mobile disclosure and gates assistant", () => {
  const read = name => fs.readFileSync(path.join(root,name),"utf8");
  const header = read("components/Header.tsx"), footer = read("components/Footer.tsx"), layout = read("app/layout.tsx");
  for (const source of [header,footer]) {
    assert.match(source,/primaryNavigation/);
    assert.match(source,/secondaryNavigation/);
  }
  assert.match(header,/<details ref=\{menu\}/);
  assert.match(header,/event.key === "Escape"/);
  assert.match(header,/assistantEnabled &&/);
  assert.match(layout,/VERCEL_ENV === "preview" && process.env.AI_VISITOR_ASSISTANT_ENABLED === "true"/);
  assert.match(read("app/search/page.tsx"),/action="\/search" method="get"/);
});
