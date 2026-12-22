import { inflateRawSync } from "node:zlib";
import { readFileSync, writeFileSync } from "node:fs";

function unzip(buffer) {
  const files = new Map();
  let offset = 0;
  while (offset < buffer.length - 4) {
    const sig = buffer.readUInt32LE(offset);
    if (sig !== 0x04034b50) break;
    const method = buffer.readUInt16LE(offset + 8);
    const compSize = buffer.readUInt32LE(offset + 18);
    const nameLen = buffer.readUInt16LE(offset + 26);
    const extraLen = buffer.readUInt16LE(offset + 28);
    const name = buffer.slice(offset + 30, offset + 30 + nameLen).toString("utf8");
    const start = offset + 30 + nameLen + extraLen;
    const data = buffer.slice(start, start + compSize);
    files.set(name, method === 0 ? data : inflateRawSync(data));
    offset = start + compSize;
  }
  return files;
}

function decodeXml(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function sharedStrings(xml) {
  const strings = [];
  for (const match of xml.matchAll(/<si>([\s\S]*?)<\/si>/g)) {
    const text = [...match[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => decodeXml(part[1])).join("");
    strings.push(text);
  }
  return strings;
}

function colIndex(cellRef) {
  const letters = cellRef.replace(/\d+/g, "");
  let n = 0;
  for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function sheetRows(xml, strings) {
  const rows = [];
  for (const rowMatch of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const cellMatch of rowMatch[1].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cellMatch[1];
      const ref = /r="([A-Z]+\d+)"/.exec(attrs)?.[1] ?? "";
      const type = /t="([^"]+)"/.exec(attrs)?.[1] ?? "";
      const raw = /<v>([\s\S]*?)<\/v>/.exec(cellMatch[2])?.[1] ?? "";
      const inline = /<t[^>]*>([\s\S]*?)<\/t>/.exec(cellMatch[2])?.[1];
      let value = "";
      if (type === "s") value = strings[Number(raw)] ?? "";
      else if (type === "inlineStr") value = decodeXml(inline ?? "");
      else value = raw;
      cells[colIndex(ref)] = value;
    }
    rows.push(cells);
  }
  return rows;
}

const zip = unzip(readFileSync(new URL("./AuszugGV3QAktuell.xlsx", import.meta.url)));
const workbook = zip.get("xl/workbook.xml").toString("utf8");
const sheets = [...workbook.matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)].map((m) => ({ name: m[1], id: m[2] }));
console.log("sheets", sheets);
const rels = zip.get("xl/_rels/workbook.xml.rels").toString("utf8");
console.log(rels);
const strings = sharedStrings(zip.get("xl/sharedStrings.xml").toString("utf8"));
const rows = sheetRows(zip.get("xl/worksheets/sheet2.xml").toString("utf8"), strings);
console.log("rows", rows.length);
for (const row of rows.slice(0, 16)) console.log(JSON.stringify(row));
const municipalities = [];
for (const row of rows) {
  if (String(row[0]) !== "60") continue;
  const land = String(row[2] ?? "").padStart(2, "0");
  const rb = String(row[3] ?? "0");
  const kreis = String(row[4] ?? "").padStart(2, "0");
  const gem = String(row[6] ?? "").padStart(3, "0");
  const ags = `${land}${rb}${kreis}${gem}`;
  municipalities.push({
    ags,
    name: row[7] ?? "",
    population: Number(row[9] ?? 0),
    male: Number(row[10] ?? 0),
    female: Number(row[11] ?? 0),
  });
}
console.log("satzart60", municipalities.length);
console.log("sample60", municipalities.slice(0, 3));
writeFileSync(new URL("./gv-population.json", import.meta.url), JSON.stringify({
  source: "Statistisches Bundesamt (Destatis), Alle politisch selbständigen Gemeinden mit ausgewählten Merkmalen am 30.09.2026",
  territorial: "30.09.2026",
  populationDate: "31.12.2025",
  municipalities,
}, null, 2));
const large = municipalities.filter((row) => row.population >= 100000).sort((a, b) => b.population - a.population || a.ags.localeCompare(b.ags));
console.log("large", large.length);
for (const row of large) console.log(`${row.population}\t${row.ags}\t${row.name}`);

