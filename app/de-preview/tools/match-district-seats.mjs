import { readFileSync } from "node:fs";

const gv = readFileSync(new URL("./GV100AD3QAktuell/GV100AD_30092026.txt", import.meta.url), "utf8");
const registerText = readFileSync(new URL("../municipality-index.ts", import.meta.url), "utf8");
const register = [...registerText.matchAll(/"(\d{8})\\t([^\\]+)\\t([^\\]+)\\t([^"]+)"/g)].map((match) => ({
  ags: match[1],
  name: match[2],
  land: match[3],
  kreis: match[4],
}));
const byAgs = new Map(register.map((row) => [row.ags, row]));

function slice(line, start, length) {
  return line.slice(start, start + length);
}

function fold(value) {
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

function core(name) {
  return fold((name.split(",")[0] ?? name).replace(/\([^)]*\)/g, " "));
}

function tokens(name) {
  return new Set(fold(name.replace(/\([^)]*\)/g, " ")).split(" ").filter(Boolean));
}

function sameTokens(a, b) {
  const left = tokens(a);
  const right = tokens(b);
  if (left.size === 0 || left.size !== right.size) return false;
  for (const token of left) if (!right.has(token)) return false;
  return true;
}

function matchesSeat(municipalityName, seat) {
  if (core(municipalityName) === core(seat)) return true;
  if (sameTokens(municipalityName, seat)) return true;
  const seatCore = core(seat);
  const nameCore = core(municipalityName);
  return seatCore.length >= 4 && (nameCore === seatCore || nameCore.startsWith(`${seatCore} `));
}

const kreise = [];
const gemeinden = [];
for (const line of gv.split(/\r?\n/)) {
  if (line.startsWith("40")) {
    kreise.push({
      key: slice(line, 10, 5).trim(),
      name: slice(line, 22, 50).trim(),
      sitz: slice(line, 72, 50).trim(),
      tk: slice(line, 122, 2).trim(),
    });
  }
  if (line.startsWith("60")) {
    const ags = slice(line, 10, 8).trim();
    if (!byAgs.has(ags)) continue;
    gemeinden.push({ ags, name: byAgs.get(ags).name, land: byAgs.get(ags).land, kreis: byAgs.get(ags).kreis });
  }
}

function unique(rows) {
  return rows.length === 1 ? rows[0] : null;
}

const independent = kreise.filter((row) => row.tk === "41" || row.tk === "42");
const districts = kreise.filter((row) => row.tk === "43" || row.tk === "44" || row.tk === "45");
const unresolvedIndependent = [];
const independentCities = [];
for (const kreis of independent) {
  const matches = gemeinden.filter((row) => row.ags.startsWith(kreis.key));
  const hit = unique(matches);
  if (!hit) {
    unresolvedIndependent.push({ kreis, matches: matches.map((row) => `${row.ags} ${row.name}`) });
    continue;
  }
  independentCities.push({ ...kreis, ags: hit.ags, municipality: hit.name, land: hit.land });
}

const unresolvedSeats = [];
const seats = [];
for (const kreis of districts) {
  const land = kreis.key.slice(0, 2);
  const inKreis = gemeinden.filter((row) => row.ags.startsWith(kreis.key) && matchesSeat(row.name, kreis.sitz));
  const inLand = gemeinden.filter((row) => row.ags.startsWith(land) && matchesSeat(row.name, kreis.sitz));
  const nationwide = gemeinden.filter((row) => matchesSeat(row.name, kreis.sitz));
  const hit = unique(inKreis) ?? (inKreis.length === 0 ? unique(inLand) : null) ?? (inKreis.length === 0 && inLand.length === 0 ? unique(nationwide) : null);
  if (!hit) {
    unresolvedSeats.push({
      kreis: `${kreis.key} ${kreis.name}`,
      sitz: kreis.sitz,
      inKreis: inKreis.map((row) => `${row.ags} ${row.name}`),
      inLand: inLand.map((row) => `${row.ags} ${row.name}`),
      nationwide: nationwide.map((row) => `${row.ags} ${row.name}`),
    });
    continue;
  }
  seats.push({
    kreisKey: kreis.key,
    kreisName: kreis.name,
    tk: kreis.tk,
    sitz: kreis.sitz,
    ags: hit.ags,
    municipality: hit.name,
    land: hit.land,
    outside: !hit.ags.startsWith(kreis.key),
    scope: unique(inKreis) ? "kreis" : unique(inLand) ? "land" : "nation",
  });
}

console.log(`independent ${independent.length} matched ${independentCities.length} unresolved ${unresolvedIndependent.length}`);
console.log(`districts ${districts.length} matched ${seats.length} unresolved ${unresolvedSeats.length}`);
console.log(`outside ${seats.filter((row) => row.outside).length}`);
for (const row of seats.filter((item) => item.outside)) {
  console.log(`OUT\t${row.scope}\t${row.kreisKey}\t${row.kreisName}\t${row.sitz}\t${row.ags}\t${row.municipality}`);
}
console.log("CITY_STATES");
for (const row of independentCities.filter((item) => ["02", "04", "11"].includes(item.key.slice(0, 2)))) {
  console.log(`${row.key}\t${row.tk}\t${row.ags}\t${row.municipality}\t${row.sitz}`);
}
console.log("UNRESOLVED_INDEPENDENT");
for (const row of unresolvedIndependent) console.log(JSON.stringify(row));
console.log("UNRESOLVED_SEATS");
for (const row of unresolvedSeats) console.log(JSON.stringify(row));
const uniqueAgs = new Set([...independentCities.map((row) => row.ags), ...seats.map((row) => row.ags)]);
console.log(`uniqueAgs ${uniqueAgs.size}`);
console.log(`overlap ${independentCities.filter((row) => seats.some((seat) => seat.ags === row.ags)).length}`);
const pinneberg = seats.find((row) => row.kreisKey === "01056");
console.log("PINNEBERG", pinneberg);
const schwerin = seats.find((row) => row.kreisKey === "13076");
console.log("LWL", schwerin);
