import { readFileSync, writeFileSync } from "node:fs";

const raw = JSON.parse(readFileSync(new URL("./batch-83-96.json", import.meta.url), "utf8"));

const DISTRICTS = [
  ["09771", "aichach-friedberg", "landkreisAichachFriedbergRecords"],
  ["09772", "augsburg-kreis", "landkreisAugsburgRecords"],
  ["09773", "dillingen", "landkreisDillingenRecords"],
  ["09774", "guenzburg", "landkreisGuenzburgRecords"],
  ["09775", "neu-ulm", "landkreisNeuUlmRecords"],
  ["09776", "lindau", "landkreisLindauRecords"],
  ["09777", "ostallgaeu", "landkreisOstallgaeuRecords"],
  ["09778", "unterallgaeu", "landkreisUnterallgaeuRecords"],
  ["09779", "donau-ries", "landkreisDonauRiesRecords"],
  ["09780", "oberallgaeu", "landkreisOberallgaeuRecords"],
];

const KEEP_NAMED = new Set();

function fileFor(fn, lines) {
  return `import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = \`\${PORTAL}/dokumente/leistung/8444082781\`;
const AB = \`\${PORTAL}/dokumente/leistung/846323559210\`;
const CHECKED = "2026-12-18";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
${lines}
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(\`\${AN}?\${item.query}\`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function ${fn}(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = \`\${AN}?\${item.query}\`;
    const deregistration = \`\${AB}?\${item.query}\`;
    const shared = { id: item.ags, ags: item.ags, status: "verified" as const, checked: CHECKED };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      { ...shared, situation: "arrival" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, false), withheld: ARRIVAL_WITHHELD },
      { ...shared, situation: "same" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, true) },
      { ...shared, situation: "other" as const, office: item.office, localName: "Wohnsitz; Anmeldung", sourceUrl: registration, sourceTitle: "Wohnsitz; Anmeldung", actions: registerActions(item, true) },
      { ...shared, situation: "leave" as const, office: item.office, localName: "Wohnsitz; Abmeldung", sourceUrl: deregistration, sourceTitle: "Wohnsitz; Abmeldung", actions: leaveActions },
    ];
  });
}
`;
}

for (const [prefix, file, fn] of DISTRICTS) {
  const rows = raw
    .filter((row) => row.ags.startsWith(prefix) && row.query && row.office && !row.error && !KEEP_NAMED.has(row.ags))
    .sort((a, b) => a.ags.localeCompare(b.ags));
  const lines = rows
    .map((row) => {
      const extra = [
        row.ewa ? `, ewa: ${JSON.stringify(row.ewa)}` : "",
        row.leaveOnline ? `, leaveOnline: ${JSON.stringify(row.leaveOnline)}` : "",
      ].join("");
      return `  { ags: "${row.ags}", office: ${JSON.stringify(row.office)}, query: ${JSON.stringify(row.query)}${extra} },`;
    })
    .join("\n");
  writeFileSync(new URL(`../housing-district-${file}.ts`, import.meta.url), fileFor(fn, lines));
  console.log(file, rows.length);
}
