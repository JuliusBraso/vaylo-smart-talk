import { inflateRawSync } from "node:zlib";
import { readFileSync } from "node:fs";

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
const strings = sharedStrings(zip.get("xl/sharedStrings.xml").toString("utf8"));
const rows = sheetRows(zip.get("xl/worksheets/sheet2.xml").toString("utf8"), strings);
const satz = new Map();
const tk = new Map();
const kreise = [];
const kreisstadtNames = [];
for (const row of rows) {
  const satzart = String(row[0] ?? "");
  const kennzeichen = String(row[1] ?? "");
  satz.set(satzart, (satz.get(satzart) ?? 0) + 1);
  tk.set(`${satzart}:${kennzeichen}`, (tk.get(`${satzart}:${kennzeichen}`) ?? 0) + 1);
  if (satzart === "40") {
    kreise.push({
      tk: kennzeichen,
      land: String(row[2] ?? "").padStart(2, "0"),
      rb: String(row[3] ?? "0"),
      kreis: String(row[4] ?? "").padStart(2, "0"),
      name: row[7] ?? "",
    });
  }
  const name = String(row[7] ?? "");
  if (/Kreisstadt|Kreissitz|Sitz der Kreis/i.test(name)) {
    kreisstadtNames.push({ satzart, tk: kennzeichen, land: row[2], rb: row[3], kreis: row[4], gem: row[6], name });
  }
}
console.log("satzart", [...satz.entries()]);
console.log("tk", [...tk.entries()].sort());
console.log("kreise", kreise.length);
const byTk = {};
for (const row of kreise) byTk[row.tk] = (byTk[row.tk] ?? 0) + 1;
console.log("kreisTk", byTk);
console.log("kreisstadtNames", kreisstadtNames.length);
for (const row of kreisstadtNames) console.log(`${row.satzart}\t${row.tk}\t${row.land}${row.rb}${row.kreis}${String(row.gem ?? "").padStart(3, "0")}\t${row.name}`);
console.log("SAMPLE_KREISE");
for (const row of kreise.slice(0, 15)) console.log(`${row.tk}\t${row.land}${row.rb}${row.kreis}\t${row.name}`);
