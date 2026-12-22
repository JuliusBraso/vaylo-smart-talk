import { readFileSync, writeFileSync } from "node:fs";
import { MUNICIPALITY_LINES } from "./municipality-index";
import { HOUSING_SITUATIONS, coverageStatus } from "./housing-coverage";

type PopulationRow = { ags: string; name: string; population: number };
type RegisterRow = { ags: string; name: string; land: string; kreis: string };
type KreisRow = { key: string; name: string; sitz: string; tk: string };
type Role = {
  kind: "independent" | "district-seat";
  kreisKey: string;
  kreisName: string;
  tk: string;
  officialSeat: string;
  source: string;
};
type Candidate = RegisterRow & {
  population: number | null;
  roles: Role[];
  statuses: Record<string, string>;
  complete: boolean;
  partial: boolean;
};

const GV_SOURCE =
  "Statistisches Bundesamt (Destatis), GV100AD, Gemeindeverzeichnis, Gebietsstand 30.09.2026, Satzart 40 Sitz der Kreisverwaltung und Textkennzeichen 41/42/43/44/45";
const GV_DATE = "30.09.2026";
const CHECKED = "2026-12-21";

const OFFICIAL_OVERRIDES: Record<string, { ags: string; seat: string; source: string; note: string }> = {
  "09371": {
    ags: "09361000",
    seat: "Amberg",
    source: "Landratsamt Amberg-Sulzbach, Anfahrt/Kontakt, Hausanschrift Schloßgraben 3, 92224 Amberg, geprüft 2026-12-21",
    note: "Destatis nennt den Sitz Amberg. In Bayern gibt es zwei Gemeinden dieses Namens; die Hausanschrift des Landratsamts liegt in der kreisfreien Stadt Amberg, nicht in Amberg im Unterallgäu.",
  },
  "13076": {
    ags: "13076108",
    seat: "Parchim",
    source: "Hauptsatzung des Landkreises Ludwigslust-Parchim vom 18.07.2024, § 1 Abs. 2: Die Verwaltung hat ihren Sitz in der Stadt Parchim. Geprüft 2026-12-21.",
    note: "GV100AD nennt als Sitz Schwerin. Das ist die Postanschrift. Die Hauptsatzung legt den Verwaltungssitz nach Parchim. Ludwigslust ist Dienststelle, keine zweite Kreisstadt.",
  },
};

const SPECIAL_NOTES: Record<string, string> = {
  "01056":
    "Hauptsatzung Kreis Pinneberg § 1: Die Verwaltung führt ihre Geschäfte in Elmshorn. Der Kreistag hat seinen Sitz in der Kreisstadt Pinneberg. Zielgemeinde ist deshalb Elmshorn, nicht die namensgebende Kreisstadt.",
  "03241": "Region Hannover, Sitz Hannover. Hannover ist kreisangehörige Stadt der Region, keine kreisfreie Stadt.",
  "05334": "Städteregion Aachen, Sitz Aachen. Aachen ist kreisangehörige Stadt der Städteregion.",
  "10041": "Regionalverband Saarbrücken, Sitz Saarbrücken, Landeshauptstadt.",
};

function slice(line: string, start: number, length: number): string {
  return line.slice(start, start + length);
}

function fold(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/Ä/g, "ae")
    .replace(/Ö/g, "oe")
    .replace(/Ü/g, "ue")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const GENERIC_TOKENS = new Set([
  "stadt",
  "st",
  "hansestadt",
  "landeshauptstadt",
  "kreisstadt",
  "universitaetsstadt",
  "wissenschaftsstadt",
  "gkSt".toLowerCase(),
  "m",
  "thuer",
]);

function core(name: string, keepParen = false): string {
  const head = name.split(",")[0] ?? name;
  const withoutQualifier = head.replace(/\/th(?:ue|ü)r\.?$/i, " ");
  const normalized = keepParen ? withoutQualifier.replace(/[()]/g, " ") : withoutQualifier.replace(/\([^)]*\)/g, " ");
  return fold(normalized.replace(/\//g, " "));
}

function tokens(name: string, keepParen = false): Set<string> {
  const normalized = keepParen ? name.replace(/[()]/g, " ") : name.replace(/\([^)]*\)/g, " ");
  return new Set(
    fold(normalized.replace(/\//g, " "))
      .split(" ")
      .filter((token) => token && !GENERIC_TOKENS.has(token)),
  );
}

function sameTokens(a: string, b: string, keepParen = false): boolean {
  const left = tokens(a, keepParen);
  const right = tokens(b, keepParen);
  if (left.size === 0 || left.size !== right.size) return false;
  for (const token of left) if (!right.has(token)) return false;
  return true;
}

function matchesSeat(municipalityName: string, seat: string): boolean {
  if (core(municipalityName) === core(seat) || core(municipalityName, true) === core(seat, true)) return true;
  if (sameTokens(municipalityName, seat) || sameTokens(municipalityName, seat, true)) return true;
  const seatCore = core(seat);
  const nameCore = core(municipalityName);
  return seatCore.length >= 4 && (nameCore === seatCore || nameCore.startsWith(`${seatCore} `));
}

function unique<T>(rows: T[]): T | null {
  return rows.length === 1 ? rows[0] ?? null : null;
}

const register: RegisterRow[] = MUNICIPALITY_LINES.map((line) => {
  const [ags, name, land, kreis] = line.split("\t");
  return { ags: ags ?? "", name: name ?? "", land: land ?? "", kreis: kreis ?? "" };
});
const registerByAgs = new Map(register.map((row) => [row.ags, row]));

const payload = JSON.parse(readFileSync(new URL("./tools/gv-population.json", import.meta.url), "utf8")) as {
  source: string;
  territorial: string;
  populationDate: string;
  municipalities: PopulationRow[];
};
const populationByAgs = new Map(payload.municipalities.map((row) => [row.ags, row]));

const gvText = readFileSync(new URL("./tools/GV100AD3QAktuell/GV100AD_30092026.txt", import.meta.url), "utf8");
const kreise: KreisRow[] = [];
for (const line of gvText.split(/\r?\n/)) {
  if (!line.startsWith("40")) continue;
  kreise.push({
    key: slice(line, 10, 5).trim(),
    name: slice(line, 22, 50).trim(),
    sitz: slice(line, 72, 50).trim(),
    tk: slice(line, 122, 2).trim(),
  });
}

const independent = kreise.filter((row) => row.tk === "41" || row.tk === "42");
const districts = kreise.filter((row) => row.tk === "43" || row.tk === "44" || row.tk === "45");
const unresolved: string[] = [];
const rolesByAgs = new Map<string, Role[]>();

function addRole(ags: string, role: Role) {
  const current = rolesByAgs.get(ags) ?? [];
  current.push(role);
  rolesByAgs.set(ags, current);
}

for (const kreis of independent) {
  const matches = register.filter((row) => row.ags.startsWith(kreis.key));
  const hit = unique(matches);
  if (!hit) {
    unresolved.push(`independent ${kreis.key} ${kreis.name}: ${matches.map((row) => row.ags).join(",") || "no municipality"}`);
    continue;
  }
  addRole(hit.ags, {
    kind: "independent",
    kreisKey: kreis.key,
    kreisName: kreis.name,
    tk: kreis.tk,
    officialSeat: kreis.sitz || hit.name,
    source: `${GV_SOURCE}; Textkennzeichen ${kreis.tk}`,
  });
}

for (const kreis of districts) {
  const override = OFFICIAL_OVERRIDES[kreis.key];
  if (override) {
    const hit = registerByAgs.get(override.ags);
    if (!hit) {
      unresolved.push(`override ${kreis.key} ${kreis.name}: AGS ${override.ags} missing from register`);
      continue;
    }
    addRole(hit.ags, {
      kind: "district-seat",
      kreisKey: kreis.key,
      kreisName: kreis.name,
      tk: kreis.tk,
      officialSeat: override.seat,
      source: override.source,
    });
    continue;
  }
  const land = kreis.key.slice(0, 2);
  const inKreis = register.filter((row) => row.ags.startsWith(kreis.key) && matchesSeat(row.name, kreis.sitz));
  const inLand = register.filter((row) => row.ags.startsWith(land) && matchesSeat(row.name, kreis.sitz));
  const nationwide = register.filter((row) => matchesSeat(row.name, kreis.sitz));
  const hit = unique(inKreis) ?? (inKreis.length === 0 ? unique(inLand) : null) ?? (inKreis.length === 0 && inLand.length === 0 ? unique(nationwide) : null);
  if (!hit) {
    unresolved.push(
      `seat ${kreis.key} ${kreis.name} / ${kreis.sitz}: kreis=${inKreis.map((row) => row.ags).join(",") || "-"} land=${inLand.map((row) => row.ags).join(",") || "-"}`,
    );
    continue;
  }
  addRole(hit.ags, {
    kind: "district-seat",
    kreisKey: kreis.key,
    kreisName: kreis.name,
    tk: kreis.tk,
    officialSeat: kreis.sitz,
    source: `${GV_SOURCE}; Kreis ${kreis.key} ${kreis.name}`,
  });
}

const candidates: Candidate[] = [...rolesByAgs.entries()]
  .map(([ags, roles]) => {
    const row = registerByAgs.get(ags);
    if (!row) throw new Error(`missing register ${ags}`);
    const statuses = Object.fromEntries(HOUSING_SITUATIONS.map((situation) => [situation, coverageStatus(ags, situation)]));
    const verifiedCount = HOUSING_SITUATIONS.filter((situation) => statuses[situation] === "verified").length;
    return {
      ...row,
      population: populationByAgs.get(ags)?.population ?? null,
      roles,
      statuses,
      complete: verifiedCount === HOUSING_SITUATIONS.length,
      partial: verifiedCount > 0 && verifiedCount < HOUSING_SITUATIONS.length,
    };
  })
  .sort((a, b) => (b.population ?? 0) - (a.population ?? 0) || a.ags.localeCompare(b.ags));

const incomplete = candidates.filter((row) => !row.complete);
const selected = incomplete.slice(0, 20);
const next = incomplete.slice(20, 25);
const missingPopulation = candidates.filter((row) => row.population == null).map((row) => `${row.ags} ${row.name}`);

const listPayload = {
  source: GV_SOURCE,
  sourceDate: GV_DATE,
  checked: CHECKED,
  populationSource: payload.source,
  populationDate: payload.populationDate,
  territorial: payload.territorial,
  kreise: kreise.length,
  independent: independent.length,
  districts: districts.length,
  uniqueAgs: candidates.length,
  unresolved,
  specialNotes: SPECIAL_NOTES,
  overrides: OFFICIAL_OVERRIDES,
  candidates: candidates.map((row) => ({
    ags: row.ags,
    name: row.name,
    land: row.land,
    kreis: row.kreis,
    population: row.population,
    roles: row.roles,
  })),
};

writeFileSync(new URL("./tools/district-seats.json", import.meta.url), `${JSON.stringify(listPayload, null, 2)}\n`);

const lines = [
  `source ${GV_SOURCE}`,
  `sourceDate ${GV_DATE}`,
  `checked ${CHECKED}`,
  `populationSource ${payload.source}`,
  `populationDate ${payload.populationDate}`,
  `territorial ${payload.territorial}`,
  `kreise ${kreise.length}`,
  `independent ${independent.length}`,
  `districts ${districts.length}`,
  `uniqueAgs ${candidates.length}`,
  `unresolved ${unresolved.length}`,
  ...unresolved,
  `missingPopulation ${missingPopulation.length}`,
  ...missingPopulation,
  `complete ${candidates.filter((row) => row.complete).length}`,
  `partial ${candidates.filter((row) => row.partial).length}`,
  `withoutCard ${candidates.filter((row) => !row.complete && !row.partial).length}`,
  `incomplete ${incomplete.length}`,
  "SPECIAL",
  ...Object.entries(SPECIAL_NOTES).map(([key, note]) => `${key}\t${note}`),
  ...Object.entries(OFFICIAL_OVERRIDES).map(([key, item]) => `${key}\t${item.note}`),
  "RANK\tCITY\tLAND\tAGS\tPOP\tROLES\tA\tB\tC\tD\tCOMPLETE",
];
candidates.forEach((row, index) => {
  const roles = row.roles.map((role) => `${role.kind}:${role.kreisKey}:${role.kreisName}`).join("|");
  lines.push([
    String(index + 1),
    row.name,
    row.land,
    row.ags,
    String(row.population),
    roles,
    row.statuses.arrival,
    row.statuses.same,
    row.statuses.other,
    row.statuses.leave,
    row.complete ? "yes" : "no",
  ].join("\t"));
});
lines.push("SELECTED");
selected.forEach((row, index) => {
  const roles = row.roles.map((role) => `${role.kind}:${role.kreisName}`).join("|");
  lines.push(`${index + 1}\t${row.name}\t${row.land}\t${row.ags}\t${row.population}\t${roles}\t${row.statuses.arrival}/${row.statuses.same}/${row.statuses.other}/${row.statuses.leave}`);
});
lines.push("NEXT");
next.forEach((row) => {
  lines.push(`${row.name}\t${row.land}\t${row.ags}\t${row.population}\t${row.statuses.arrival}/${row.statuses.same}/${row.statuses.other}/${row.statuses.leave}`);
});
writeFileSync(new URL("./tools/district-seats-rank.txt", import.meta.url), `${lines.join("\n")}\n`);
console.log(lines.filter((line) => !line.startsWith("RANK") && !/^\d+\t/.test(line)).join("\n"));
console.log("SELECTED");
selected.forEach((row, index) => {
  console.log(`${index + 1}\t${row.name}\t${row.land}\t${row.ags}\t${row.population}\t${row.roles.map((role) => role.kreisName).join("|")}\t${row.statuses.arrival}/${row.statuses.same}/${row.statuses.other}/${row.statuses.leave}`);
});
console.log("NEXT");
next.forEach((row) => {
  console.log(`${row.name}\t${row.land}\t${row.ags}\t${row.population}`);
});
