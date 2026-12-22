import { readFileSync, writeFileSync } from "node:fs";
import { MUNICIPALITY_LINES } from "./municipality-index";
import { HOUSING_SITUATIONS, coverageStatus } from "./housing-coverage";

type PopulationRow = { ags: string; name: string; population: number };

const payload = JSON.parse(readFileSync(new URL("./tools/gv-population.json", import.meta.url), "utf8")) as {
  source: string;
  territorial: string;
  populationDate: string;
  municipalities: PopulationRow[];
};

const register = MUNICIPALITY_LINES.map((line) => {
  const [ags, name, land, kreis] = line.split("\t");
  return { ags: ags ?? "", name: name ?? "", land: land ?? "", kreis: kreis ?? "" };
});
const registerByAgs = new Map(register.map((row) => [row.ags, row]));
const populationByAgs = new Map<string, PopulationRow>();
const duplicatePopulation: string[] = [];
for (const row of payload.municipalities) {
  if (populationByAgs.has(row.ags)) duplicatePopulation.push(row.ags);
  populationByAgs.set(row.ags, row);
}

const unmatchedRegister = register.filter((row) => !populationByAgs.has(row.ags)).map((row) => `${row.ags} ${row.name}`);
const unmatchedPopulation = payload.municipalities
  .filter((row) => !registerByAgs.has(row.ags))
  .map((row) => `${row.ags} ${row.name} ${row.population}`);

const large = register
  .map((row) => {
    const population = populationByAgs.get(row.ags)?.population ?? null;
    const statuses = Object.fromEntries(HOUSING_SITUATIONS.map((situation) => [situation, coverageStatus(row.ags, situation)]));
    const complete = HOUSING_SITUATIONS.every((situation) => statuses[situation] === "verified");
    return { ...row, population, statuses, complete };
  })
  .filter((row) => (row.population ?? 0) >= 100000)
  .sort((a, b) => (b.population ?? 0) - (a.population ?? 0) || a.ags.localeCompare(b.ags));

const remaining = large.filter((row) => !row.complete);
const selected = remaining.slice(0, 20);
const next = remaining.slice(20, 25);

const lines = [
  `source ${payload.source}`,
  `territorial ${payload.territorial}`,
  `populationDate ${payload.populationDate}`,
  `register ${register.length}`,
  `populationRows ${payload.municipalities.length}`,
  `duplicatePopulation ${duplicatePopulation.length} ${duplicatePopulation.join(",")}`,
  `unmatchedRegister ${unmatchedRegister.length}`,
  ...unmatchedRegister.slice(0, 20),
  `unmatchedPopulation ${unmatchedPopulation.length}`,
  ...unmatchedPopulation.slice(0, 40),
  `large ${large.length}`,
  `completeLarge ${large.filter((row) => row.complete).length}`,
  `remainingLarge ${remaining.length}`,
  "RANK\tCITY\tLAND\tAGS\tPOP\tA\tB\tC\tD\tCOMPLETE",
];
large.forEach((row, index) => {
  lines.push([
    String(index + 1),
    row.name,
    row.land,
    row.ags,
    String(row.population),
    row.statuses.arrival,
    row.statuses.same,
    row.statuses.other,
    row.statuses.leave,
    row.complete ? "yes" : "no",
  ].join("\t"));
});
lines.push("SELECTED");
selected.forEach((row, index) => {
  lines.push(`${index + 1}\t${row.name}\t${row.land}\t${row.ags}\t${row.population}\t${row.statuses.arrival}/${row.statuses.same}/${row.statuses.other}/${row.statuses.leave}`);
});
lines.push("NEXT");
next.forEach((row) => {
  lines.push(`${row.name}\t${row.land}\t${row.ags}\t${row.population}`);
});

const output = lines.join("\n");
console.log(output);
writeFileSync(new URL("./tools/large-cities-rank.txt", import.meta.url), output);
