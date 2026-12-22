import { readFileSync, writeFileSync, existsSync } from "node:fs";

const DISTRICTS = [
  ["08425", "alb-donau", "landkreisAlbDonauRecords"],
  ["08426", "biberach", "landkreisBiberachRecords"],
  ["08415", "reutlingen", "landkreisReutlingenRecords"],
  ["08416", "tuebingen", "landkreisTuebingenRecords"],
  ["08417", "zollernalb", "landkreisZollernalbRecords"],
  ["08435", "bodensee", "landkreisBodenseeRecords"],
  ["08436", "ravensburg", "landkreisRavensburgRecords"],
  ["08437", "sigmaringen", "landkreisSigmaringenRecords"],
];

function fileFor(fn, lines) {
  return `import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-19";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung ist für die erste Anmeldung nach dem Zuzug aus dem Ausland nicht belegt. Es bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  arrivalUrl: string;
  sameUrl: string;
  leaveUrl: string;
  arrivalTitle: string;
  sameTitle: string;
  leaveTitle: string;
  appointment?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
${lines}
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function extras(item: DistrictMunicipality): HousingAction[] {
  return item.appointment ? [{ key: "appointment", kind: "appointment", href: item.appointment }] : [];
}

export function ${fn}(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, office: item.office, checked: CHECKED };
    return [
      { ...shared, situation: "arrival" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl)], withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, localName: item.sameTitle, sourceUrl: item.sameUrl, sourceTitle: item.sameTitle, actions: [page(item.sameUrl), ...extras(item)] },
      { ...shared, situation: "other" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl), ...extras(item)] },
      { ...shared, situation: "leave" as const, localName: item.leaveTitle, sourceUrl: item.leaveUrl, sourceTitle: item.leaveTitle, actions: [page(item.leaveUrl), ...extras(item)] },
    ];
  });
}
`;
}

for (const [prefix, file, fn] of DISTRICTS) {
  const jsonPath = new URL(`./bw-${prefix}.json`, import.meta.url);
  if (!existsSync(jsonPath)) continue;
  const raw = JSON.parse(readFileSync(jsonPath, "utf8"));
  const rows = raw
    .filter((row) => row.ags !== "08425137" && row.status === "verified" && row.arrivalUrl && row.sameUrl && row.leaveUrl && row.office)
    .sort((a, b) => a.ags.localeCompare(b.ags));
  const lines = rows
    .map((row) => {
      const appointment = row.appointment ? `, appointment: ${JSON.stringify(row.appointment)}` : "";
      return `  { ags: "${row.ags}", office: ${JSON.stringify(row.office)}, arrivalUrl: ${JSON.stringify(row.arrivalUrl)}, sameUrl: ${JSON.stringify(row.sameUrl)}, leaveUrl: ${JSON.stringify(row.leaveUrl)}, arrivalTitle: ${JSON.stringify(row.arrival.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}, sameTitle: ${JSON.stringify(row.same.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}, leaveTitle: ${JSON.stringify(row.leave.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}${appointment} },`;
    })
    .join("\n");
  let output = fileFor(fn, lines);
  if (prefix === "08425") {
    output = output.replace(
      `export function ${fn}(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, office: item.office, checked: CHECKED };
    return [
      { ...shared, situation: "arrival" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl)], withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, localName: item.sameTitle, sourceUrl: item.sameUrl, sourceTitle: item.sameTitle, actions: [page(item.sameUrl), ...extras(item)] },
      { ...shared, situation: "other" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl), ...extras(item)] },
      { ...shared, situation: "leave" as const, localName: item.leaveTitle, sourceUrl: item.leaveUrl, sourceTitle: item.leaveTitle, actions: [page(item.leaveUrl), ...extras(item)] },
    ];
  });
}
`,
      `const ILLERKIRCHBERG_ARRIVAL = "https://www.service-bw.de/zufi/leistungen/112?plz=89171&ags=08425137";
const ILLERKIRCHBERG_SAME = "https://www.illerkirchberg.de/seite/577320/dienstleistungen.html";
const ILLERKIRCHBERG_LEAVE = "https://www.service-bw.de/zufi/leistungen/344?plz=89171&ags=08425137";

export function ${fn}(): HousingRecord[] {
  const district = DISTRICT.flatMap((item) => {
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, office: item.office, checked: CHECKED };
    return [
      { ...shared, situation: "arrival" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl)], withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, localName: item.sameTitle, sourceUrl: item.sameUrl, sourceTitle: item.sameTitle, actions: [page(item.sameUrl), ...extras(item)] },
      { ...shared, situation: "other" as const, localName: item.arrivalTitle, sourceUrl: item.arrivalUrl, sourceTitle: item.arrivalTitle, actions: [page(item.arrivalUrl), ...extras(item)] },
      { ...shared, situation: "leave" as const, localName: item.leaveTitle, sourceUrl: item.leaveUrl, sourceTitle: item.leaveTitle, actions: [page(item.leaveUrl), ...extras(item)] },
    ];
  });
  const iller = { id: "08425137", ags: "08425137", status: "verified" as const, office: "Gemeinde Illerkirchberg", checked: CHECKED };
  return [
    ...district,
    { ...iller, situation: "arrival" as const, localName: "Wohnsitz als Hauptwohnsitz anmelden", sourceUrl: ILLERKIRCHBERG_ARRIVAL, sourceTitle: "Wohnsitz als Hauptwohnsitz anmelden", actions: [page(ILLERKIRCHBERG_ARRIVAL)], withheld: ARRIVAL_WITHHELD },
    { ...iller, situation: "same" as const, office: "Bürgerbüro der Gemeinde Illerkirchberg", localName: "Ummeldungen (Wohnsitz)", sourceUrl: ILLERKIRCHBERG_SAME, sourceTitle: "Dienstleistungen", actions: [page(ILLERKIRCHBERG_SAME)] },
    { ...iller, situation: "other" as const, localName: "Wohnsitz als Hauptwohnsitz anmelden", sourceUrl: ILLERKIRCHBERG_ARRIVAL, sourceTitle: "Wohnsitz als Hauptwohnsitz anmelden", actions: [page(ILLERKIRCHBERG_ARRIVAL)] },
    { ...iller, situation: "leave" as const, localName: "Wohnsitz abmelden", sourceUrl: ILLERKIRCHBERG_LEAVE, sourceTitle: "Wohnsitz abmelden", actions: [page(ILLERKIRCHBERG_LEAVE)] },
  ];
}
`,
    );
  }
  writeFileSync(new URL(`../housing-district-${file}.ts`, import.meta.url), output);
  console.log(`${prefix} wrote ${rows.length} verified of ${raw.length}`);
}
