const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { execFileSync } = require("node:child_process");

const out = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-public-"));
const root = path.resolve(__dirname, "../../lib");
fs.writeFileSync(path.join(out, "tsconfig.json"), JSON.stringify({
  compilerOptions: { module:"commonjs", target:"es2022", strict:true, skipLibCheck:true,
    rootDir:root, outDir:out },
  files:[path.join(root,"projects.ts")]
}));
execFileSync(process.execPath, [path.resolve(root, "../node_modules/typescript/bin/tsc"),
  "--project", path.join(out,"tsconfig.json")]);
const { publicProjectRecords, getProjectBySlug, partners } = require(path.join(out,"portfolio"));
const { projectForVisitors } = require(path.join(out,"portfolio/public"));
const { projects } = require(path.join(out,"projects"));
fs.rmSync(out, {recursive:true,force:true});

test("public and compatibility records share exactly eight unique slugs", () => {
  const expected = ["agore","ai-arena","auren","craftmish","fake-os","meayu","testing-ground","trading-tools"];
  for (const group of [publicProjectRecords, projects]) assert.deepEqual(group.map(p=>p.slug).sort(),expected);
  assert.equal(new Set(publicProjectRecords.map(p=>p.category)).size,4);
  assert.equal(publicProjectRecords.filter(p=>p.publicationLevel==="Featured").length,3);
});
test("hidden records and unknown slugs fail closed", () => {
  const record=getProjectBySlug("agore");
  for(const change of [{publicationLevel:"Archive / Private"},{availability:"Private"},
    {availability:"Internal"},{availability:"unknown"},{slug:"unknown"}]) {
    assert.equal(projectForVisitors({...record,...change}),undefined);
  }
});
test("only explicitly permitted fields and URLs survive projection",()=>{
  const project=projectForVisitors({...getProjectBySlug("agore"), evidence:["private"],
    notes:"sensitive", websiteUrl:"https://example.com", repositoryUrl:"https://example.org"});
  for(const key of ["evidence","notes","websiteUrl","repositoryUrl"])assert.ok(!(key in project));
  assert.ok(getProjectBySlug("trading-tools").websiteUrl);
});
test("restricted previews and unavailable sites never become live CTAs",()=>{
  for(const slug of ["testing-ground","fake-os"]){
    assert.equal(getProjectBySlug(slug).websiteUrl,undefined);
    assert.equal(projects.find(p=>p.slug===slug).live,undefined);
  }
  assert.equal(getProjectBySlug("testing-ground").repositoryUrl,undefined);
});
test("partner records use direct destinations",()=>{
  for(const partner of partners){
    assert.ok(!("referralUrl" in partner));
    const url=new URL(partner.websiteUrl);
    assert.equal(url.protocol,"https:");
    assert.equal(url.search+url.hash,"");
  }
});
