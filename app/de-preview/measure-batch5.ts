import { readFileSync } from "node:fs";
import { MUNICIPALITY_LINES } from "./municipality-index";
import {
  HOUSING_RECORDS,
  HOUSING_SITUATIONS,
  coverageStatus,
  housingCoverageProblems,
  municipalitiesWithAllVerified,
} from "./housing-coverage";

const problems = housingCoverageProblems();
console.log("housingCoverageProblems", problems.length);
if (problems.length) console.log(problems.join("\n"));

const keys = HOUSING_RECORDS.map((record) => `${record.ags}|${record.situation}`);
const unique = new Set(keys);
console.log("rowsBeforeSet", keys.length);
console.log("uniqueKeys", unique.size);
console.log("extraOccurrences", keys.length - unique.size);

const germany = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "");
console.log("completeMunicipalities", municipalitiesWithAllVerified().length);
for (const situation of HOUSING_SITUATIONS) {
  const verified = germany.filter((ags) => coverageStatus(ags, situation) === "verified").length;
  console.log(situation, verified);
}

const seats = JSON.parse(readFileSync(new URL("./tools/district-seats.json", import.meta.url), "utf8")) as {
  candidates: ReadonlyArray<{ ags: string }>;
};
const targetAgs = [...new Set(seats.candidates.map((entry) => entry.ags))];
let complete = 0;
let partial = 0;
let withoutCard = 0;
for (const ags of targetAgs) {
  const statuses = HOUSING_SITUATIONS.map((situation) => coverageStatus(ags, situation));
  const verifiedCount = statuses.filter((status) => status === "verified").length;
  if (verifiedCount === 4) complete += 1;
  else if (verifiedCount > 0) partial += 1;
  else withoutCard += 1;
}
console.log("targets", { total: targetAgs.length, complete, partial, withoutCard });

const batch = [
  "15085135",
  "03453004",
  "16064046",
  "06533009",
  "06438001",
  "07339030",
  "05566084",
  "15088220",
  "03457013",
  "16054000",
  "03460009",
  "07320000",
  "01061046",
  "03360025",
  "03256022",
  "12068320",
  "15084355",
  "10042113",
  "16077001",
  "06632002",
];
for (const ags of batch) {
  console.log(ags, HOUSING_SITUATIONS.map((situation) => coverageStatus(ags, situation)).join("/"));
}
