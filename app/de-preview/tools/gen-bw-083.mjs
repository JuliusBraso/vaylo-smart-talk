import { readFileSync, writeFileSync, existsSync } from "node:fs";

const DISTRICTS = [
  ["08315", "breisgau-hochschwarzwald", "landkreisBreisgauHochschwarzwaldRecords"],
  ["08316", "emmendingen", "landkreisEmmendingenRecords"],
  ["08317", "ortenau", "landkreisOrtenauRecords"],
  ["08325", "rottweil", "landkreisRottweilRecords"],
  ["08326", "schwarzwald-baar", "landkreisSchwarzwaldBaarRecords"],
  ["08327", "tuttlingen", "landkreisTuttlingenRecords"],
  ["08335", "konstanz", "landkreisKonstanzRecords"],
  ["08336", "loerrach", "landkreisLoerrachRecords"],
  ["08337", "waldshut", "landkreisWaldshutRecords"],
];

function cleanOffice(office) {
  const listed = [...String(office ?? "").matchAll(/([^\[\]]+?\[[^\]]+\])/g)].map((match) => match[1].replace(/\s+/g, " ").trim());
  const preferred = listed.find((item) => /Bürgerservice|Bürgeramt|Bürgerbüro|Einwohnermeldeamt|Meldebehörde|Ordnungsamt|Bürger- und/i.test(item) && !/Bezirksamt|Ortschaftsverwaltung|Ortsverwaltung|Gewerbe/i.test(item));
  if (preferred) return preferred;
  const bracket = String(office ?? "").match(/^(.+?\[[^\]]+\])/);
  const first = (bracket ? bracket[1] : String(office ?? "").split(/ Ortsverwaltung | Ortschaftsverwaltung | Bezirksamt | Hausanschrift | Besucheranschrift | Lieferanschrift | Postfach | Telefon | Aufgabengebiet:/)[0]).replace(/\s+/g, " ").trim();
  if (/^(Bezirksamt|Ortschaftsverwaltung|Ortsverwaltung)\b/i.test(first)) {
    const city = first.match(/\[([^\]]+)\]/);
    if (city) return city[1].replace(/\s+/g, " ").trim();
  }
  return first;
}

function fileFor(fn, lines) {
  return `import type { HousingAction, HousingRecord } from "./housing-coverage";

const CHECKED = "2026-12-21";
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
    .filter((row) => row.status === "verified" && row.arrivalUrl && row.sameUrl && row.leaveUrl && row.office)
    .sort((a, b) => a.ags.localeCompare(b.ags));
  const lines = rows
    .map((row) => {
      const appointment = "";
      const office = cleanOffice(row.office || row.same?.office || row.arrival?.office);
      return `  { ags: "${row.ags}", office: ${JSON.stringify(office)}, arrivalUrl: ${JSON.stringify(row.arrivalUrl)}, sameUrl: ${JSON.stringify(row.sameUrl)}, leaveUrl: ${JSON.stringify(row.leaveUrl)}, arrivalTitle: ${JSON.stringify((row.arrival?.title ?? "Wohnsitz als Hauptwohnsitz anmelden").replace(/ - Serviceportal Baden-Württemberg$/, ""))}, sameTitle: ${JSON.stringify((row.same?.title ?? "Änderung des Wohnsitzes innerhalb derselben Stadt oder Gemeinde melden").replace(/ - Serviceportal Baden-Württemberg$/, ""))}, leaveTitle: ${JSON.stringify((row.leave?.title ?? "Wohnsitz abmelden").replace(/ - Serviceportal Baden-Württemberg$/, ""))}${appointment} },`;
    })
    .join("\n");
  writeFileSync(new URL(`../housing-district-${file}.ts`, import.meta.url), fileFor(fn, lines));
  console.log(`${prefix} wrote ${rows.length} verified of ${raw.length}`);
}
