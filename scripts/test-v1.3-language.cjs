const assert=require("node:assert/strict"), fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mindflow-extension"),read=n=>fs.readFileSync(path.join(root,n),"utf8");
function get(s,start,end,fn,vars){const a=s.indexOf(start),b=s.indexOf(end,a);assert.ok(a>=0&&b>a);return vm.runInNewContext(s.slice(a,b)+"\n"+fn,vars)}
const e=read("engine-client.js"),b=read("background.js"),p=read("panel.js"),o=read("options.js");
const direct=get(e,"function summarySystem(engine)","  async function summarize(","summarySystem",{SUMMARIZER_PROMPT:"legacy"});
const worker=get(b,"function summarySystem(engine)","async function summarize(","summarySystem",{SUMMARIZER_PROMPT:"legacy"});
const planner=get(e,"function plannerSystem(engine)","  async function planChapters(","plannerSystem",{PLANNER_PROMPT:"legacy"});
for(const f of [direct,worker,planner]){assert.match(f({outputLanguage:"en"}),/English/);assert.match(f({outputLanguage:"it"}),/italiano/i);assert.equal(f({}),"legacy");}
assert.match(p,/outputLanguage: document\.documentElement\.lang === "en"/);
assert.match(o,/engine\.outputLanguage = document\.documentElement\.lang === "en"/);
assert.match(e,/system: summarySystem\(eng\)/);assert.match(b,/system: summarySystem\(eng\)/);assert.match(e,/system: plannerSystem\(used\)/);
const m=JSON.parse(read("manifest.json"));assert.equal(m.version,"1.3.0");assert.equal(m.version_name,undefined);
assert.match(read("panel.html"),/dataset\.js/);assert.match(read("panel.html"),/i18n\.js/);
console.log("Language routing and manifest checks passed; real model language compliance not tested.");
