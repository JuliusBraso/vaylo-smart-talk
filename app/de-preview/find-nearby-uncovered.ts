import { readFileSync } from "node:fs";
import { MUNICIPALITY_LINES } from "./municipality-index";
import { coverageStatus } from "./housing-coverage";

const seats = JSON.parse(readFileSync(new URL("./tools/district-seats.json", import.meta.url), "utf8")) as {
  candidates: { ags: string }[];
};
const seatAgs = new Set(seats.candidates.map((row) => row.ags));
const rows = MUNICIPALITY_LINES.map((line) => {
  const [ags, name, land, kreis] = line.split("\t");
  return { ags: ags ?? "", name: name ?? "", land: land ?? "", kreis: kreis ?? "" };
});

for (const kreis of ["Gütersloh", "Hildesheim", "Düren", "Gießen"]) {
  const nearby = rows.filter((row) => row.kreis === kreis && !seatAgs.has(row.ags));
  console.log(`\n${kreis} nearby ${nearby.length}`);
  for (const row of nearby.slice(0, 10)) {
    const statuses = (["arrival", "same", "other", "leave"] as const).map((situation) => coverageStatus(row.ags, situation)).join("/");
    console.log(`${row.ags}\t${row.name}\t${statuses}`);
  }
}
