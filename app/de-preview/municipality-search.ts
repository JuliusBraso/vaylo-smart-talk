export type Municipality = Readonly<{
  ags: string;
  name: string;
  land: string;
  kreis: string;
}>;

export type MunicipalityHit = Municipality & Readonly<{ namesake: boolean }>;

type IndexedMunicipality = Municipality & Readonly<{
  full: readonly string[];
  base: readonly string[];
  alias: readonly string[];
  tokens: readonly string[];
  namesake: boolean;
}>;

export type MunicipalityDirectory = Readonly<{
  records: readonly IndexedMunicipality[];
  byAgs: ReadonlyMap<string, IndexedMunicipality>;
}>;

export const ANMELDUNG_PROCEDURE_BY_AGS = {
  "11000000": "berlin",
  "09571218": "weiltingen",
  "09162000": "muenchen",
  "02000000": "hamburg",
} as const;

export type AnmeldungProcedureId = (typeof ANMELDUNG_PROCEDURE_BY_AGS)[keyof typeof ANMELDUNG_PROCEDURE_BY_AGS];

const LEGACY_AGS: Record<string, string> = {
  berlin: "11000000",
  weiltingen: "09571218",
};

function compact(value: string): string {
  return value
    .toLocaleLowerCase("de")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sameMunicipalityName(left: string, right: string): boolean {
  const other = new Set(foldForms(right));
  return foldForms(left).some((form) => other.has(form));
}

function foldForms(value: string): string[] {
  const text = compact(value);
  if (!text) return [];
  const stripped = text.normalize("NFKD").replace(/\p{M}/gu, "").replaceAll("ß", "ss");
  const transcribed = text
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "");
  return stripped === transcribed ? [stripped] : [stripped, transcribed];
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.filter((value) => value.length > 0))];
}

export function prepareMunicipalities(lines: readonly string[]): MunicipalityDirectory {
  const parsed = lines.map((line) => {
    const [ags, name, land, kreis] = line.split("\t");
    return { ags, name, land, kreis };
  });
  const nameCounts = new Map<string, number>();
  for (const row of parsed) {
    const key = foldForms(row.name)[0] ?? "";
    nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
  }
  const records = parsed.map((row) => {
    const full = foldForms(row.name);
    const baseName = row.name.split(",")[0]?.trim() ?? row.name;
    const base = foldForms(baseName);
    const suffix = row.name.split(",")[1]?.trim().toLocaleLowerCase("de") ?? "";
    const alias = suffix === "m" ? foldForms(`Markt ${baseName}`) : suffix === "st" ? foldForms(`Stadt ${baseName}`) : [];
    const tokens = unique(full.flatMap((form) => form.split(" "))).filter((token) => token.length >= 3);
    return {
      ...row,
      full,
      base,
      alias,
      tokens,
      namesake: (nameCounts.get(full[0] ?? "") ?? 0) > 1,
    };
  });
  return { records, byAgs: new Map(records.map((record) => [record.ags, record])) };
}

export function resolveMunicipality(directory: MunicipalityDirectory, place: string | null): IndexedMunicipality | null {
  if (!place) return null;
  const ags = LEGACY_AGS[place] ?? place;
  if (!/^\d{8}$/.test(ags)) return null;
  return directory.byAgs.get(ags) ?? null;
}

export function procedureForAgs(ags: string): AnmeldungProcedureId | null {
  return ANMELDUNG_PROCEDURE_BY_AGS[ags as keyof typeof ANMELDUNG_PROCEDURE_BY_AGS] ?? null;
}

function rankFor(record: IndexedMunicipality, query: string): number | null {
  if (record.full.includes(query)) return 0;
  if (record.base.includes(query) || record.alias.includes(query)) return 1;
  if (record.tokens.includes(query)) return 2;
  if (record.full.some((form) => form.startsWith(query)) || record.base.some((form) => form.startsWith(query))) return 3;
  if (record.tokens.some((token) => token.startsWith(query))) return 4;
  return null;
}

export function searchMunicipalities(
  directory: MunicipalityDirectory,
  query: string,
): { matches: MunicipalityHit[]; total: number } {
  const forms = unique(foldForms(query));
  if (compact(query).length < 2 || forms.length === 0) return { matches: [], total: 0 };
  const ranked: { record: IndexedMunicipality; rank: number }[] = [];
  for (const record of directory.records) {
    let best: number | null = null;
    for (const form of forms) {
      const rank = rankFor(record, form);
      if (rank !== null && (best === null || rank < best)) best = rank;
    }
    if (best !== null) ranked.push({ record, rank: best });
  }
  ranked.sort((left, right) =>
    left.rank - right.rank
    || left.record.name.localeCompare(right.record.name, "de")
    || left.record.ags.localeCompare(right.record.ags),
  );
  return {
    total: ranked.length,
    matches: ranked.slice(0, 6).map(({ record }) => ({
      ags: record.ags,
      name: record.name,
      land: record.land,
      kreis: record.kreis,
      namesake: record.namesake,
    })),
  };
}
