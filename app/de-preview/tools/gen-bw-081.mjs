import { readFileSync, writeFileSync, existsSync } from "node:fs";

const DISTRICTS = [
  ["08115", "boeblingen", "landkreisBoeblingenRecords"],
  ["08116", "esslingen", "landkreisEsslingenRecords"],
  ["08117", "goeppingen", "landkreisGoeppingenRecords"],
  ["08118", "ludwigsburg", "landkreisLudwigsburgRecords"],
  ["08119", "rems-murr", "landkreisRemsMurrRecords"],
  ["08125", "heilbronn-kreis", "landkreisHeilbronnRecords"],
  ["08126", "hohenlohe", "landkreisHohenloheRecords"],
  ["08127", "schwaebisch-hall", "landkreisSchwaebischHallRecords"],
  ["08128", "main-tauber", "landkreisMainTauberRecords"],
  ["08135", "heidenheim", "landkreisHeidenheimRecords"],
  ["08136", "ostalb", "landkreisOstalbRecords"],
];

function cleanOffice(office) {
  const listed = [...String(office ?? "").matchAll(/([^\[\]]+?\[[^\]]+\])/g)].map((match) => match[1].replace(/\s+/g, " ").trim());
  const preferred = listed.find((item) => /Bürgerservice|Bürgeramt|Bürgerbüro|Einwohnermeldeamt|Meldebehörde|Ordnungsamt|Bürger- und/i.test(item) && !/Bezirksamt|Ortschaftsverwaltung|Ortsverwaltung|Gewerbe/i.test(item));
  if (preferred) return preferred;
  const bracket = String(office ?? "").match(/^(.+?\[[^\]]+\])/);
  const first = (bracket ? bracket[1] : String(office ?? "").split(/ Ortsverwaltung | Ortschaftsverwaltung | Bezirksamt | Hausanschrift | Besucheranschrift | Postfach | Telefon /)[0]).replace(/\s+/g, " ").trim();
  if (/^(Bezirksamt|Ortschaftsverwaltung|Ortsverwaltung)\b/i.test(first)) {
    const city = first.match(/\[([^\]]+)\]/);
    if (city) return city[1].replace(/\s+/g, " ").trim();
  }
  return first;
}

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

const wanted = process.argv[2];
for (const [prefix, file, fn] of DISTRICTS) {
  if (wanted && wanted !== prefix) continue;
  const jsonPath = new URL(`./bw-${prefix}.json`, import.meta.url);
  if (!existsSync(jsonPath)) continue;
  const raw = JSON.parse(readFileSync(jsonPath, "utf8"));
  const rows = raw
    .filter((row) => row.status === "verified" && row.arrivalUrl && row.sameUrl && row.leaveUrl && row.office && row.ags !== "08118070" && row.ags !== "08125066" && row.ags !== "08126069")
    .sort((a, b) => a.ags.localeCompare(b.ags));
  const lines = rows
    .map((row) => {
      const appointment = row.appointment ? `, appointment: ${JSON.stringify(row.appointment)}` : "";
      const office = cleanOffice(row.same?.office || row.arrival?.office || row.office);
      return `  { ags: "${row.ags}", office: ${JSON.stringify(office)}, arrivalUrl: ${JSON.stringify(row.arrivalUrl)}, sameUrl: ${JSON.stringify(row.sameUrl)}, leaveUrl: ${JSON.stringify(row.leaveUrl)}, arrivalTitle: ${JSON.stringify(row.arrival.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}, sameTitle: ${JSON.stringify(row.same.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}, leaveTitle: ${JSON.stringify(row.leave.title.replace(/ - Serviceportal Baden-Württemberg$/, ""))}${appointment} },`;
    })
    .join("\n");
  writeFileSync(new URL(`../housing-district-${file}.ts`, import.meta.url), fileFor(fn, lines));
  console.log(`${prefix} wrote ${rows.length} verified of ${raw.length}`);
}
