const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { execFileSync } = require("node:child_process");

const output = fs.mkdtempSync(path.join(os.tmpdir(), "anime-world-"));
const root = path.resolve(__dirname, "../../lib/realm");
fs.writeFileSync(path.join(output, "tsconfig.json"), JSON.stringify({
  compilerOptions: {module:"commonjs",target:"es2022",strict:true,skipLibCheck:true,rootDir:root,outDir:output},
  files:[path.join(root,"anime-world.ts")]
}));
execFileSync(process.execPath,[path.resolve(root,"../../node_modules/typescript/bin/tsc"),"--project",path.join(output,"tsconfig.json")]);
const { paintAnimeWorld } = require(path.join(output,"anime-world.js"));
fs.rmSync(output,{recursive:true,force:true});

function render(frame = {}) {
  const calls=[];
  const gradient={addColorStop(...args){calls.push(["colorStop",...args]);}};
  const context=new Proxy({},{
    get(_target,key){
      if(key==="createLinearGradient"||key==="createRadialGradient")return (...args)=>{calls.push([key,...args]);return gradient;};
      return (...args)=>calls.push([key,...args]);
    },
    set(_target,key,value){calls.push([key,value===gradient?"gradient":value]);return true;}
  });
  paintAnimeWorld(context,{time:0,dark:true,width:1440,height:827,pointerX:0,pointerY:0,progress:0,arrival:1,...frame});
  return calls;
}
test("a fixed world frame is deterministic",()=>assert.deepEqual(render(),render()));
test("time changes independent environment drawing, without pointer or scroll",()=>assert.notDeepEqual(render(),render({time:2})));
test("portrait, theme, and arrival recompose the world",()=>{
  assert.notDeepEqual(render(),render({width:390,height:729}));
  assert.notDeepEqual(render(),render({dark:false}));
  assert.notDeepEqual(render(),render({arrival:0}));
});
test("zero-size surfaces perform no drawing",()=>assert.deepEqual(render({width:0}),[]));
