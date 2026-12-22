import { readFileSync, writeFileSync } from "node:fs";

const raw = JSON.parse(readFileSync(new URL("./landsberg-bayern.json", import.meta.url), "utf8"));

/** Meldebehörde when Für Sie zuständig is a Verwaltungsgemeinschaft (from BayernPortal links, 2026-12-17). */
const OFFICE_OVERRIDE = {
  "09181111": "Verwaltungsgemeinschaft Reichling",
  "09181115": "Verwaltungsgemeinschaft Schondorf am Ammersee",
  "09181118": "Verwaltungsgemeinschaft Windach",
  "09181120": "Verwaltungsgemeinschaft Windach",
  "09181121": "Verwaltungsgemeinschaft Fuchstal",
  "09181123": "Verwaltungsgemeinschaft Schondorf am Ammersee",
  "09181126": "Verwaltungsgemeinschaft Igling",
  "09181127": "Verwaltungsgemeinschaft Igling",
  "09181129": "Verwaltungsgemeinschaft Reichling",
  "09181130": "Große Kreisstadt Landsberg am Lech",
  "09181131": "Verwaltungsgemeinschaft Igling",
  "09181133": "Verwaltungsgemeinschaft Reichling",
  "09181134": "Verwaltungsgemeinschaft Prittriching",
  "09181135": "Verwaltungsgemeinschaft Reichling",
  "09181137": "Verwaltungsgemeinschaft Reichling",
  "09181138": "Verwaltungsgemeinschaft Prittriching",
  "09181139": "Verwaltungsgemeinschaft Schondorf am Ammersee",
  "09181142": "Verwaltungsgemeinschaft Reichling",
  "09181143": "Verwaltungsgemeinschaft Fuchstal",
  "09181146": "Verwaltungsgemeinschaft Windach",
};

async function officeFromStatistik(ags) {
  const html = await fetch(`https://www.statistikportal.de/de/gemeindeverzeichnis/${ags}`, {
    headers: { "User-Agent": "BirelloCoverage/1" },
  }).then((r) => r.text());
  return html.match(/Anschrift der Gemeinde[\s\S]*?<\/div>\s*<div[^>]*>\s*([^<]+)/i)?.[1]?.trim() ?? null;
}

function pickLeaveOnline(abHtml) {
  const candidates = [...abHtml.matchAll(/href="(https:\/\/[^"]+)"/gi)].map((m) => m[1]);
  return (
    candidates.find(
      (href) =>
        /abmeldung_ausland|abmeldunginsausland|abmeldung-ausland/i.test(href)
        && !/nebenwohnung|neben-/i.test(href)
        && !/\/abmeldungnew\//i.test(href),
    ) ?? undefined
  );
}

async function enrich(row) {
  if (!row.leaveOnline) {
    const ab = await fetch(`https://www.bayernportal.de/dokumente/leistung/846323559210?${row.query}`).then((r) => r.text());
    row.leaveOnline = pickLeaveOnline(ab);
  }
  row.office = OFFICE_OVERRIDE[row.ags] ?? (await officeFromStatistik(row.ags));
  if (!row.ewa) delete row.ewa;
  if (!row.leaveOnline) delete row.leaveOnline;
  return row;
}

const rows = [];
for (const row of raw.sort((a, b) => a.ags.localeCompare(b.ags))) {
  if (row.error) continue;
  rows.push(await enrich(row));
}

const lines = rows.map((row) => {
  const parts = [
    `  { ags: "${row.ags}", office: ${JSON.stringify(row.office)}, query: ${JSON.stringify(row.query)}`,
    row.ewa ? `, ewa: ${JSON.stringify(row.ewa)}` : "",
    row.leaveOnline ? `, leaveOnline: ${JSON.stringify(row.leaveOnline)}` : "",
    " },",
  ];
  return parts.join("");
});

const file = `import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = \`\${PORTAL}/dokumente/leistung/8444082781\`;
const AB = \`\${PORTAL}/dokumente/leistung/846323559210\`;
const CHECKED = "2026-12-17";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  leaveOffice?: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
  appointment?: string;
  confirmation?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
${lines.join("\n")}
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(\`\${AN}?\${item.query}\`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  if (item.appointment) actions.push({ key: "appointment", kind: "appointment", href: item.appointment });
  if (item.confirmation) actions.push({ key: "confirmation", kind: "pdf", href: item.confirmation });
  return actions;
}

export function landkreisLandsbergRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = \`\${AN}?\${item.query}\`;
    const deregistration = \`\${AB}?\${item.query}\`;
    const shared = {
      id: item.ags,
      ags: item.ags,
      status: "verified" as const,
      checked: CHECKED,
    };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.appointment) leaveActions.push({ key: "appointment", kind: "appointment", href: item.appointment });
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      {
        ...shared,
        situation: "arrival" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, false),
        withheld: ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: "Wohnsitz; Abmeldung",
        sourceUrl: deregistration,
        sourceTitle: "Wohnsitz; Abmeldung",
        actions: leaveActions,
      },
    ];
  });
}
`;

writeFileSync(new URL("../housing-district-landsberg.ts", import.meta.url), file);
console.log("wrote", rows.length, "municipalities");