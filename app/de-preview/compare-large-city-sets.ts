import { readFileSync } from "node:fs";
import { MUNICIPALITY_LINES } from "./municipality-index";
import { HOUSING_RECORDS, HOUSING_SITUATIONS, coverageStatus, housingCoverageProblems } from "./housing-coverage";

type PopulationRow = { ags: string; name: string; population: number };

const payload = JSON.parse(readFileSync(new URL("./tools/gv-population.json", import.meta.url), "utf8")) as {
  municipalities: PopulationRow[];
};

const populationByAgs = new Map(payload.municipalities.map((row) => [row.ags, row]));
const large = MUNICIPALITY_LINES.map((line) => {
  const [ags, name] = line.split("\t");
  return { ags: ags ?? "", name: name ?? "", population: populationByAgs.get(ags ?? "")?.population ?? 0 };
})
  .filter((row) => row.population >= 100000)
  .sort((a, b) => b.population - a.population || a.ags.localeCompare(b.ags));

const largeAgs = large.map((row) => row.ags);
const largeSet = new Set(largeAgs);

console.log(`large ${large.length}`);
console.log(`largeUnique ${largeSet.size}`);
console.log(`problems ${housingCoverageProblems().length}`);

for (const situation of HOUSING_SITUATIONS) {
  const verifiedRows = HOUSING_RECORDS.filter((record) => record.situation === situation && record.status === "verified" && largeSet.has(record.ags));
  const verifiedAgs = verifiedRows.map((record) => record.ags);
  const unique = new Set(verifiedAgs);
  const missing = largeAgs.filter((ags) => coverageStatus(ags, situation) !== "verified");
  const extra = [...unique].filter((ags) => !largeSet.has(ags));
  console.log(`${situation} records=${verifiedRows.length} unique=${unique.size} duplicates=${verifiedRows.length - unique.size} missing=${missing.length} extra=${extra.length} match=${unique.size === largeSet.size && missing.length === 0}`);
  if (missing.length) console.log(`  missing ${missing.join(",")}`);
}

const last = [
  "03404000",
  "05122000",
  "05916000",
  "05774032",
  "05162024",
  "06413000",
  "03159016",
  "03103000",
  "04012000",
  "05512000",
  "05562032",
  "05120000",
  "07111000",
  "05378004",
  "16053000",
  "07211000",
  "03102000",
  "05970040",
  "05170024",
  "07312000",
];
console.log("LAST20");
for (const ags of last) {
  const row = large.find((item) => item.ags === ags);
  const statuses = HOUSING_SITUATIONS.map((situation) => coverageStatus(ags, situation)).join("/");
  console.log(`${ags}\t${row?.name ?? "?"}\t${row?.population ?? "?"}\t${statuses}`);
}
