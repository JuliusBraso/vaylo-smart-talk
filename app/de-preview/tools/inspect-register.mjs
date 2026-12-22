import { readFileSync } from "node:fs";

const text = readFileSync(new URL("../municipality-index.ts", import.meta.url), "utf8");
const source = text.match(/export const MUNICIPALITY_SOURCE = \{[\s\S]*?\};/);
console.log(source ? source[0] : "no source");
const start = text.indexOf("MUNICIPALITY_LINES");
console.log(text.slice(start, start + 500));
const rows = [...text.matchAll(/(\d{8})\\t([^\\]+?)\\t([^\\]+?)\\t([^\\"]+)/g)];
console.log("parsed", rows.length);
console.log("sample", rows[0] && rows[0].slice(1));
console.log("has population-like field", /Einwohner|Bevoelkerung|Bevölkerung/.test(text.slice(0, 2000)));
