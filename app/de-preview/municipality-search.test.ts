import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { MUNICIPALITY_LINES, MUNICIPALITY_SOURCE } from "./municipality-index";
import {
  prepareMunicipalities,
  procedureForAgs,
  resolveMunicipality,
  searchMunicipalities,
} from "./municipality-search";

const directory = prepareMunicipalities(MUNICIPALITY_LINES);

test("the local index is the 30 September 2026 municipality edition", () => {
  assert.equal(MUNICIPALITY_SOURCE.count, 10747);
  assert.equal(MUNICIPALITY_SOURCE.edition, "30.09.2026");
  assert.match(MUNICIPALITY_SOURCE.terms, /Quellenangabe/);
  assert.equal(MUNICIPALITY_LINES.length, 10747);
  const ags = MUNICIPALITY_LINES.map((line) => line.split("\t")[0]);
  assert.equal(new Set(ags).size, 10747);
  assert.equal(ags.every((id) => /^\d{8}$/.test(id)), true);
  assert.equal(resolveMunicipality(directory, "11000000")?.name, "Berlin, Stadt");
  assert.equal(resolveMunicipality(directory, "09571218")?.name, "Weiltingen, M");
});

test("search ranks Berlin, Weiltingen, transcription, and namesakes", () => {
  assert.equal(searchMunicipalities(directory, "Berlín").matches[0]?.ags, "11000000");
  assert.equal(searchMunicipalities(directory, "Berlin").matches[0]?.ags, "11000000");
  assert.equal(searchMunicipalities(directory, "Markt Weiltingen").matches[0]?.ags, "09571218");
  assert.equal(searchMunicipalities(directory, "Weiltingen").matches[0]?.name, "Weiltingen, M");
  assert.equal(searchMunicipalities(directory, "Weilt").matches.some((hit) => hit.ags === "09571218"), true);
  assert.equal(searchMunicipalities(directory, "Muenchen").matches[0]?.ags, "09162000");
  assert.equal(searchMunicipalities(directory, "München").matches[0]?.ags, "09162000");
  assert.equal(resolveMunicipality(directory, "09162000")?.name, "München, Landeshauptstadt");
  assert.equal(resolveMunicipality(directory, "09162000")?.kreis, "München, Landeshauptstadt");
  assert.equal(procedureForAgs("09162000"), "muenchen");
  assert.equal(procedureForAgs("11000000"), "berlin");
  assert.equal(procedureForAgs("09571218"), "weiltingen");
  assert.equal(resolveMunicipality(directory, "02000000")?.name, "Hamburg, Freie und Hansestadt");
  assert.equal(procedureForAgs("02000000"), "hamburg");
  assert.equal(resolveMunicipality(directory, "09184112")?.name, "Aschheim");
  assert.equal(procedureForAgs("09184112"), null);
  const pair = searchMunicipalities(directory, "Hennstedt");
  assert.equal(pair.total, 2);
  assert.equal(pair.matches[1]?.ags, "01061036");
  assert.equal(pair.matches[0]?.namesake, true);
  assert.equal(pair.matches[1]?.namesake, true);
  assert.notEqual(pair.matches[0]?.kreis, pair.matches[1]?.kreis);
  assert.equal(procedureForAgs(pair.matches[1]?.ags ?? ""), null);
  const emmering = searchMunicipalities(directory, "Emmering");
  assert.equal(emmering.total, 2);
  const ffb = emmering.matches.find((hit) => hit.ags === "09179119");
  const ebe = emmering.matches.find((hit) => hit.ags === "09175136");
  assert.equal(ffb?.kreis, "Fürstenfeldbruck");
  assert.equal(ebe?.kreis, "Ebersberg");
  assert.notEqual(ffb?.ags, ebe?.ags);
  const bernried = searchMunicipalities(directory, "Bernried");
  assert.equal(bernried.total, 2);
  const bernriedWs = bernried.matches.find((hit) => hit.ags === "09190115");
  const bernriedDeg = bernried.matches.find((hit) => hit.ags === "09271116");
  assert.equal(bernriedWs?.kreis, "Weilheim-Schongau");
  assert.equal(bernriedDeg?.kreis, "Deggendorf");
  assert.notEqual(bernriedWs?.ags, bernriedDeg?.ags);
  assert.equal(procedureForAgs("09190115"), null);
  assert.equal(procedureForAgs("09271116"), null);
  assert.equal(searchMunicipalities(directory, "Walchensee").total, 0);
  assert.equal(searchMunicipalities(directory, "Kochel").matches[0]?.ags, "09173133");
  assert.equal(searchMunicipalities(directory, "Kochel").matches[0]?.kreis, "Bad Tölz-Wolfratshausen");
  const many = searchMunicipalities(directory, "Neuenkirchen");
  assert.equal(many.matches.length, 6);
  assert.equal(many.total > 6, true);
  assert.equal(searchMunicipalities(directory, "B").total, 0);
  assert.equal(searchMunicipalities(directory, " ").total, 0);
  assert.equal(searchMunicipalities(directory, "xyzzyqq").total, 0);
  assert.equal(resolveMunicipality(directory, "berlin")?.ags, "11000000");
  assert.equal(resolveMunicipality(directory, "weiltingen")?.ags, "09571218");
  assert.equal(resolveMunicipality(directory, "hamburg"), null);
  assert.equal(resolveMunicipality(directory, "00000000"), null);
});

test("municipality search stays local", () => {
  const source = readFileSync(new URL("./municipality-search.ts", import.meta.url), "utf8");
  assert.equal(source.includes("fetch("), false);
  assert.equal(source.includes("console."), false);
  assert.equal(source.includes("geolocation"), false);
});
