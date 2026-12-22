import { readFileSync } from "node:fs";
import { HOUSING_RECORDS } from "./housing-coverage";

const raw = readFileSync(new URL("./tools/batch5-original-73.json", import.meta.url), "utf8");
const original = JSON.parse(raw.slice(raw.indexOf("["), raw.lastIndexOf("]") + 1)) as Array<{
  ags: string;
  situation: string;
  office: string;
  sourceUrl: string;
  kind: string;
  href: string;
  label: { de: string; sk: string; en: string };
}>;
const batch = new Set([
  "15085135", "03453004", "16064046", "06533009", "06438001", "07339030", "05566084", "15088220",
  "03457013", "16054000", "03460009", "07320000", "01061046", "03360025", "03256022", "12068320",
  "15084355", "10042113", "16077001", "06632002",
]);
const current = HOUSING_RECORDS.filter((record) => batch.has(record.ags) && record.status === "verified");
const currentKeys = new Set(current.map((record) => `${record.ags}|${record.situation}`));
const originalKeys = new Set(original.map((row) => `${row.ags}|${row.situation}`));
const diffs = [];
for (const row of original) {
  const record = HOUSING_RECORDS.find((item) => item.ags === row.ags && item.situation === row.situation);
  const action = record?.actions.find((item) => item.key === "page");
  const same =
    record?.office === row.office
    && record?.sourceUrl === row.sourceUrl
    && action?.href === row.href
    && action?.kind === row.kind
    && action?.label?.de === row.label.de
    && action?.label?.sk === row.label.sk
    && action?.label?.en === row.label.en;
  if (!same) {
    diffs.push({
      key: `${row.ags}|${row.situation}`,
      before: row,
      after: {
        office: record?.office,
        sourceUrl: record?.sourceUrl,
        href: action?.href,
        kind: action?.kind,
        label: action?.label,
      },
    });
  }
}
const added = [...currentKeys].filter((key) => !originalKeys.has(key)).sort();
console.log(JSON.stringify({
  original: original.length,
  currentVerified: current.length,
  unchanged: original.length - diffs.length,
  diffs,
  added,
}, null, 2));
