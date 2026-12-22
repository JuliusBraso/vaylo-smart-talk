import { readFileSync } from "node:fs";

const registerText = readFileSync(new URL("../municipality-index.ts", import.meta.url), "utf8");
const register = [...registerText.matchAll(/"(\d{8})\\t([^\\]+)\\t([^\\]+)\\t([^"]+)"/g)].map((match) => ({
  ags: match[1],
  name: match[2],
  land: match[3],
  kreis: match[4],
}));

const keys = ["01054", "05362", "05770", "06437", "09474", "13076", "15086", "16074", "05154", "06535", "07132", "07134", "09371", "09475", "09576", "15091"];
const needles = ["Husum", "Bergheim", "Minden", "Erbach", "Forchheim", "Schwerin", "Burg", "Eisenberg", "Kleve", "Lauterbach", "Altenkirchen", "Birkenfeld", "Amberg", "Hof", "Roth", "Wittenberg", "Parchim", "Ludwigslust"];

for (const key of keys) {
  const rows = register.filter((row) => row.ags.startsWith(key));
  console.log(`\nKREIS ${key} ${rows[0]?.kreis ?? "none"} count ${rows.length}`);
  for (const row of rows.filter((item) => needles.some((needle) => item.name.includes(needle) || item.kreis.includes(needle)))) {
    console.log(`  ${row.ags}\t${row.name}\t${row.land}`);
  }
}

console.log("\nNAME HITS");
for (const needle of needles) {
  const hits = register.filter((row) => row.name === needle || row.name.startsWith(`${needle},`) || row.name.startsWith(`${needle} `) || row.name.includes(needle));
  console.log(`\n${needle} ${hits.length}`);
  for (const row of hits.slice(0, 12)) console.log(`  ${row.ags}\t${row.name}\t${row.kreis}`);
}
