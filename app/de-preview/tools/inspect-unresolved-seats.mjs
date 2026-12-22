import { readFileSync } from "node:fs";

const registerText = readFileSync(new URL("../municipality-index.ts", import.meta.url), "utf8");
const register = [...registerText.matchAll(/"(\d{8})\\t([^\\]+)\\t([^\\]+)\\t([^"]+)"/g)].map((match) => ({
  ags: match[1],
  name: match[2],
  land: match[3],
  kreis: match[4],
}));

for (const needle of ["Herzberg", "Gotha", "Amberg"]) {
  console.log(`\n${needle}`);
  for (const row of register.filter((item) => item.name.includes(needle) || item.kreis.includes(needle))) {
    console.log(`${row.ags}\t${row.name}\t${row.land}\t${row.kreis}`);
  }
}

const gv = readFileSync(new URL("./GV100AD3QAktuell/GV100AD_30092026.txt", import.meta.url), "utf8");
for (const line of gv.split(/\r?\n/)) {
  if (line.startsWith("40") && (line.includes("Amberg-Sulzbach") || line.includes("Elbe-Elster") || line.includes("Gotha") || line.includes("Ludwigslust-Parchim") || line.includes("Pinneberg"))) {
    console.log("GV", line.slice(0, 130));
  }
}
