const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const source = (name) => fs.readFileSync(path.resolve(__dirname, "../..", name), "utf8");
const css = source("app/globals.css");
const blocks = [...css.matchAll(/:root(?:\[data-theme="dark"\]|:not\(\[data-theme="light"\]\):not\(\[data-theme="dark"\]\))?\s*\{([^}]+)\}/g)]
  .map((match) => Object.fromEntries([...match[1].matchAll(/--([\w-]+):\s*(#[\da-f]{6})\s*;/gi)].map((m) => [m[1],m[2]])))
  .filter((block) => block.background);
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map((x) => parseInt(x, 16)/255)
    .map((n) => n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4);
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
function contrast(a,b) {
  const [high,low] = [luminance(a),luminance(b)].sort((x,y)=>y-x);
  return (high+.05)/(low+.05);
}
test("light, dark and system-dark tokens have readable shared controls and text", () => {
  assert.equal(blocks.length,3);
  assert.deepEqual(blocks[1],blocks[2]);
  for (const palette of blocks) {
    for (const surface of ["background","surface","surface-subtle"]) {
      for (const text of ["foreground","muted","accent","accent-strong"]) {
        assert.ok(contrast(palette[text],palette[surface]) >= 4.5, text+" on "+surface);
      }
      assert.ok(contrast(palette["control-border"],palette[surface]) >= 3);
      assert.ok(contrast(palette["focus-ring"],palette[surface]) >= 3);
    }
    for (const background of ["accent","accent-strong"]) {
      assert.ok(contrast(palette["on-accent"],palette[background]) >= 4.5);
    }
  }
});
test("suspended realm renderers and artwork are not referenced by active pages or global styles", () => {
  const home = source("app/page.tsx");
  const project = source("app/work/[slug]/page.tsx");
  assert.doesNotMatch(home, /AnimeRealm|HomeRealm|href="\/world"/);
  assert.doesNotMatch(project, /className="habitat"/);
  assert.doesNotMatch(css, /\/art\/(?:anime|home|habitat)-|\.anime-realm|\.realm-environment/);
  assert.doesNotMatch(source("app/sitemap.ts"), /"\/world"/);
  assert.match(source("components/experimental-realms.css"), /\.anime-realm/);
});
