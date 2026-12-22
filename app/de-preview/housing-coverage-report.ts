import { MUNICIPALITY_LINES, MUNICIPALITY_SOURCE } from "./municipality-index";
import {
  HOUSING_SITUATIONS,
  coverageStatus,
  housingCoverageProblems,
  housingRecord,
} from "./housing-coverage";

const problems = housingCoverageProblems();
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const names = new Map(MUNICIPALITY_LINES.map((line) => {
  const [ags, name] = line.split("\t");
  return [ags, name] as const;
}));

function printRecord(ags: string) {
  const name = names.get(ags) ?? "not in the municipality register";
  console.log(`${ags} ${name}`);
  for (const situation of HOUSING_SITUATIONS) {
    const record = housingRecord(ags, situation);
    const status = record?.status ?? "missing";
    const detail = record?.gap ?? record?.withheld ?? record?.sourceTitle ?? "";
    console.log(`  ${situation} ${status} ${record?.sourceUrl ?? ""} ${detail}`.trimEnd());
  }
}

function printSummary(label: string, agsList: readonly string[]) {
  console.log(`${label}: ${agsList.length} municipalities, territorial status ${MUNICIPALITY_SOURCE.edition}`);
  const complete = agsList.filter((ags) => HOUSING_SITUATIONS.every((situation) => coverageStatus(ags, situation) === "verified")).length;
  console.log(`Complete municipalities: ${complete}`);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = agsList.filter((ags) => coverageStatus(ags, situation) === "verified").length;
    const partial = agsList.filter((ags) => coverageStatus(ags, situation) === "partial").length;
    const recheck = agsList.filter((ags) => coverageStatus(ags, situation) === "recheck").length;
    const missing = agsList.length - verified - partial - recheck;
    console.log(`${situation} verified=${verified} partial=${partial} missing=${missing} recheck=${recheck}`);
  }
}

function printOpen(agsList: readonly string[]) {
  let open = 0;
  for (const ags of agsList) {
    for (const situation of HOUSING_SITUATIONS) {
      const record = housingRecord(ags, situation);
      const status = record?.status ?? "missing";
      if (status === "verified") continue;
      const reason = record?.gap ?? record?.withheld ?? "no local procedure";
      console.log(`${ags}\t${names.get(ags) ?? ""}\t${situation}\t${status}\t${reason}`);
      open += 1;
    }
  }
  if (open === 0) console.log("Open combinations: 0");
}

const argument = process.argv[2];
const kreis = argument === "--kreis" ? process.argv[3] ?? "" : "";
if (argument && /^\d{8}$/.test(argument)) {
  printRecord(argument);
} else if (/^\d{5}$/.test(kreis)) {
  const district = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith(kreis));
  printSummary(`Kreis ${kreis}`, district);
  printOpen(district);
} else {
  const all = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "");
  printSummary("Register", all);
}

if (argument === "--open") {
  console.log("Next open batch:");
  let shown = 0;
  for (const line of MUNICIPALITY_LINES) {
    const ags = line.split("\t")[0] ?? "";
    if (coverageStatus(ags, "arrival") !== "missing") continue;
    console.log(`${ags}\t${names.get(ags)}`);
    shown += 1;
    if (shown === 20) break;
  }
}
