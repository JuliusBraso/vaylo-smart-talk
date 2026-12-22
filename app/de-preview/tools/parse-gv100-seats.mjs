import { readFileSync, writeFileSync } from "node:fs";

const text = readFileSync(new URL("./GV100AD3QAktuell/GV100AD_30092026.txt", import.meta.url), "utf8");
const lines = text.split(/\r?\n/).filter(Boolean);

function slice(line, start, length) {
  return line.slice(start, start + length);
}

const kreise = [];
const gemeinden = [];
for (const line of lines) {
  const satzart = slice(line, 0, 2);
  if (satzart === "40") {
    kreise.push({
      key: slice(line, 10, 5).trim(),
      name: slice(line, 22, 50).trim(),
      sitz: slice(line, 72, 50).trim(),
      tk: slice(line, 122, 2).trim(),
      raw: line.slice(0, 130),
    });
  }
  if (satzart === "60") {
    const ars = slice(line, 10, 8).trim();
    gemeinden.push({
      ags: ars,
      name: slice(line, 22, 50).trim(),
      tk: slice(line, 122, 2).trim(),
    });
  }
}

console.log("kreise", kreise.length, "gemeinden", gemeinden.length);
console.log("sample40", kreise[4]);
console.log("sample60", gemeinden[0]);
const tk40 = {};
for (const row of kreise) tk40[row.tk] = (tk40[row.tk] ?? 0) + 1;
console.log("tk40", tk40);
const emptySitz = kreise.filter((row) => !row.sitz);
console.log("emptySitz", emptySitz.length);
writeFileSync(new URL("./gv100-kreise-preview.json", import.meta.url), JSON.stringify({ kreise, gemeindenCount: gemeinden.length }, null, 2));
