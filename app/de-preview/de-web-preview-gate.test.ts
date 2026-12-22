import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { deWebPreviewDecision } from "./de-web-preview-gate";
import { PREVIEW_COPY } from "./preview-copy";
import { LANGUAGE_OPTIONS, previewLocaleFrom } from "./preview-locale";
import { SERVICE_EXAMPLES } from "./preview-content";
import { FAMILY_CHECK, FAMILY_TASKS } from "./family-procedure";
import { PENSION_CHECK, PENSION_TASKS } from "./pension-procedure";
import { HEALTH_CHECK, HEALTH_TASKS } from "./health-procedure";
import { TAX_CHECK, TAX_TASKS } from "./tax-procedure";
import { WORK_CHECK, WORK_TASKS } from "./work-procedure";
import { keepsMunicipality, moveOffice, MOVE_LEAVE, MOVE_REGISTER } from "./move-procedure";
import { MUNICIPALITY_LINES, MUNICIPALITY_SOURCE } from "./municipality-index";
import {
  coverageStatus,
  coverageSummary,
  HOUSING_RECORDS,
  HOUSING_SITUATIONS,
  housingCoverageProblems,
  housingRecord,
  municipalitiesWithAllVerified,
  verifiedRecordError,
} from "./housing-coverage";
import { GUIDE_STEPS, moveSituationPath, previewPath, readPreviewRoute } from "./preview-route";

test("development with the server opt-in allows the preview", () => {
  assert.equal(deWebPreviewDecision({ NODE_ENV: "development", BIRELLO_DE_WEB_PREVIEW: "1" }), "allow");
});

test("a missing opt-in denies the preview", () => {
  assert.equal(deWebPreviewDecision({ NODE_ENV: "development" }), "deny");
  assert.equal(deWebPreviewDecision({ NODE_ENV: "development", BIRELLO_DE_WEB_PREVIEW: "0" }), "deny");
});

test("production denies the preview even with the opt-in", () => {
  assert.equal(deWebPreviewDecision({ NODE_ENV: "production", BIRELLO_DE_WEB_PREVIEW: "1" }), "deny");
  assert.equal(deWebPreviewDecision({ NODE_ENV: "test", BIRELLO_DE_WEB_PREVIEW: "1" }), "deny");
});

test("the manual keeps two steps and a saved lesson opens the procedure or the library", () => {
  assert.deepEqual(GUIDE_STEPS, ["place", "office"]);
  const savedLesson = readPreviewRoute(new URLSearchParams("view=guide&step=exercise"));
  assert.equal(savedLesson.view, "library");
  assert.equal(previewPath(savedLesson), "/de-preview?view=library");
  const berlinLesson = readPreviewRoute(new URLSearchParams("view=guide&step=exercise&place=berlin"));
  assert.equal(berlinLesson.view, "guide");
  assert.equal(berlinLesson.step, "office");
  assert.equal(berlinLesson.place, "berlin");
  assert.equal(previewPath(berlinLesson), "/de-preview?view=guide&step=office&place=berlin");
  const weiltingenLesson = readPreviewRoute(new URLSearchParams("view=guide&step=exercise&place=weiltingen"));
  assert.equal(previewPath(weiltingenLesson), "/de-preview?view=guide&step=office&place=weiltingen");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&step=exercise&place=hamburg")).view, "library");
});

function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

test("the three preview dictionaries share keys, prices, and stable choice ids", () => {
  assert.deepEqual(leafPaths(PREVIEW_COPY.sk), leafPaths(PREVIEW_COPY.de));
  assert.deepEqual(leafPaths(PREVIEW_COPY.en), leafPaths(PREVIEW_COPY.de));
  assert.deepEqual(LANGUAGE_OPTIONS.map((option) => option.label), ["Deutsch", "Slovenčina", "English"]);
  assert.equal(previewLocaleFrom(undefined), "de");
  assert.equal(previewLocaleFrom("hu"), "de");
  assert.equal(previewLocaleFrom("sk"), "sk");
  assert.equal(PREVIEW_COPY.de.heroTitle, "Was möchten Sie erledigen?");
  assert.equal(PREVIEW_COPY.sk.heroTitle, "Čo potrebujete vybaviť?");
  assert.equal(PREVIEW_COPY.en.heroTitle, "What would you like to take care of?");
  assert.equal(PREVIEW_COPY.de.guideTitle, "Behördenwegweiser");
  assert.equal(PREVIEW_COPY.sk.guideTitle, "Byrokratický manuál");
  assert.equal(PREVIEW_COPY.en.guideTitle, "Guide to German public services");
  assert.equal(PREVIEW_COPY.de.assistantTitle, "Behördenassistent");
  assert.equal(PREVIEW_COPY.sk.assistantTitle, "Byrokratický asistent");
  assert.equal(PREVIEW_COPY.en.assistantTitle, "Bureaucracy assistant");
  assert.equal(PREVIEW_COPY.de.nav.library, "Bibliothek");
  assert.equal(PREVIEW_COPY.sk.nav.library, "Knižnica");
  assert.equal(PREVIEW_COPY.en.nav.library, "Library");
  assert.equal(PREVIEW_COPY.de.home, "Startseite");
  assert.equal(PREVIEW_COPY.sk.home, "Úvod");
  assert.equal(PREVIEW_COPY.en.home, "Home");
  assert.equal(PREVIEW_COPY.de.startGuide, "Anleitung öffnen");
  assert.equal(PREVIEW_COPY.sk.startGuide, "Otvoriť postup");
  assert.equal(PREVIEW_COPY.en.startGuide, "Open guide");
  assert.equal(PREVIEW_COPY.de.serviceLink, "Offizielle Serviceseite öffnen");
  assert.equal(PREVIEW_COPY.sk.serviceLink, "Otvoriť úradnú stránku");
  assert.equal(PREVIEW_COPY.en.serviceLink, "Open official service page");
  assert.equal(PREVIEW_COPY.de.confirmationName, "Wohnungsgeberbestätigung");
  assert.equal(PREVIEW_COPY.sk.confirmationName, "Wohnungsgeberbestätigung");
  assert.equal(PREVIEW_COPY.en.confirmationName, "Wohnungsgeberbestätigung");
  assert.match(PREVIEW_COPY.de.confirmationDetail, /Wohnungsgeber/);
  assert.match(PREVIEW_COPY.sk.confirmationDetail, /poskytovateľ bývania/);
  assert.match(PREVIEW_COPY.en.confirmationDetail, /housing provider/);
  const housingBan = (["de", "sk", "en"] as const).map((locale) => {
    const item = PREVIEW_COPY[locale];
    return JSON.stringify({
      exampleScope: item.exampleScope,
      services: item.services,
      noFileNote: item.noFileNote,
      situationLead: item.situationLead,
      confirmationDetail: item.confirmationDetail,
      registrationDetail: item.registrationDetail,
    });
  }).join("\n");
  assert.equal(housingBan.includes("zwei Wochen"), false);
  assert.equal(housingBan.includes("two weeks"), false);
  assert.equal(housingBan.includes("dvoch týždňoch"), false);
  assert.equal(PREVIEW_COPY.sk.languageControl, "Jazyk");
  assert.equal(PREVIEW_COPY.sk.guideAction, "Otvoriť manuál");
  assert.match(JSON.stringify(PREVIEW_COPY.sk), /[áäčďéíľňóôšťúýžÁÄČĎÉÍĽŇÓÔŠŤÚÝŽ]/);
  const copyText = JSON.stringify(PREVIEW_COPY);
  assert.equal(/Probelektion|skúšobn|sample lesson|interaktív|interactive exercise|Übungsbeispiel|practice example/i.test(copyText), false);
  assert.equal(PREVIEW_COPY.de.plans.month.price, "14,99 € / Monat");
  assert.equal(PREVIEW_COPY.de.plans.year.price, "129,99 € / Jahr");
  assert.equal(PREVIEW_COPY.sk.plans.month.price, "14,99 € mesačne");
  assert.equal(PREVIEW_COPY.sk.plans.year.price, "129,99 € ročne");
  assert.equal(PREVIEW_COPY.en.plans.month.price, "€14.99 per month");
  assert.equal(PREVIEW_COPY.en.plans.year.price, "€129.99 per year");
  assert.equal(PREVIEW_COPY.de.services.berlin.office, "Netz der Berliner Bürgerämter");
  assert.equal(PREVIEW_COPY.sk.services.berlin.office, "Sieť Berliner Bürgerämter");
  assert.equal(PREVIEW_COPY.en.services.berlin.office, "Berliner Bürgerämter service network");
  for (const locale of ["de", "sk", "en"] as const) {
    assert.match(PREVIEW_COPY[locale].planIncludes, /10/);
    assert.equal(/Übung|cvičen|exercise/i.test(PREVIEW_COPY[locale].planIncludes), false);
    assert.match(PREVIEW_COPY[locale].services.berlin.office, /Bürgerämter/);
    assert.equal(
      PREVIEW_COPY[locale].services.weiltingen.office,
      "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro",
    );
    assert.match(PREVIEW_COPY[locale].exampleScope, /Berl/);
    assert.match(PREVIEW_COPY[locale].exampleScope, /Weiltingen/);
  }
});

test("the guide and the library share one path, and an unknown place is not accepted", () => {
  assert.equal(previewPath({ view: "home" }), "/de-preview");
  assert.equal(previewPath({ view: "library" }), "/de-preview?view=library");
  assert.equal(previewPath({ view: "library", topic: "wohnen" }), "/de-preview?view=library&topic=wohnen");
  assert.equal(
    previewPath({ view: "guide", step: "office", place: "weiltingen" }),
    "/de-preview?view=guide&step=office&place=weiltingen",
  );
  assert.equal(previewPath({ view: "assistant", panel: "photo" }), "/de-preview?view=assistant&panel=photo");
  const office = readPreviewRoute(new URLSearchParams("view=guide&step=office&place=berlin"));
  assert.equal(office.step, "office");
  assert.equal(office.place, "berlin");
  assert.equal(readPreviewRoute(new URLSearchParams("view=nope")).view, "home");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&place=hamburg")).place, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&step=office&place=11000000")).place, "11000000");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&step=office&place=09571218")).place, "09571218");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&place=berlin")).place, "berlin");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&step=office&place=berlin")).situation, null);
  assert.equal(
    previewPath({ view: "guide", topic: "arbeit", step: "task", situation: "ended" }),
    "/de-preview?view=guide&topic=arbeit&step=task&situation=ended",
  );
  const work = readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&step=task&situation=ending"));
  assert.equal(work.topic, "arbeit");
  assert.equal(work.step, "task");
  assert.equal(work.situation, "ending");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&situation=nope")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&situation=nope")).step, "choose");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&situation=recent")).situation, null);
  assert.equal(
    previewPath({ view: "guide", topic: "steuern", step: "task", situation: "lost" }),
    "/de-preview?view=guide&topic=steuern&step=task&situation=lost",
  );
  const tax = readPreviewRoute(new URLSearchParams("view=guide&topic=steuern&step=task&situation=overdue"));
  assert.equal(tax.topic, "steuern");
  assert.equal(tax.step, "task");
  assert.equal(tax.situation, "overdue");
  assert.equal(tax.place, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=steuern&situation=ended")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=steuern&step=exercise")).step, "choose");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=steuern&step=exercise")).view, "guide");
  assert.equal(
    previewPath({ view: "guide", topic: "gesundheit", step: "task", situation: "stay" }),
    "/de-preview?view=guide&topic=gesundheit&step=task&situation=stay",
  );
  const health = readPreviewRoute(new URLSearchParams("view=guide&topic=gesundheit&step=task&situation=first"));
  assert.equal(health.topic, "gesundheit");
  assert.equal(health.step, "task");
  assert.equal(health.situation, "first");
  assert.equal(health.place, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=gesundheit&situation=ending")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&situation=stay")).situation, null);
  assert.equal(
    previewPath({ view: "guide", topic: "familie", step: "task", situation: "paper" }),
    "/de-preview?view=guide&topic=familie&step=task&situation=paper",
  );
  const family = readPreviewRoute(new URLSearchParams("view=guide&topic=familie&step=task&situation=paper"));
  assert.equal(family.topic, "familie");
  assert.equal(family.step, "task");
  assert.equal(family.situation, "paper");
  assert.equal(family.place, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=familie&situation=ending")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=gesundheit&situation=paper")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=familie&step=exercise")).view, "guide");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=familie&step=exercise")).step, "choose");
  assert.equal(
    previewPath({ view: "guide", topic: "rente", step: "task", situation: "apply" }),
    "/de-preview?view=guide&topic=rente&step=task&situation=apply",
  );
  const pension = readPreviewRoute(new URLSearchParams("view=guide&topic=rente&step=task&situation=apply"));
  assert.equal(pension.topic, "rente");
  assert.equal(pension.step, "task");
  assert.equal(pension.situation, "apply");
  assert.equal(pension.place, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=rente&situation=paper")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=familie&situation=apply")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=rente&step=exercise")).view, "guide");
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=rente&step=exercise")).step, "choose");
  assert.equal(readPreviewRoute(new URLSearchParams("view=library&topic=steuer")).topic, null);
});

test("form examples stay on the known service pages and only Munich has a verified file", () => {
  assert.deepEqual(SERVICE_EXAMPLES.filter((item) => item.id !== "hamburg").map((item) => item.href), [
    "https://service.berlin.de/dienstleistung/120686/de_plain/",
    "https://www.weiltingen.de/rathaus-service/buergerservice/dienstleistungen/365/wohnsitz-anmeldung",
    "https://stadt.muenchen.de/service/info/burgerburo-scheidplatz/1064398/",
  ]);
  assert.equal(SERVICE_EXAMPLES.find((item) => item.id === "hamburg")?.href, "https://www.hamburg.de/service/info/111142065/n0/");
  const munich = SERVICE_EXAMPLES.find((item) => item.id === "muenchen");
  assert.equal(munich?.documents.find((item) => item.key === "confirmation")?.href?.endsWith("/Wohnungsgeberbestaetigung.pdf"), true);
  assert.equal(munich?.missingFile, false);
  for (const id of ["berlin", "weiltingen"] as const) {
    const item = SERVICE_EXAMPLES.find((entry) => entry.id === id);
    assert.equal(item?.documents.every((document) => document.href === undefined), true);
    assert.equal(item?.missingFile, true);
    assert.equal(item?.links.length, 0);
  }
  const source = [
    "page.tsx",
    "DeWebPreview.tsx",
    "GuideView.tsx",
    "LanguageSwitch.tsx",
    "preview-content.ts",
    "preview-copy.ts",
    "preview-route.ts",
  ].map((name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8")).join("\n");
  assert.equal(source.includes("api.openai.com"), false);
  assert.equal(source.includes("type=\"file\""), false);
  assert.equal(source.includes("Formular herunterladen"), false);
  assert.equal(readFileSync(new URL("./GuideView.tsx", import.meta.url), "utf8").includes("muenchen"), false);
  assert.equal(WORK_TASKS.ending.find((link) => link.key === "suchendOnline")?.href, WORK_CHECK.suchendOnline);
  assert.equal(WORK_TASKS.ending.find((link) => link.key === "suchendOnline")?.login, true);
  assert.equal(WORK_TASKS.ended.find((link) => link.key === "losOnline")?.href, WORK_CHECK.losOnline);
  assert.equal(WORK_TASKS.registered.find((link) => link.key === "antragOnline")?.href, WORK_CHECK.antragOnline);
  assert.equal(WORK_TASKS.ended.some((link) => link.key === "leaflet"), true);
  assert.equal(WORK_TASKS.ending.some((link) => link.key === "leaflet"), false);
  assert.equal(TAX_TASKS.recent.some((item) => item.key === "form"), false);
  assert.equal(TAX_TASKS.overdue.find((item) => item.key === "form")?.href, TAX_CHECK.formPage);
  assert.equal(TAX_TASKS.lost.find((item) => item.key === "form")?.href, TAX_CHECK.formPage);
  assert.equal(TAX_TASKS.overdue.find((item) => item.key === "service")?.href, TAX_CHECK.servicePage);
  assert.equal(TAX_CHECK.formRequiresLogin, false);
  assert.equal(JSON.stringify(TAX_TASKS).includes("mitteilung_steuerliche_identifikationsnr"), false);
  assert.match(PREVIEW_COPY.de.tax.tasks.recent.advice, /automatisch/);
  assert.match(PREVIEW_COPY.de.tax.tasks.overdue.advice, /3 Monaten/);
  assert.match(PREVIEW_COPY.de.tax.tasks.lost.advice, /Lohnsteuerbescheinigung/);
  assert.match(PREVIEW_COPY.de.tax.tasks.lost.advice, /Einkommensteuerbescheid/);
  assert.equal(/3 Monat|tri mesiac|three month/i.test(PREVIEW_COPY.de.tax.tasks.lost.advice + PREVIEW_COPY.de.tax.tasks.lost.detail + PREVIEW_COPY.de.tax.tasks.lost.reply), false);
  assert.equal(/3 Monat|tri mesiac|three month/i.test(PREVIEW_COPY.sk.tax.tasks.lost.advice + PREVIEW_COPY.sk.tax.tasks.lost.detail + PREVIEW_COPY.sk.tax.tasks.lost.reply), false);
  assert.equal(/3 Monat|tri mesiac|three month/i.test(PREVIEW_COPY.en.tax.tasks.lost.advice + PREVIEW_COPY.en.tax.tasks.lost.detail + PREVIEW_COPY.en.tax.tasks.lost.reply), false);
  assert.match(PREVIEW_COPY.de.tax.concept, /Steuerliche Identifikationsnummer \(IdNr\.\)/);
  assert.match(PREVIEW_COPY.sk.tax.concept, /Steuerliche Identifikationsnummer \(IdNr\.\)/);
  assert.match(PREVIEW_COPY.en.tax.concept, /Steuerliche Identifikationsnummer \(IdNr\.\)/);
  assert.equal(HEALTH_TASKS.first.find((item) => item.key === "list")?.href, HEALTH_CHECK.listPage);
  assert.equal(HEALTH_TASKS.stay.some((item) => item.href.endsWith(".pdf")), false);
  assert.equal(HEALTH_TASKS.unclear.find((item) => item.key === "advice")?.href, HEALTH_CHECK.advicePage);
  assert.equal(HEALTH_CHECK.listMediaType, "application/pdf");
  assert.match(PREVIEW_COPY.de.health.tasks.stay.advice, /Arbeitgeber/);
  assert.match(PREVIEW_COPY.de.health.tasks.stay.detail, /elektronischen Meldeverfahren/);
  assert.match(PREVIEW_COPY.de.health.tasks.stay.detail, /Papierbescheinigung verlangt dieser Schritt nicht/);
  assert.match(PREVIEW_COPY.de.health.tasks.first.detail, /bundesweit/);
  assert.match(PREVIEW_COPY.de.health.tasks.first.detail, /geöffnet in/);
  assert.match(PREVIEW_COPY.sk.health.tasks.first.detail, /bundesweit/);
  assert.match(PREVIEW_COPY.en.health.tasks.first.detail, /geöffnet in/);
  assert.match(PREVIEW_COPY.de.health.tasks.unclear.advice, /familienversichert oder privat versichert/);
  assert.match(PREVIEW_COPY.de.health.tasks.unclear.detail, /keinen Versicherungsschutz/);
  assert.match(PREVIEW_COPY.de.health.tasks.stay.reply, /zwei Wochen nach Eintritt der Versicherungspflicht/);
  assert.equal(/\d,\d{2} %/.test(JSON.stringify(PREVIEW_COPY.health ?? PREVIEW_COPY.de.health)), false);
  assert.match(PREVIEW_COPY.sk.health.concept, /Krankenkasse/);
  assert.equal(FAMILY_TASKS.paper.find((item) => item.key === "kg1")?.href, FAMILY_CHECK.kg1);
  assert.equal(FAMILY_TASKS.paper.find((item) => item.key === "anlage")?.href, FAMILY_CHECK.anlage);
  assert.notEqual(FAMILY_CHECK.kg1, FAMILY_CHECK.anlage);
  assert.equal(FAMILY_TASKS.online.find((item) => item.key === "online")?.href, FAMILY_CHECK.onlinePage);
  assert.equal(FAMILY_TASKS.followup.find((item) => item.key === "upload")?.href, FAMILY_CHECK.uploadPage);
  assert.equal(JSON.stringify(FAMILY_TASKS.followup).includes("kg1-antrag-kindergeld"), false);
  assert.equal(JSON.stringify(FAMILY_TASKS.followup).includes("kindergeld-antrag-starten"), false);
  assert.equal(JSON.stringify(FAMILY_TASKS.online).includes("kgo-antragab18"), false);
  assert.equal(FAMILY_CHECK.documentLanguage, "de");
  assert.match(PREVIEW_COPY.de.family.tasks.online.reply, /BundID/);
  assert.match(PREVIEW_COPY.de.family.tasks.online.reply, /ausgedruckt, unterschrieben/);
  assert.match(PREVIEW_COPY.sk.family.tasks.online.reply, /BundID/);
  assert.match(PREVIEW_COPY.sk.family.tasks.online.advice, /Kindergeld ab Geburt/);
  assert.match(PREVIEW_COPY.de.family.tasks.paper.advice, /KG 1/);
  assert.match(PREVIEW_COPY.de.family.tasks.paper.advice, /Anlage Kind/);
  assert.match(PREVIEW_COPY.de.family.tasks.paper.detail, /Deutsch/);
  assert.match(PREVIEW_COPY.sk.family.tasks.paper.detail, /po nemecky/);
  assert.match(PREVIEW_COPY.en.family.tasks.paper.detail, /in German/);
  assert.match(PREVIEW_COPY.de.family.tasks.followup.advice, /welchen Nachweis/);
  assert.match(PREVIEW_COPY.de.family.tasks.followup.detail, /nicht der Schritt/);
  assert.match(PREVIEW_COPY.sk.family.links.kg1.label, /Otvoriť žiadosť o Kindergeld \(KG 1, PDF\)/);
  assert.match(PREVIEW_COPY.sk.family.links.anlage.label, /Otvoriť prílohu pre dieťa \(Anlage Kind, PDF\)/);
  assert.match(PREVIEW_COPY.sk.family.links.online.label, /Otvoriť online žiadosť o Kindergeld/);
  assert.match(PREVIEW_COPY.sk.family.concept, /Kindergeld/);
  assert.match(PREVIEW_COPY.en.family.concept, /Kindergeld/);
  assert.equal(/\d{3} €/.test(JSON.stringify(PREVIEW_COPY.de.family)), false);
  const familySource = readFileSync(new URL("./FamilyGuide.tsx", import.meta.url), "utf8");
  assert.equal(familySource.includes("Wohnungsgeber"), false);
  assert.equal(familySource.includes("municipality-index"), false);
  assert.equal(familySource.includes("type=\"text\""), false);
  assert.equal(familySource.includes("type=\"file\""), false);
  assert.equal(PENSION_TASKS.record.find((item) => item.key === "verlauf")?.href, PENSION_CHECK.verlaufPage);
  assert.equal(PENSION_TASKS.clarify.find((item) => item.key === "konten")?.href, PENSION_CHECK.v0100Online);
  assert.equal(PENSION_TASKS.apply.find((item) => item.key === "online")?.href, PENSION_CHECK.r0100Online);
  assert.equal(PENSION_TASKS.apply.find((item) => item.key === "pdf")?.href, PENSION_CHECK.r0100Pdf);
  assert.notEqual(PENSION_CHECK.r0100Online, PENSION_CHECK.v0100Online);
  assert.notEqual(PENSION_CHECK.r0100Pdf, PENSION_CHECK.v0100Pdf);
  assert.notEqual(PENSION_CHECK.r0100Pdf, PENSION_CHECK.r0100Page);
  assert.equal(JSON.stringify(PENSION_TASKS.clarify).includes("formular=r0100"), false);
  assert.equal(JSON.stringify(PENSION_TASKS.clarify).includes("R0100.pdf"), false);
  assert.equal(JSON.stringify(PENSION_TASKS.apply).includes("formular=v0100"), false);
  assert.equal(JSON.stringify(PENSION_TASKS.apply).includes("V0100.pdf"), false);
  assert.equal(JSON.stringify(PENSION_TASKS.record).includes("R0100"), false);
  assert.equal(JSON.stringify(PENSION_TASKS.record).includes("V0100"), false);
  assert.equal(PENSION_CHECK.documentLanguage, "de");
  assert.match(PREVIEW_COPY.de.pension.tasks.record.advice, /Versicherungsverlauf/);
  assert.match(PREVIEW_COPY.de.pension.tasks.clarify.advice, /konkreten Zeitraum/);
  assert.match(PREVIEW_COPY.de.pension.tasks.clarify.reply, /nicht für jede Rentenantragstellung/);
  assert.match(PREVIEW_COPY.de.pension.tasks.apply.advice, /Antrag auf Versichertenrente/);
  assert.match(PREVIEW_COPY.de.pension.tasks.apply.advice, /Altersrente/);
  assert.match(PREVIEW_COPY.de.pension.tasks.apply.detail, /Rentenversicherungsnummer/);
  assert.match(PREVIEW_COPY.sk.pension.links.online.label, /Otvoriť online žiadosť o dôchodok \(R0100\)/);
  assert.match(PREVIEW_COPY.sk.pension.links.pdf.label, /Otvoriť žiadosť R0100 \(PDF\)/);
  assert.match(PREVIEW_COPY.sk.pension.chooseLegend, /Čo potrebujete urobiť/);
  assert.match(PREVIEW_COPY.sk.pension.tasks.apply.advice, /Altersrente/);
  assert.match(PREVIEW_COPY.en.pension.tasks.clarify.detail, /Kontenklärung/);
  assert.match(PREVIEW_COPY.de.pension.links.pdf.note, /Deutsch/);
  assert.match(PREVIEW_COPY.sk.pension.links.pdf.note, /po nemecky/);
  const pensionSource = readFileSync(new URL("./PensionGuide.tsx", import.meta.url), "utf8");
  assert.equal(pensionSource.includes("Wohnungsgeber"), false);
  assert.equal(pensionSource.includes("municipality-index"), false);
  assert.equal(pensionSource.includes("type=\"text\""), false);
  assert.equal(pensionSource.includes("type=\"file\""), false);
  const healthSource = readFileSync(new URL("./HealthGuide.tsx", import.meta.url), "utf8");
  assert.equal(healthSource.includes("Wohnungsgeber"), false);
  assert.equal(healthSource.includes("municipality-index"), false);
  assert.equal(healthSource.includes("type=\"text\""), false);
  const taxSource = readFileSync(new URL("./TaxGuide.tsx", import.meta.url), "utf8");
  assert.equal(taxSource.includes("Wohnungsgeber"), false);
  assert.equal(taxSource.includes("municipality-index"), false);
  assert.equal(taxSource.includes("type=\"text\""), false);
  assert.equal(taxSource.includes("Meldebehörde"), false);
  const workSource = readFileSync(new URL("./WorkGuide.tsx", import.meta.url), "utf8");
  assert.equal(workSource.includes("Wohnungsgeber"), false);
  assert.equal(workSource.includes("Meldebehörde"), false);
  assert.equal(source.includes("Probelektion"), false);
  assert.equal(source.includes('step: "exercise"'), false);
  assert.equal(source.includes("stepRaw === \"exercise\""), true);
  assert.equal(source.includes("href=\"/smart-talk\""), true);
  assert.equal(source.includes("?lang"), false);
  assert.equal(source.includes('import("./municipality-index")'), true);
  assert.equal(readFileSync(new URL("./DeWebPreview.tsx", import.meta.url), "utf8").includes("municipality-index"), false);
  const homeSource = source.slice(source.indexOf("function Home"), source.indexOf("function PriceBand"));
  assert.equal(homeSource.includes("municipality-index"), false);
  assert.equal(homeSource.includes("topicsTitle"), false);
  assert.equal(homeSource.includes('id="themen"'), false);
  const css = readFileSync(new URL("./de-web-preview.module.css", import.meta.url), "utf8");
  assert.equal(css.includes(".service a.button:visited"), true);
  assert.match(css, /\.service a\.button[\s\S]*color:\s*#fff/);
  assert.match(css, /\.officialLink:visited[\s\S]*color:\s*var\(--forest\)/);
  assert.match(css, /\.officialLink[\s\S]*min-height:\s*44px/);
  assert.match(css, /\.officialLink[\s\S]*border:\s*2px solid var\(--forest\)/);
  const guideSource = readFileSync(new URL("./GuideView.tsx", import.meta.url), "utf8");
  assert.equal(guideSource.includes("copy.noFileNote"), true);
  assert.equal(guideSource.includes("copy.lesson"), false);
  assert.equal(guideSource.includes("href={shown.href}"), true);
});

test("a move keeps the registration link and the deregistration link of one municipality apart", () => {
  assert.equal(keepsMunicipality("same", "other"), true);
  assert.equal(keepsMunicipality("other", "same"), true);
  assert.equal(keepsMunicipality("same", "leave"), false);
  assert.equal(keepsMunicipality("other", "leave"), false);
  assert.equal(keepsMunicipality("leave", "same"), false);
  assert.equal(keepsMunicipality("leave", "other"), false);
  assert.equal(
    moveSituationPath({ step: "office", place: "09174126", situation: "leave" }, "same"),
    "/de-preview?view=guide&topic=wohnen&step=office&situation=same",
  );
  assert.equal(
    previewPath(readPreviewRoute(new URLSearchParams("view=guide&step=exercise&place=berlin"))),
    "/de-preview?view=guide&step=office&place=berlin",
  );
  assert.equal(
    previewPath(readPreviewRoute(new URLSearchParams("view=guide&step=exercise&place=weiltingen"))),
    "/de-preview?view=guide&step=office&place=weiltingen",
  );
  const firstApartment = readPreviewRoute(new URLSearchParams("view=guide&step=office&place=berlin"));
  assert.equal(firstApartment.topic, null);
  assert.equal(firstApartment.situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=arbeit&situation=same")).situation, null);
  assert.equal(readPreviewRoute(new URLSearchParams("view=guide&topic=wohnen&situation=apply")).situation, null);
  const direct = readPreviewRoute(new URLSearchParams("view=guide&topic=wohnen&step=office&situation=leave&place=09162000"));
  assert.equal(direct.situation, "leave");
  assert.equal(direct.place, "09162000");
  assert.equal(previewPath(direct), "/de-preview?view=guide&topic=wohnen&step=office&situation=leave&place=09162000");
  assert.equal(moveOffice("09162000", "other")?.href, MOVE_REGISTER.muenchen.href);
  assert.equal(moveOffice("11000000", "same")?.href, MOVE_REGISTER.berlin.href);
  assert.equal(moveOffice("09571218", "same")?.href, MOVE_REGISTER.weiltingen.href);
  assert.equal(moveOffice("09184112", "other")?.href.includes("gemeinde=533746508674"), true);
  assert.equal(moveOffice("09184112", "leave")?.href.includes("846323559210"), true);
  assert.equal(moveOffice("01061036", "other"), null);
  for (const id of ["berlin", "weiltingen", "muenchen"] as const) {
    assert.notEqual(MOVE_REGISTER[id].href, MOVE_LEAVE[id].href);
    assert.equal(JSON.stringify(MOVE_LEAVE[id]).includes(MOVE_REGISTER[id].href), false);
    assert.equal(JSON.stringify(MOVE_REGISTER[id]).includes(MOVE_LEAVE[id].href), false);
  }
  assert.equal(MOVE_REGISTER.berlin.href.includes("120686"), true);
  assert.equal(MOVE_LEAVE.berlin.href.includes("356639"), true);
  assert.equal(MOVE_LEAVE.berlin.href.includes("120686"), false);
  assert.equal(MOVE_LEAVE.berlin.href.includes("120335"), false);
  assert.equal(JSON.stringify(MOVE_REGISTER.berlin).includes("abmeldunghawaw"), false);
  assert.equal(JSON.stringify(MOVE_LEAVE.berlin).includes("Entry/EWA"), false);
  assert.equal(MOVE_REGISTER.weiltingen.href.includes("/365/"), true);
  assert.equal(MOVE_LEAVE.weiltingen.href.includes("12466"), true);
  assert.equal(JSON.stringify(MOVE_LEAVE.weiltingen).includes("/365/"), false);
  assert.equal(JSON.stringify(MOVE_REGISTER.weiltingen).includes("12466"), false);
  assert.equal(MOVE_REGISTER.muenchen.href.includes("1063475"), true);
  assert.equal(MOVE_REGISTER.muenchen.href.includes("1064398"), false);
  assert.equal(JSON.stringify(MOVE_REGISTER.muenchen).includes("1064400"), false);
  assert.equal(JSON.stringify(MOVE_REGISTER.muenchen).includes("Abmeldung_meldeschein"), false);
  assert.equal(JSON.stringify(MOVE_REGISTER.muenchen).includes("Wohnungsgeberbestaetigung.pdf"), true);
  assert.equal(MOVE_LEAVE.muenchen.href.includes("1064400"), true);
  assert.equal(JSON.stringify(MOVE_LEAVE.muenchen).includes("1063475"), false);
  assert.equal(JSON.stringify(MOVE_LEAVE.muenchen).includes("Wohnungsgeberbestaetigung"), false);
  assert.equal(JSON.stringify(MOVE_LEAVE.muenchen).includes("Abmeldung_meldeschein.pdf"), true);
  assert.match(PREVIEW_COPY.sk.move.actions.register, /Otvoriť prihlásenie novej adresy/);
  assert.match(PREVIEW_COPY.sk.move.actions.leave, /Otvoriť odhlásenie pobytu/);
  assert.match(PREVIEW_COPY.de.move.tasks.register.detail, /Einzug/);
  assert.match(PREVIEW_COPY.de.move.tasks.leave.detail, /Auszug/);
  assert.match(PREVIEW_COPY.de.move.tasks.leave.detail, /frühestens eine Woche/);
  assert.equal(PREVIEW_COPY.de.move.tasks.register.detail.includes("frühestens"), false);
  assert.equal(PREVIEW_COPY.sk.move.tasks.register.detail.includes("najskôr"), false);
  assert.match(PREVIEW_COPY.sk.move.tasks.leave.detail, /najskôr/);
  assert.equal(PREVIEW_COPY.en.move.tasks.register.detail.includes("earliest"), false);
  assert.match(PREVIEW_COPY.en.move.tasks.leave.detail, /earliest/);
  assert.match(PREVIEW_COPY.sk.move.placeLabel.former, /doterajší byt/);
  assert.match(PREVIEW_COPY.sk.move.placeLabel.next, /nový byt/);
  const moveSource = readFileSync(new URL("./MoveGuide.tsx", import.meta.url), "utf8");
  assert.equal(moveSource.includes("type=\"file\""), false);
  assert.equal(moveSource.includes("MOVE_REGISTER"), false);
  assert.equal(moveSource.includes("MOVE_LEAVE"), false);
});

test("local housing coverage counts only a checked service path as verified", () => {
  assert.deepEqual(housingCoverageProblems(), []);
  const recordKeys = HOUSING_RECORDS.map((record) => `${record.ags}|${record.situation}`);
  assert.equal(recordKeys.length, HOUSING_RECORDS.length);
  assert.equal(new Set(recordKeys).size, recordKeys.length);
  const celleLeave = housingRecord("03351006", "leave");
  const badHomburgLeave = housingRecord("06434001", "leave");
  assert.equal(celleLeave?.sourceUrl, "https://portal.celle.de/lokale-dienstleistungen/-/egov-bis-detail/dokument/20810/download?_9_WAR_vrportlet_priv_r_p_action=bisview-dienstleistung-show");
  assert.equal(celleLeave?.actions.some((action) => action.href.includes("dienstleistung/2538")), false);
  assert.equal(JSON.stringify(celleLeave?.actions).includes("Nebenwohnsitz"), false);
  assert.equal(celleLeave?.actions.find((action) => action.key === "page")?.kind, "pdf");
  assert.equal(celleLeave?.actions.find((action) => action.key === "page")?.label?.de, "Abmeldeformular öffnen (PDF)");
  assert.equal(celleLeave?.actions.find((action) => action.key === "page")?.label?.sk, "Otvoriť tlačivo na odhlásenie (PDF)");
  assert.equal(celleLeave?.actions.find((action) => action.key === "page")?.label?.en, "Open the deregistration form (PDF)");
  assert.equal(badHomburgLeave?.sourceUrl, "https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8968283&regschl=064340001001");
  assert.equal(badHomburgLeave?.actions.find((action) => action.key === "page")?.label?.de, "Informationen zur Abmeldung öffnen");
  assert.equal(badHomburgLeave?.actions.some((action) => action.href.includes("zweitwohnung-nebenwohnung-abmeldung")), false);
  assert.equal(JSON.stringify(badHomburgLeave?.actions).includes("Nebenwohnung"), false);
  const gummersbachLeave = housingRecord("05374012", "leave");
  const homburgLeave = housingRecord("10045114", "leave");
  assert.equal(gummersbachLeave?.actions.find((action) => action.key === "page")?.kind, "pdf");
  assert.equal(gummersbachLeave?.actions.find((action) => action.key === "page")?.label?.de, "Abmeldeformular öffnen (PDF)");
  assert.equal(homburgLeave?.sourceUrl, "https://termine-reservieren.de/termine/homburg/select2?md=1");
  assert.equal(homburgLeave?.actions.find((action) => action.key === "page")?.label?.de, "Terminreservierung öffnen");
  const oranienburgLeave = housingRecord("12065256", "leave");
  const goslarLeave = housingRecord("03153017", "leave");
  assert.equal(oranienburgLeave?.sourceUrl, "https://stadt-oranienburg.termine-reservieren.online/select2?md=2");
  assert.equal(oranienburgLeave?.actions.find((action) => action.key === "page")?.kind, "appointment");
  assert.equal(oranienburgLeave?.actions.find((action) => action.key === "page")?.label?.de, "Terminreservierung öffnen");
  assert.equal(oranienburgLeave?.actions.find((action) => action.key === "page")?.label?.sk, "Otvoriť rezerváciu termínu");
  assert.equal(oranienburgLeave?.actions.find((action) => action.key === "page")?.label?.en, "Open appointment booking");
  assert.equal(JSON.stringify(oranienburgLeave?.actions).includes("Nebenwohnsitz"), false);
  assert.equal(goslarLeave?.sourceUrl, "https://www.goslar.de/stadt-und-verwaltung/buergerbuero-vor-ort");
  assert.equal(goslarLeave?.actions.find((action) => action.key === "page")?.label?.de, "Kontakt zum Bürgerbüro öffnen");
  assert.equal(goslarLeave?.actions.find((action) => action.key === "page")?.label?.sk, "Otvoriť kontakt na Bürgerbüro");
  assert.equal(goslarLeave?.actions.find((action) => action.key === "page")?.label?.en, "Open the Bürgerbüro contact");
  assert.equal(goslarLeave?.actions.some((action) => action.kind === "pdf"), false);
  assert.equal(JSON.stringify(goslarLeave?.actions).includes("Nebenwohnung"), false);
  assert.equal(moveOffice("03153017", "leave")?.listNote, "goslarLeave");
  assert.equal(housingRecord("05554012", "arrival")?.sourceUrl, "https://kreisstadt-borken.saas.smartcjm.com/m/stadt-borken/extern/calendar/?uid=fb578106-88a5-469c-830c-9bdd5c314dec");
  assert.equal(housingRecord("05554012", "arrival")?.actions.find((action) => action.key === "page")?.label?.de, "Terminreservierung öffnen");
  assert.equal(coverageStatus("05558012", "same"), "verified");
  assert.equal(housingRecord("05558012", "same")?.sourceUrl, "https://serviceportal.coesfeld.de/detail/-/vr-bis-detail/dienstleistung/593/show");
  assert.equal(housingRecord("05558012", "same")?.office, "Bürgerbüro der Stadt Coesfeld, Markt 8");
  assert.equal(housingRecord("05558012", "same")?.actions.find((action) => action.key === "page")?.label?.de, "Informationen zur Ummeldung öffnen");
  assert.equal(moveOffice("05558012", "same")?.listNote, "coesfeldSame");
  assert.equal(JSON.stringify(housingRecord("05558012", "same")?.actions).includes("Fahrzeug"), false);
  assert.equal(coverageStatus("05158024", "leave"), "verified");
  assert.equal(housingRecord("05158024", "leave")?.sourceUrl, "https://www.mettmann.de/web/organisationsaufbau/dezernat-1/rechts-und-ordnungsamt/buergerservice/an-ab-und-ummeldungen/");
  assert.equal(housingRecord("05158024", "leave")?.actions.find((action) => action.key === "page")?.label?.de, "Informationen zur Abmeldung öffnen");
  assert.equal(moveOffice("05158024", "leave")?.listNote, "mettmannLeave");
  assert.equal(JSON.stringify(housingRecord("05158024", "leave")?.actions).includes("Nebenwohnung"), false);
  assert.equal(coverageStatus("15085135", "arrival"), "verified");
  assert.equal(housingRecord("15085135", "leave")?.sourceUrl, "https://www.halberstadt.de/de/leistungdetail/leistung/605/zustaendigestelle/171/wohnsitz_abmelden.html");
  assert.equal(coverageStatus("16064046", "arrival"), "verified");
  assert.equal(housingRecord("16064046", "arrival")?.sourceUrl, "https://www.muehlhausen.de/rathaus-erkunden/stadtverwaltung/buergerdienste-sicherheit-ordnung/buergerdienste/");
  assert.equal(coverageStatus("05566084", "arrival"), "verified");
  assert.equal(coverageStatus("05566084", "same"), "verified");
  assert.equal(housingRecord("05566084", "same")?.sourceUrl, "https://termine.steinfurt.de/select2?md=1");
  assert.equal(housingRecord("05566084", "same")?.actions.find((action) => action.key === "page")?.label?.de, "Terminreservierung öffnen");
  assert.equal(moveOffice("05566084", "same")?.listNote, "steinfurtSame");
  assert.equal(coverageStatus("16054000", "arrival"), "verified");
  assert.equal(housingRecord("16054000", "arrival")?.actions.find((action) => action.key === "page")?.label?.de, "Kontakt der örtlichen Meldebehörde öffnen");
  assert.equal(coverageStatus("07320000", "leave"), "verified");
  assert.equal(housingRecord("07320000", "leave")?.sourceUrl, "https://www.zweibruecken.de/de/verwaltung/aemter/ordnungsamt/buergerbuero/einwohnermelde-und-passangelegenheiten/an-ab-und-ummeldungen/");
  assert.equal(moveOffice("07320000", "leave")?.listNote, "zweibrueckenLeave");
  assert.equal(coverageStatus("15084355", "leave"), "verified");
  assert.equal(housingRecord("15084355", "leave")?.sourceUrl, "https://epaper.wittich.de/frontend/catalogs/542258/1/pdf/complete.pdf#page=3");
  assert.equal(housingRecord("15084355", "leave")?.actions.find((action) => action.key === "page")?.kind, "pdf");
  assert.equal(housingRecord("15084355", "leave")?.actions.find((action) => action.key === "page")?.label?.sk, "Otvoriť kontakty v mestskom vestníku (PDF, str. 3)");
  assert.equal(moveOffice("15084355", "leave")?.listNote, "naumburgLeave");
  assert.equal(coverageStatus("06632002", "leave"), "verified");
  assert.equal(housingRecord("06632002", "leave")?.sourceUrl, "https://www.bad-hersfeld.de/buergerbuero/buergerbuero.html");
  assert.equal(moveOffice("06632002", "leave")?.listNote, "badHersfeldLeave");
  assert.equal(housingRecord("07339030", "arrival")?.actions.find((action) => action.key === "page")?.label?.de, "Terminreservierung öffnen");
  assert.equal(housingRecord("10042113", "leave")?.actions.find((action) => action.key === "page")?.label?.de, "Online-Abmeldung ins Ausland öffnen");
  assert.equal(moveOffice("01061046", "same")?.listNote, "itzehoeSame");
  assert.equal(JSON.stringify(housingRecord("15088220", "leave")?.actions).includes("Zweitwohnsitz"), false);
  assert.equal(housingRecord("12060052", "leave")?.actions.find((action) => action.key === "page")?.kind, "pdf");
  assert.equal(housingRecord("16062041", "leave")?.actions.find((action) => action.key === "page")?.label?.de, "Online-Abmeldung ins Ausland öffnen");
  assert.equal(JSON.stringify(housingRecord("06532023", "leave")?.actions).includes("Nebenwohnung"), false);
  assert.equal(JSON.stringify(gummersbachLeave?.actions).includes("Nebenwohnung"), false);
  assert.equal(verifiedRecordError({
    status: "verified",
    sourceUrl: "https://example.test/service",
    actions: [],
    situation: "arrival",
    ags: "00000000",
  }), "verified record needs its own service page");
  assert.equal(verifiedRecordError({
    status: "verified",
    sourceUrl: "https://www.hamburg.de/service/info/111142065/n0/",
    actions: [{ key: "page", kind: "information", href: "https://www.hamburg.de/service/info/111142065/n0/" }, { key: "online", kind: "online", href: "https://serviceportal.gemeinsamonline.de/Onlinedienste/Service/Entry/EWA" }],
    situation: "arrival",
    ags: "02000000",
  }), "arrival record links an online filing or a deregistration form");
  const verifiedMunicipalities = 3319;
  const verifiedBySituation = { arrival: 3319, same: 3319, other: 3319, leave: 3319 } as const
  const summary = coverageSummary(MUNICIPALITY_SOURCE.count);
  for (const situation of ["arrival", "same", "other", "leave"] as const) {
    assert.equal(summary[situation].verified, verifiedBySituation[situation]);
    assert.equal(summary[situation].partial, 0);
    assert.equal(summary[situation].recheck, 0);
    assert.equal(summary[situation].missing, MUNICIPALITY_SOURCE.count - verifiedBySituation[situation]);
  }
  assert.equal(municipalitiesWithAllVerified().length, verifiedMunicipalities);
  for (const situation of ["arrival", "same", "other", "leave"] as const) {
    assert.equal(coverageStatus("01061036", situation), "missing");
  }
  const hamburgSame = moveOffice("02000000", "same");
  const hamburgOther = moveOffice("02000000", "other");
  const hamburgLeave = moveOffice("02000000", "leave");
  assert.equal(hamburgSame?.href, "https://www.hamburg.de/service/info/111114661/");
  assert.equal(hamburgOther?.href, "https://www.hamburg.de/service/info/111201061/");
  assert.equal(hamburgLeave?.href, "https://www.hamburg.de/service/info/11404965/n0/");
  assert.equal(JSON.stringify(hamburgLeave).includes("Entry/EWA"), false);
  assert.equal(JSON.stringify(hamburgLeave).includes("6700-25"), false);
  assert.equal(JSON.stringify(hamburgLeave).includes("6700-13"), false);
  assert.equal(JSON.stringify(hamburgSame).includes("6700-14"), false);
  assert.equal(JSON.stringify(housingRecord("02000000", "arrival")).includes("Entry/EWA"), false);
  assert.equal(JSON.stringify(housingRecord("11000000", "arrival")).includes("Entry/EWA"), false);
  assert.equal(JSON.stringify(housingRecord("09162000", "arrival")).includes("wohnsitzanmeldung.gov.de"), false);
  assert.equal(moveOffice("09162000", "other")?.href.includes("1063475"), true);
  assert.equal(moveOffice("09162000", "leave")?.href.includes("1064400"), true);
  const district = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09184"));
  assert.equal(district.length, 29);
  assert.equal(district.includes("09162000"), false);
  for (const ags of district) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
  }
  const ebersberg = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09175"));
  assert.equal(ebersberg.length, 21);
  for (const ags of ebersberg) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
  }
  assert.equal(housingRecord("09175132", "arrival")?.sourceUrl, "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=85591&behoerde=63774298750&gemeinde=584079839674");
  assert.equal(housingRecord("09175132", "leave")?.sourceUrl, "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=85591&behoerde=63774298750&gemeinde=584079839674");
  assert.notEqual(moveOffice("09184112", "other")?.href, moveOffice("09175132", "other")?.href);
  assert.equal(moveOffice("09175132", "other")?.href.includes("gemeinde=584079839674"), true);
  assert.notEqual(moveOffice("09175132", "other")?.href, moveOffice("09184112", "other")?.href);
  const dachau = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09174"));
  assert.equal(dachau.length, 17);
  for (const ags of dachau) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
  }
  assert.equal(housingRecord("09174126", "arrival")?.sourceUrl, "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=85757&behoerde=34886078606&gemeinde=986746487674");
  assert.notEqual(moveOffice("09174126", "other")?.href, moveOffice("09174115", "other")?.href);
  assert.equal(moveOffice("09174115", "other")?.href.includes("gemeinde=359302118673"), true);
  const fuerstenfeldbruck = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09179"));
  assert.equal(fuerstenfeldbruck.length, 23);
  for (const ags of fuerstenfeldbruck) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const emmeringFfb =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82275&behoerde=94219696544&gemeinde=034080189667";
  const emmeringEbersberg =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83550&behoerde=77441919544&gemeinde=819191171669";
  assert.equal(housingRecord("09179119", "arrival")?.office, "Gemeinde Emmering");
  assert.equal(housingRecord("09179119", "arrival")?.sourceUrl, emmeringFfb);
  assert.equal(housingRecord("09175136", "arrival")?.office, "Verwaltungsgemeinschaft Aßling - Einwohnermeldeamt");
  assert.equal(housingRecord("09175136", "arrival")?.sourceUrl, emmeringEbersberg);
  assert.notEqual(moveOffice("09179119", "same")?.href, moveOffice("09175136", "same")?.href);
  assert.notEqual(moveOffice("09179119", "leave")?.href, moveOffice("09175136", "leave")?.href);
  assert.equal(JSON.stringify(housingRecord("09179119", "leave")?.actions).includes("83550"), false);
  assert.equal(JSON.stringify(housingRecord("09175136", "leave")?.actions).includes("82275"), false);
  const pfaffenhofenAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=85235&behoerde=64774641676&gemeinde=426413226673";
  const pfaffenhofenAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=85235&behoerde=64774641676&gemeinde=426413226673";
  const pfaffenhofenArrival = housingRecord("09174137", "arrival");
  const pfaffenhofenLeave = housingRecord("09174137", "leave");
  assert.equal(pfaffenhofenArrival?.office, "Gemeinde Pfaffenhofen a.d.Glonn");
  assert.equal(pfaffenhofenArrival?.sourceUrl, pfaffenhofenAnmeldung);
  assert.equal(pfaffenhofenLeave?.sourceUrl, pfaffenhofenAbmeldung);
  assert.equal(pfaffenhofenLeave?.actions.filter((action) => action.key === "page").length, 1);
  assert.equal(pfaffenhofenLeave?.actions.find((action) => action.key === "page")?.href, pfaffenhofenAbmeldung);
  assert.equal(pfaffenhofenLeave?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(pfaffenhofenLeave?.actions).includes("komuna.net"), false);
  assert.equal(JSON.stringify(pfaffenhofenLeave?.actions).includes("pfaffenhofen_glonn"), false);
  assert.equal(JSON.stringify(pfaffenhofenLeave?.actions).includes("Ilmmünster"), false);
  assert.equal(JSON.stringify(pfaffenhofenLeave?.actions).includes("vgilmmuenster"), false);
  const herrschingAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=82211&behoerde=73219493588&gemeinde=092880772175";
  const herrschingLeave = housingRecord("09188124", "leave");
  assert.equal(herrschingLeave?.office, "Gemeinde Herrsching a.Ammersee");
  assert.equal(herrschingLeave?.sourceUrl, herrschingAbmeldung);
  assert.equal(
    herrschingLeave?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/herrsching/bsp_abmeldung_ausland/",
  );
  assert.notEqual(
    JSON.stringify(herrschingLeave?.actions),
    JSON.stringify(pfaffenhofenLeave?.actions),
  );
  const bergAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82335&behoerde=21219857510&gemeinde=336080175667";
  const bergArrival = housingRecord("09188113", "arrival");
  assert.equal(bergArrival?.office, "Gemeinde Berg");
  assert.equal(bergArrival?.sourceUrl, bergAnmeldung);
  assert.equal(bergArrival?.actions.some((action) => action.key === "online"), false);
  assert.equal(moveOffice("09188113", "arrival")?.href, bergAnmeldung);
  assert.equal(moveOffice("09188113", "arrival")?.officeName, "Gemeinde Berg");
  const starnberg = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09188"));
  assert.equal(starnberg.length, 14);
  for (const ags of starnberg) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const scheuringAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=86937&behoerde=36441156709&gemeinde=140968563678";
  const scheuringAuslandOnline =
    "https://serviceportal.komuna.net/prittriching/rsp/abmeldunginsausland/start";
  const scheuringNebenwohnungWrong =
    "https://serviceportal.komuna.net/prittriching/rsp/abmeldungnew/start";
  const scheuringLeave = housingRecord("09181138", "leave");
  assert.equal(scheuringLeave?.office, "Verwaltungsgemeinschaft Prittriching");
  assert.equal(scheuringLeave?.sourceUrl, scheuringAbmeldung);
  assert.equal(scheuringLeave?.actions.find((action) => action.key === "online")?.href, scheuringAuslandOnline);
  assert.equal(JSON.stringify(scheuringLeave?.actions).includes("abmeldungnew"), false);
  assert.notEqual(scheuringLeave?.actions.find((action) => action.key === "online")?.href, scheuringNebenwohnungWrong);
  const landsberg = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09181"));
  assert.equal(landsberg.length, 31);
  for (const ags of landsberg) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const bernriedStarnbergerSeeAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82347&behoerde=72886512512&gemeinde=5995438920251";
  const bernriedStarnbergerSeeAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=82347&behoerde=72886512512&gemeinde=5995438920251";
  assert.equal(housingRecord("09190115", "arrival")?.office, "Gemeinde Bernried am Starnberger See");
  assert.equal(housingRecord("09190115", "arrival")?.sourceUrl, bernriedStarnbergerSeeAnmeldung);
  assert.equal(housingRecord("09190115", "leave")?.sourceUrl, bernriedStarnbergerSeeAbmeldung);
  assert.equal(
    housingRecord("09190115", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/bernried/bsp_abmeldung_ausland/",
  );
  const bernriedDeggendorfAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=94505&behoerde=89664289512&gemeinde=220968003690";
  const bernriedDeggendorfAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=94505&behoerde=89664289512&gemeinde=220968003690";
  assert.equal(housingRecord("09271116", "arrival")?.office, "Gemeinde Bernried");
  assert.equal(housingRecord("09271116", "arrival")?.sourceUrl, bernriedDeggendorfAnmeldung);
  assert.equal(housingRecord("09271116", "leave")?.sourceUrl, bernriedDeggendorfAbmeldung);
  assert.equal(
    housingRecord("09271116", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/bernriednb/bsp_abmeldung_ausland/",
  );
  assert.notEqual(bernriedDeggendorfAnmeldung, bernriedStarnbergerSeeAnmeldung);
  assert.notEqual(bernriedDeggendorfAbmeldung, bernriedStarnbergerSeeAbmeldung);
  assert.equal(JSON.stringify(housingRecord("09271116", "leave")).includes("gemeinde=5995438920251"), false);
  assert.equal(JSON.stringify(housingRecord("09190115", "leave")).includes("bernriednb"), false);
  assert.notEqual(bernriedStarnbergerSeeAnmeldung.includes("94505"), true);
  assert.notEqual(bernriedStarnbergerSeeAnmeldung.includes("09271116"), true);
  const weilheimSchongau = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09190"));
  assert.equal(weilheimSchongau.length, 34);
  for (const ags of weilheimSchongau) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const riegseeAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82418&behoerde=27774550696&gemeinde=789080154667";
  const spatzenhausenAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82447&behoerde=79996640724&gemeinde=973635701667";
  assert.equal(housingRecord("09180128", "arrival")?.office, "Verwaltungsgemeinschaft Seehausen a.Staffelsee");
  assert.equal(housingRecord("09180133", "arrival")?.office, "Verwaltungsgemeinschaft Seehausen a.Staffelsee");
  assert.equal(housingRecord("09180128", "arrival")?.sourceUrl, riegseeAnmeldung);
  assert.equal(housingRecord("09180133", "arrival")?.sourceUrl, spatzenhausenAnmeldung);
  assert.notEqual(housingRecord("09180128", "arrival")?.sourceUrl, housingRecord("09180133", "arrival")?.sourceUrl);
  assert.equal(riegseeAnmeldung.includes("gemeinde=789080154667"), true);
  assert.equal(spatzenhausenAnmeldung.includes("gemeinde=973635701667"), true);
  assert.equal(
    housingRecord("09180128", "same")?.actions.find((action) => action.key === "online")?.href,
    housingRecord("09180133", "same")?.actions.find((action) => action.key === "online")?.href,
  );
  const garmisch = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09180"));
  assert.equal(garmisch.length, 22);
  for (const ags of garmisch) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const kochelAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=82431&behoerde=24108259615&gemeinde=822635708667";
  const kochelWrongNeben = "https://serviceportal.komuna.net/kochel/rsp/anmeldungnew/start";
  const kochelWrongVollmacht =
    "https://formular.komuna.net/intelliform/forms/kochel/verwaltung/pool/vollmacht_wohnsitzaenderung/index";
  const kochelMeldeamt = "Verwaltungsgemeinschaft Kochel a.See - Einwohnermeldeamt";
  const kochelArrival = housingRecord("09173133", "arrival");
  assert.equal(kochelArrival?.office, kochelMeldeamt);
  assert.equal(moveOffice("09173133", "arrival")?.officeName, kochelMeldeamt);
  assert.notEqual(kochelArrival?.office, "Gemeinde Kochel a.See");
  assert.equal(housingRecord("09173142", "arrival")?.office, kochelMeldeamt);
  assert.equal(kochelArrival?.sourceUrl, kochelAnmeldung);
  assert.equal(kochelArrival?.actions.filter((action) => action.key === "page").length, 1);
  assert.equal(kochelArrival?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(kochelArrival?.actions).includes("anmeldungnew"), false);
  assert.equal(JSON.stringify(kochelArrival?.actions).includes("vollmacht"), false);
  assert.notEqual(kochelArrival?.sourceUrl, kochelWrongNeben);
  assert.notEqual(moveOffice("09173133", "arrival")?.href, kochelWrongVollmacht);
  assert.equal(coverageStatus("09173133", "arrival"), "verified");
  const toelz = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09173"));
  assert.equal(toelz.length, 21);
  for (const ags of toelz) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const tegernseeAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83684&behoerde=18775663456&gemeinde=288968927670";
  const gmundAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83703&behoerde=93441807568&gemeinde=322524481670";
  assert.equal(housingRecord("09182132", "arrival")?.office, "Stadt Tegernsee");
  assert.equal(housingRecord("09182116", "arrival")?.office, "Gemeinde Gmund a.Tegernsee");
  assert.equal(housingRecord("09182132", "arrival")?.sourceUrl, tegernseeAnmeldung);
  assert.equal(housingRecord("09182116", "arrival")?.sourceUrl, gmundAnmeldung);
  assert.notEqual(housingRecord("09182132", "arrival")?.sourceUrl, housingRecord("09182116", "arrival")?.sourceUrl);
  assert.equal(tegernseeAnmeldung.includes("gemeinde=288968927670"), true);
  assert.equal(gmundAnmeldung.includes("gemeinde=322524481670"), true);
  const miesbach = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09182"));
  assert.equal(miesbach.length, 17);
  for (const ags of miesbach) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const kolbermoorAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83059&behoerde=77108938468&gemeinde=309191241668";
  const kolbermoorMeldeamt = "Stadt Kolbermoor - Bürgerbüro";
  assert.equal(housingRecord("09187150", "arrival")?.office, kolbermoorMeldeamt);
  assert.equal(moveOffice("09187150", "arrival")?.officeName, kolbermoorMeldeamt);
  assert.equal(housingRecord("09187150", "arrival")?.sourceUrl, kolbermoorAnmeldung);
  const stadtRosenheimAnmeldung =
    "https://www.rosenheim.de/buergerservice/umzug/ummeldung-einer-wohnung/";
  const stadtRosenheimAbmeldung =
    "https://www.rosenheim.de/buergerservice/umzug/abmeldung-einer-wohnung/";
  const stadtRosenheimOffice = "Einwohnermeldeamt";
  assert.equal(housingRecord("09163000", "arrival")?.office, stadtRosenheimOffice);
  assert.equal(moveOffice("09163000", "arrival")?.officeName, stadtRosenheimOffice);
  assert.equal(housingRecord("09163000", "arrival")?.sourceUrl, stadtRosenheimAnmeldung);
  assert.equal(housingRecord("09163000", "leave")?.sourceUrl, stadtRosenheimAbmeldung);
  assert.notEqual(housingRecord("09187150", "arrival")?.sourceUrl, housingRecord("09163000", "arrival")?.sourceUrl);
  assert.notEqual(housingRecord("09187150", "leave")?.sourceUrl, housingRecord("09163000", "leave")?.sourceUrl);
  assert.equal(housingRecord("09163000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09163000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.equal(JSON.stringify(housingRecord("09163000", "leave")?.actions).includes("Nebenwohnung"), false);
  for (const situation of ["arrival", "same", "other", "leave"] as const) {
    assert.equal(coverageStatus("09163000", situation), "verified");
  }
  const halfingMeldeamt = "Verwaltungsgemeinschaft Halfing";
  assert.equal(housingRecord("09187145", "arrival")?.office, halfingMeldeamt);
  assert.equal(housingRecord("09187139", "arrival")?.office, halfingMeldeamt);
  assert.equal(housingRecord("09187173", "arrival")?.office, halfingMeldeamt);
  assert.equal(
    housingRecord("09187145", "same")?.actions.find((action) => action.key === "online")?.href,
    housingRecord("09187139", "same")?.actions.find((action) => action.key === "online")?.href,
  );
  const rosenheim = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09187"));
  assert.equal(rosenheim.length, 46);
  for (const ags of rosenheim) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const chiemingAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83339&behoerde=00330881529&gemeinde=181635645669";
  const chiemseeAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83256&behoerde=17108658529&gemeinde=148080091669";
  const chiemingOffice =
    "Gemeinde Chieming - Sachgebiet 13 - Amt für öffentliche Sicherheit und Ordnung / Standesamt";
  assert.equal(housingRecord("09189114", "other")?.office, chiemingOffice);
  assert.equal(housingRecord("09189114", "other")?.sourceUrl, chiemingAnmeldung);
  assert.equal(housingRecord("09187123", "other")?.sourceUrl, chiemseeAnmeldung);
  assert.notEqual(housingRecord("09189114", "other")?.sourceUrl, housingRecord("09187123", "other")?.sourceUrl);
  assert.equal(moveOffice("09189114", "other")?.href, chiemingAnmeldung);
  assert.equal(moveOffice("09187123", "other")?.href, chiemseeAnmeldung);
  assert.equal(JSON.stringify(moveOffice("09189114", "other")).includes("09187123"), false);
  assert.equal(JSON.stringify(moveOffice("09189114", "other")).includes("148080091669"), false);
  assert.equal(housingRecord("09189133", "arrival")?.office, "Verwaltungsgemeinschaft Obing");
  assert.equal(housingRecord("09189126", "arrival")?.office, "Verwaltungsgemeinschaft Obing");
  const traunsteinKreis = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("09189"));
  assert.equal(traunsteinKreis.length, 35);
  for (const ags of traunsteinKreis) {
    for (const situation of ["arrival", "same", "other", "leave"] as const) {
      assert.equal(coverageStatus(ags, situation), "verified");
    }
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const berchtesgadenAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83471&behoerde=04442080510&gemeinde=567524516669";
  const ramsauAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=83486&behoerde=05663477688&gemeinde=601080070669";
  assert.equal(housingRecord("09172116", "arrival")?.office, "Markt Berchtesgaden");
  assert.equal(housingRecord("09172129", "arrival")?.office, "Gemeinde Ramsau b.Berchtesgaden");
  assert.equal(housingRecord("09172116", "arrival")?.sourceUrl, berchtesgadenAnmeldung);
  assert.equal(housingRecord("09172129", "arrival")?.sourceUrl, ramsauAnmeldung);
  assert.notEqual(housingRecord("09172116", "arrival")?.sourceUrl, housingRecord("09172129", "arrival")?.sourceUrl);
  const altoettingAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=84503&behoerde=07442409439&gemeinde=218413282672";
  const neuoettingAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=84524&behoerde=98664576450&gemeinde=302302167672";
  assert.equal(housingRecord("09171111", "arrival")?.office, "Stadt Altötting - Einwohnermeldeamt");
  assert.equal(housingRecord("09171125", "arrival")?.office, "Stadt Neuötting - Einwohnermeldeamt");
  assert.equal(housingRecord("09171111", "arrival")?.sourceUrl, altoettingAnmeldung);
  assert.equal(housingRecord("09171125", "arrival")?.sourceUrl, neuoettingAnmeldung);
  assert.notEqual(housingRecord("09171111", "arrival")?.sourceUrl, housingRecord("09171125", "arrival")?.sourceUrl);
  const oberdingOffice =
    "Verwaltungsgemeinschaft Oberding - Allgemeine Verwaltung, Öffentliche Sicherheit und Ordnung, Melde- und Passamt, Wahlen";
  assert.equal(housingRecord("09177116", "arrival")?.office, oberdingOffice);
  assert.equal(housingRecord("09177133", "arrival")?.office, oberdingOffice);
  assert.notEqual(housingRecord("09177116", "other")?.sourceUrl, housingRecord("09177133", "other")?.sourceUrl);
  assert.equal(housingRecord("09177116", "other")?.sourceUrl.includes("gemeinde=265302076674"), true);
  const eichstaettOffice = "Verwaltungsgemeinschaft Eichstätt";
  assert.equal(housingRecord("09176155", "arrival")?.office, eichstaettOffice);
  assert.equal(housingRecord("09176160", "arrival")?.office, eichstaettOffice);
  assert.notEqual(housingRecord("09176155", "other")?.sourceUrl, housingRecord("09176160", "other")?.sourceUrl);
  assert.equal(housingRecord("09176155", "other")?.sourceUrl.includes("gemeinde=258635456673"), true);
  assert.equal(housingRecord("09176123", "arrival")?.office, "Große Kreisstadt Eichstätt");
  const geisenfeldOffice = "Verwaltungsgemeinschaft Geisenfeld - Bürgerservice";
  assert.equal(housingRecord("09186116", "arrival")?.office, geisenfeldOffice);
  assert.equal(housingRecord("09186122", "arrival")?.office, geisenfeldOffice);
  assert.notEqual(housingRecord("09186116", "other")?.sourceUrl, housingRecord("09186122", "other")?.sourceUrl);
  const pfaffenhofenIlmAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=85276&behoerde=23442297463&gemeinde=610968773673";
  const pfaffenhofenIlmAbmeldung =
    "https://www.bayernportal.de/dokumente/leistung/846323559210?plz=85276&behoerde=23442297463&gemeinde=610968773673";
  assert.equal(housingRecord("09186143", "arrival")?.office, "Stadt Pfaffenhofen a.d.Ilm - Sachgebiet 1.1 - Ordnung, Bürgerbüro, Standesamt");
  assert.equal(housingRecord("09186143", "arrival")?.sourceUrl, pfaffenhofenIlmAnmeldung);
  assert.equal(housingRecord("09186143", "leave")?.sourceUrl, pfaffenhofenIlmAbmeldung);
  assert.notEqual(housingRecord("09186143", "arrival")?.sourceUrl, housingRecord("09174137", "arrival")?.sourceUrl);
  assert.notEqual(housingRecord("09186143", "leave")?.sourceUrl, housingRecord("09174137", "leave")?.sourceUrl);
  assert.equal(JSON.stringify(housingRecord("09174137", "leave")?.actions).includes("pfaffenhofen/rsp"), false);
  assert.equal(JSON.stringify(housingRecord("09186143", "leave")?.actions).includes("gemeinde=426413226673"), false);
  assert.equal(housingRecord("09185149", "arrival")?.office, "Große Kreisstadt Neuburg a.d.Donau");
  assert.equal(
    housingRecord("09185149", "arrival")?.sourceUrl,
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=86633&behoerde=93220053467&gemeinde=328968647676",
  );
  assert.equal(housingRecord("09161000", "arrival")?.office, "Bürgeramt Ingolstadt");
  assert.equal(housingRecord("09161000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(
    housingRecord("09161000", "same")?.actions.find((action) => action.key === "online")?.href,
    "https://wohnsitzanmeldung.gov.de/?b=1610000",
  );
  assert.equal(
    housingRecord("09161000", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/ingolstadt/bsp_abmeldung_ausland/",
  );
  assert.equal(JSON.stringify(housingRecord("09161000", "leave")?.actions).includes("nebenwohnung"), false);
  assert.equal(JSON.stringify(housingRecord("09161000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.notEqual(housingRecord("09161000", "arrival")?.sourceUrl, housingRecord("09161000", "leave")?.sourceUrl);
  const upperBavaria = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("091"));
  assert.equal(upperBavaria.length, 500);
  assert.equal(new Set(upperBavaria).size, 500);
  const register091 = new Set(upperBavaria);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("091"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = upperBavaria.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register091.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const lowerBavaria = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("092"));
  assert.equal(lowerBavaria.length, 258);
  assert.equal(new Set(lowerBavaria).size, 258);
  const register092 = new Set(lowerBavaria);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("092"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = lowerBavaria.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register092.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const upperPalatinate = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("093"));
  assert.equal(upperPalatinate.length, 226);
  assert.equal(new Set(upperPalatinate).size, 226);
  const register093 = new Set(upperPalatinate);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("093"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = upperPalatinate.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register093.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const upperFranconia = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("094"));
  assert.equal(upperFranconia.length, 214);
  assert.equal(new Set(upperFranconia).size, 214);
  const register094 = new Set(upperFranconia);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("094"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = upperFranconia.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register094.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const middleFranconia = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("095"));
  assert.equal(middleFranconia.length, 210);
  assert.equal(new Set(middleFranconia).size, 210);
  const register095 = new Set(middleFranconia);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("095"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = middleFranconia.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register095.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const lowerFranconia = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("096"));
  assert.equal(lowerFranconia.length, 308);
  assert.equal(new Set(lowerFranconia).size, 308);
  const register096 = new Set(lowerFranconia);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("096"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = lowerFranconia.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register096.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const hausenRhoen =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=97647&behoerde=69886183583&gemeinde=341412071698";
  const hausenMiltenberg =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=63840&behoerde=86663960583&gemeinde=909969130665";
  assert.equal(housingRecord("09673129", "arrival")?.office, "Verwaltungsgemeinschaft Fladungen - Bürgerbüro");
  assert.equal(housingRecord("09673129", "arrival")?.sourceUrl, hausenRhoen);
  assert.equal(housingRecord("09676128", "arrival")?.office, "Verwaltungsgemeinschaft Kleinwallstadt");
  assert.equal(housingRecord("09676128", "arrival")?.sourceUrl, hausenMiltenberg);
  assert.equal(JSON.stringify(housingRecord("09673129", "other")).includes("63840"), false);
  assert.equal(JSON.stringify(housingRecord("09676128", "other")).includes("97647"), false);
  assert.equal(housingRecord("09679136", "arrival")?.office, "Gemeinde Gerbrunn");
  assert.equal(housingRecord("09663000", "arrival")?.office, "Stadt Würzburg - Meldewesen");
  assert.equal(JSON.stringify(housingRecord("09679136", "other")).includes("97070"), false);
  assert.equal(JSON.stringify(housingRecord("09663000", "other")).includes("97218"), false);
  for (const ags of ["09661000", "09662000", "09663000"]) {
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const swabia = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith("097"));
  assert.equal(swabia.length, 340);
  assert.equal(new Set(swabia).size, 340);
  const register097 = new Set(swabia);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("097"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = swabia.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register097.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const bavaria = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[2] === "Bayern").map((parts) => parts[0] ?? "");
  assert.equal(bavaria.length, 2056);
  assert.equal(new Set(bavaria).size, 2056);
  const register09 = new Set(bavaria);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("09"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = bavaria.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register09.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const memmingen =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=87700&behoerde=74775971389&gemeinde=650968493679";
  const memmingerberg =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=87766&behoerde=07885917641&gemeinde=238190688680";
  assert.equal(housingRecord("09764000", "arrival")?.office, "Stadt Memmingen - 35 Bürgeramt (Einwohnermelde- und Passamt)");
  assert.equal(housingRecord("09764000", "arrival")?.sourceUrl, memmingen);
  assert.equal(housingRecord("09778171", "arrival")?.office, "Verwaltungsgemeinschaft Memmingerberg - Einwohnermeldeamt");
  assert.equal(housingRecord("09778171", "arrival")?.sourceUrl, memmingerberg);
  assert.equal(JSON.stringify(housingRecord("09764000", "other")).includes("87766"), false);
  assert.equal(JSON.stringify(housingRecord("09778171", "other")).includes("87700"), false);
  const neuUlm =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=89231&behoerde=20108987458&gemeinde=801078670699";
  assert.equal(housingRecord("09775135", "arrival")?.office, "Große Kreisstadt Neu-Ulm - Abteilung Bürgerdienste");
  assert.equal(housingRecord("09775135", "arrival")?.sourceUrl, neuUlm);
  const ulmArrival = "https://www.ulm.de/global/datenpool/dienstleistungen/wohnsitz-als-hauptwohnsitz-anmelden";
  const ulmSame = "https://www.ulm.de/global/datenpool/dienstleistungen/änderung-des-wohnsitzes-innerhalb-derselben-stadt-oder-gemeinde-melden";
  const ulmLeave = "https://www.ulm.de/global/datenpool/dienstleistungen/wohnsitz-abmelden";
  assert.equal(housingRecord("08421000", "arrival")?.office, "Melde- und Ausweiswesen");
  assert.equal(housingRecord("08421000", "other")?.sourceUrl, ulmArrival);
  assert.equal(housingRecord("08421000", "same")?.sourceUrl, ulmSame);
  assert.equal(housingRecord("08421000", "leave")?.sourceUrl, ulmLeave);
  assert.equal(housingRecord("09775135", "other")?.sourceUrl, neuUlm);
  assert.equal(moveOffice("08421000", "other")?.href, ulmArrival);
  assert.equal(moveOffice("09775135", "other")?.href, neuUlm);
  assert.equal(JSON.stringify(housingRecord("08421000", "other")).includes("bayernportal.de"), false);
  assert.equal(JSON.stringify(housingRecord("09775135", "other")).includes("ulm.de"), false);
  assert.notEqual(moveOffice("08421000", "other")?.href, moveOffice("09775135", "other")?.href);
  const tuebingen = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[0]?.startsWith("084") && parts[2] === "Baden-Württemberg").map((parts) => parts[0] ?? "");
  assert.equal(tuebingen.length, 254);
  assert.equal(new Set(tuebingen).size, 254);
  const register084 = new Set(tuebingen);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("084"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = tuebingen.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register084.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const illerSame = housingRecord("08425137", "same");
  const illerLeave = housingRecord("08425137", "leave");
  assert.equal(coverageStatus("08425137", "same"), "verified");
  assert.equal(illerSame?.office, "Bürgerbüro der Gemeinde Illerkirchberg");
  assert.equal(illerSame?.sourceUrl, "https://www.illerkirchberg.de/seite/577320/dienstleistungen.html");
  assert.equal(illerSame?.checked, "2026-12-19");
  assert.equal(moveOffice("08425137", "same")?.href, illerSame?.sourceUrl);
  assert.equal(moveOffice("08425137", "same")?.list, true);
  assert.notEqual(moveOffice("08425137", "same")?.href, illerLeave?.sourceUrl);
  assert.equal(illerSame?.actions.some((action) => action.key === "online" || action.kind === "online"), false);
  assert.equal(JSON.stringify(illerSame).includes("wohnsitzanmeldung"), false);
  assert.equal(JSON.stringify(illerSame).includes("leistungen/344"), false);
  assert.equal(PREVIEW_COPY.de.move.actions.list, "Dienstleistungsliste der Gemeinde öffnen");
  assert.equal(PREVIEW_COPY.sk.move.actions.list, "Otvoriť zoznam služieb obce");
  assert.equal(PREVIEW_COPY.en.move.actions.list, "Open the municipal service list");
  assert.equal(housingRecord("08425137", "arrival")?.office, "Gemeinde Illerkirchberg");
  assert.equal(housingRecord("08425137", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=89171&ags=08425137");
  assert.equal(housingRecord("08425137", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=89171&ags=08425137");
  assert.equal(illerLeave?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/344?plz=89171&ags=08425137");
  assert.equal(housingRecord("08425137", "arrival")?.actions.length, 1);
  assert.equal(housingRecord("08425137", "other")?.actions.length, 1);
  assert.equal(illerLeave?.actions.length, 1);
  const stuttgart = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[0]?.startsWith("081") && parts[2] === "Baden-Württemberg").map((parts) => parts[0] ?? "");
  assert.equal(stuttgart.length, 343);
  assert.equal(new Set(stuttgart).size, 343);
  const register081 = new Set(stuttgart);
  const open081 = { arrival: [] as string[], same: [] as string[], other: [] as string[], leave: [] as string[] };
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("081"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = stuttgart.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register081.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: open081[situation], foreign: [], duplicates: [] });
  }
  assert.equal(housingRecord("08111000", "arrival")?.office, "Bürgerbüros der Landeshauptstadt Stuttgart");
  assert.equal(housingRecord("08111000", "arrival")?.sourceUrl, "https://www.stuttgart.de/organigramm/leistungen/wohnsitz-anmelden-als-hauptwohnsitz");
  assert.equal(housingRecord("08111000", "same")?.sourceUrl, "https://www.stuttgart.de/organigramm/leistungen/wohnsitz-ummelden-innerhalb-von-stuttgart");
  assert.equal(housingRecord("08111000", "leave")?.sourceUrl, "https://www.stuttgart.de/organigramm/leistungen/wohnsitz-abmelden");
  assert.equal(housingRecord("08111000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("08121000", "arrival")?.office, "Bürgerämter der Stadt Heilbronn");
  assert.equal(housingRecord("08121000", "same")?.sourceUrl, "https://www.heilbronn.de/rathaus/buergerservice-a-z/inhalt/ummeldung-bei-umzug-innerhalb-der-stadt.html");
  assert.equal(housingRecord("08125065", "arrival")?.office, "Bürgerbüro [Stadt Neckarsulm]");
  assert.equal(housingRecord("08125065", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=74172&ags=08125065");
  assert.equal(housingRecord("08125065", "same")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/884?plz=74172&ags=08125065");
  assert.equal(housingRecord("08125065", "leave")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/344?plz=74172&ags=08125065");
  assert.equal(housingRecord("08121000", "other")?.sourceUrl, "https://www.heilbronn.de/rathaus/buergerservice-a-z/inhalt/anmeldung-bei-zuzug.html");
  assert.notEqual(moveOffice("08121000", "other")?.href, moveOffice("08125065", "other")?.href);
  assert.notEqual(moveOffice("08125065", "other")?.href, moveOffice("08121000", "other")?.href);
  assert.equal(JSON.stringify(housingRecord("08121000", "other")).includes("08125065"), false);
  assert.equal(JSON.stringify(housingRecord("08125065", "other")).includes("heilbronn.de"), false);
  assert.equal(coverageStatus("08126069", "same"), "verified");
  assert.equal(housingRecord("08126069", "same")?.office, "Einwohnermeldeamt [Gemeinde Pfedelbach]");
  assert.equal(housingRecord("08126069", "same")?.sourceUrl, "https://www.pfedelbach.de/gemeinde-pfedelbach/neuigkeiten/aktuelles/1383/online-terminvereinbarung");
  assert.equal(moveOffice("08126069", "same")?.href, housingRecord("08126069", "same")?.sourceUrl);
  assert.equal(moveOffice("08126069", "same")?.listNote, "pfedelbachSame");
  assert.equal(housingRecord("08126069", "same")?.actions.some((action) => action.key === "appointment" && action.href === "https://terraver.de/buchungsportal/pfedelbach"), true);
  assert.equal(housingRecord("08126069", "same")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("08126069", "arrival")?.office, "Bürgerservice [Gemeinde Pfedelbach]");
  assert.equal(housingRecord("08126069", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/6014395?plz=74629&ags=08126069");
  assert.equal(housingRecord("08126069", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/6014395?plz=74629&ags=08126069");
  assert.equal(housingRecord("08126069", "leave")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/6015341?plz=74629&ags=08126069");
  assert.equal(housingRecord("08126069", "arrival")?.actions.length, 1);
  assert.equal(housingRecord("08126069", "other")?.actions.length, 1);
  assert.equal(housingRecord("08126069", "leave")?.actions.length, 1);
  assert.equal(PREVIEW_COPY.de.move.actions.pfedelbachSame, "Informationen zum Termin öffnen");
  assert.equal(PREVIEW_COPY.sk.move.actions.pfedelbachSame, "Otvoriť informácie o termíne");
  assert.equal(PREVIEW_COPY.en.move.actions.pfedelbachSame, "Open the appointment information");
  assert.equal(coverageStatus("08125066", "same"), "verified");
  assert.equal(housingRecord("08125066", "same")?.office, "Einwohnermeldeamt [Gemeinde Neckarwestheim]");
  assert.equal(housingRecord("08125066", "same")?.sourceUrl, "https://service.neckarwestheim.de/online-dienste/lebenslagen/sbw-5001434/checkliste-zum-umzug");
  assert.equal(moveOffice("08125066", "same")?.href, housingRecord("08125066", "same")?.sourceUrl);
  assert.equal(moveOffice("08125066", "same")?.listNote, "neckarwestheimSame");
  assert.equal(housingRecord("08125066", "same")?.actions.length, 1);
  assert.equal(JSON.stringify(housingRecord("08125066", "same")).includes("Gewerbeummeldung"), false);
  assert.equal(JSON.stringify(housingRecord("08125066", "same")).includes("Fahrzeug"), false);
  assert.equal(housingRecord("08125066", "arrival")?.office, "Einwohnermeldeamt [Gemeinde Neckarwestheim]");
  assert.equal(housingRecord("08125066", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=74382&ags=08125066");
  assert.equal(housingRecord("08125066", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=74382&ags=08125066");
  assert.equal(housingRecord("08125066", "leave")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/344?plz=74382&ags=08125066");
  assert.equal(housingRecord("08125066", "arrival")?.actions.length, 1);
  assert.equal(housingRecord("08125066", "other")?.actions.length, 1);
  assert.equal(housingRecord("08125066", "leave")?.actions.length, 1);
  assert.notEqual(moveOffice("08125066", "same")?.href, moveOffice("08125065", "same")?.href);
  assert.equal(PREVIEW_COPY.de.move.actions.neckarwestheimSame, "Gemeinde-Checkliste zum Umzug öffnen");
  assert.equal(PREVIEW_COPY.sk.move.actions.neckarwestheimSame, "Otvoriť obecný návod na sťahovanie");
  assert.equal(PREVIEW_COPY.en.move.actions.neckarwestheimSame, "Open the municipal moving checklist");
  assert.equal(coverageStatus("08118070", "leave"), "verified");
  assert.equal(housingRecord("08118070", "leave")?.office, "Bürgerdienste & Ordnung [Stadt Steinheim an der Murr]");
  assert.equal(housingRecord("08118070", "leave")?.sourceUrl, "https://www.stadt-steinheim.de/rathaus-politik/buergerservice/online-terminvereinbarung");
  assert.equal(moveOffice("08118070", "leave")?.href, housingRecord("08118070", "leave")?.sourceUrl);
  assert.equal(moveOffice("08118070", "leave")?.listNote, "steinheimLeave");
  assert.equal(housingRecord("08118070", "leave")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("08118070", "leave")).includes("32839"), false);
  assert.equal(JSON.stringify(housingRecord("08118070", "leave")).includes("Albuch"), false);
  assert.equal(housingRecord("08118070", "arrival")?.office, "Bürgerdienste & Ordnung [Stadt Steinheim an der Murr]");
  assert.equal(housingRecord("08118070", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/6020109?plz=71711&ags=08118070");
  assert.equal(housingRecord("08118070", "same")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/884?plz=71711&ags=08118070");
  assert.equal(housingRecord("08118070", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/6020109?plz=71711&ags=08118070");
  assert.equal(housingRecord("08118070", "arrival")?.actions.length, 1);
  assert.equal(housingRecord("08118070", "same")?.actions.length, 1);
  assert.equal(housingRecord("08118070", "other")?.actions.length, 1);
  assert.notEqual(housingRecord("08118070", "leave")?.sourceUrl, housingRecord("08135032", "leave")?.sourceUrl);
  assert.equal(PREVIEW_COPY.de.move.actions.steinheimLeave, "Terminvereinbarung der Stadt öffnen");
  assert.equal(PREVIEW_COPY.sk.move.actions.steinheimLeave, "Otvoriť mestskú stránku na rezerváciu termínu");
  assert.equal(PREVIEW_COPY.en.move.actions.steinheimLeave, "Open the city appointment page");
  const karlsruhe = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[0]?.startsWith("082") && parts[2] === "Baden-Württemberg").map((parts) => parts[0] ?? "");
  assert.equal(karlsruhe.length, 210);
  assert.equal(new Set(karlsruhe).size, 210);
  const register082 = new Set(karlsruhe);
  const open082 = { arrival: [] as string[], same: [] as string[], other: [] as string[], leave: [] as string[] };
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("082"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = karlsruhe.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register082.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: open082[situation], foreign: [], duplicates: [] });
  }
  assert.equal(housingRecord("08212000", "arrival")?.office, "Bürgerbüros der Stadt Karlsruhe");
  assert.equal(housingRecord("08212000", "arrival")?.sourceUrl, "https://www1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6021869");
  assert.equal(housingRecord("08212000", "same")?.sourceUrl, "https://www1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6002497");
  assert.equal(housingRecord("08212000", "other")?.sourceUrl, "https://www1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6021869");
  assert.equal(housingRecord("08212000", "leave")?.sourceUrl, "https://www1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6000882");
  assert.equal(housingRecord("08212000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("08215017", "arrival")?.office, "Bürgerbüro (Ordnungs- und Sozialamt) [Stadt Ettlingen]");
  assert.equal(housingRecord("08215017", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=76275&ags=08215017");
  assert.equal(housingRecord("08215017", "same")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/884?plz=76275&ags=08215017");
  assert.equal(housingRecord("08215017", "other")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=76275&ags=08215017");
  assert.equal(housingRecord("08215017", "leave")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/344?plz=76275&ags=08215017");
  assert.notEqual(moveOffice("08212000", "other")?.href, moveOffice("08215017", "other")?.href);
  assert.notEqual(moveOffice("08215017", "other")?.href, moveOffice("08212000", "other")?.href);
  assert.equal(JSON.stringify(housingRecord("08212000", "other")).includes("08215017"), false);
  assert.equal(JSON.stringify(housingRecord("08215017", "other")).includes("karlsruhe.de"), false);
  assert.equal(housingRecord("08215046", "arrival")?.office, "Pass- und Meldewesen [Gemeinde Malsch (Landkreis Karlsruhe)]");
  assert.equal(housingRecord("08226046", "arrival")?.office, "Einwohnermeldeamt [Gemeinde Malsch (Landkreis Rhein-Neckar-Kreis)]");
  assert.notEqual(housingRecord("08215046", "arrival")?.sourceUrl, housingRecord("08226046", "arrival")?.sourceUrl);
  assert.equal(housingRecord("08211000", "arrival")?.sourceUrl, "https://www.baden-baden.de/-/dienstleistungen/wohnsitz-als-hauptwohnsitz-anmelden/vbid112");
  assert.equal(housingRecord("08211000", "same")?.sourceUrl, "https://www.baden-baden.de/-/dienstleistungen/aenderung-des-wohnsitzes-innerhalb-derselben-stadt-oder-gemeinde-melden/vbid884");
  assert.equal(housingRecord("08211000", "leave")?.sourceUrl, "https://www.baden-baden.de/-/dienstleistungen/wohnsitz-abmelden/vbid344");
  assert.equal(housingRecord("08221000", "arrival")?.sourceUrl, "https://www.heidelberg.de/,Lde_DE/-/Verfahrensbeschreibung/wohnsitz-anmelden/vbid6020109");
  assert.equal(housingRecord("08221000", "same")?.sourceUrl, "https://www.heidelberg.de/-/Verfahrensbeschreibung/aenderung-des-wohnsitzes-innerhalb-derselben-stadt-oder-gemeinde-melden/vbid884");
  assert.equal(housingRecord("08221000", "leave")?.office, "Bürgeramt Mitte (Bahnstadt, Bergheim, Südstadt, Weststadt) [Stadt Heidelberg]");
  assert.equal(housingRecord("08221000", "leave")?.sourceUrl, "https://www.heidelberg.de/,Lde_DE/-/Verfahrensbeschreibung/wohnsitz-abmelden/vbid344");
  assert.equal(housingRecord("08221000", "leave")?.actions.some((action) => action.key === "appointment"), false);
  assert.equal(housingRecord("08222000", "arrival")?.sourceUrl, "https://www.mannheim.de/de/service-bieten/buergerdienste/buergerservice/dienstleistungen/meldeangelegenheiten/an-und-ummeldung-eines-wohnsitzes");
  assert.equal(housingRecord("08222000", "same")?.sourceUrl, "https://www.mannheim.de/de/service-bieten/buergerdienste/buergerservice/dienstleistungen/meldeangelegenheiten/an-und-ummeldung-eines-wohnsitzes");
  assert.equal(housingRecord("08222000", "leave")?.sourceUrl, "https://www.mannheim.de/de/service-bieten/buergerdienste/buergerservice/dienstleistungen/meldeangelegenheiten/abmeldung-eines-wohnsitzes");
  assert.equal(housingRecord("08231000", "arrival")?.sourceUrl, "https://www.pforzheim.de/buerger/buergerservice/info/service-bw/leistungen/show/6020109-wohnsitz-anmelden.html");
  assert.equal(housingRecord("08231000", "same")?.sourceUrl, "https://www.pforzheim.de/buerger/buergerservice/info/service-bw/leistungen/show/884-aenderung-des-wohnsitzes-innerhalb-derselben-stadt-oder-gemeinde-melden.html");
  assert.equal(housingRecord("08231000", "leave")?.sourceUrl, "https://www.pforzheim.de/buerger/buergerservice/info/service-bw/leistungen/show/344-wohnsitz-abmelden.html");
  assert.equal(coverageStatus("08225115", "arrival"), "verified");
  assert.equal(coverageStatus("08225115", "same"), "verified");
  assert.equal(coverageStatus("08225115", "other"), "verified");
  assert.equal(coverageStatus("08225115", "leave"), "verified");
  assert.equal(housingRecord("08225115", "leave")?.office, "Pass- und Meldeamt [Gemeinde Schefflenz]");
  assert.equal(housingRecord("08225115", "leave")?.sourceUrl, "https://www.service-bw.de/zufi/organisationseinheiten/6004424?plz=74850&ags=08225115");
  assert.equal(moveOffice("08225115", "leave")?.href, housingRecord("08225115", "leave")?.sourceUrl);
  assert.equal(moveOffice("08225115", "leave")?.listNote, "schefflenzLeave");
  assert.equal(housingRecord("08225115", "leave")?.actions.length, 1);
  assert.equal(housingRecord("08225115", "leave")?.actions.some((action) => action.key === "online" || action.key === "appointment"), false);
  assert.notEqual(housingRecord("08225115", "leave")?.sourceUrl, housingRecord("08225115", "arrival")?.sourceUrl);
  assert.notEqual(housingRecord("08225115", "leave")?.sourceUrl, housingRecord("08225115", "same")?.sourceUrl);
  assert.equal(housingRecord("08225115", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=74850&ags=08225115");
  assert.equal(housingRecord("08225115", "same")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/884?plz=74850&ags=08225115");
  assert.equal(housingRecord("08225115", "arrival")?.actions.length, 1);
  assert.equal(housingRecord("08225115", "same")?.actions.length, 1);
  assert.equal(housingRecord("08225115", "other")?.actions.length, 1);
  assert.equal(PREVIEW_COPY.de.move.actions.schefflenzLeave, "Kontakt der Meldebehörde öffnen");
  assert.equal(PREVIEW_COPY.sk.move.actions.schefflenzLeave, "Otvoriť kontakt na ohlasovňu pobytu");
  assert.equal(PREVIEW_COPY.en.move.actions.schefflenzLeave, "Open the registration office contact");
  assert.equal(PREVIEW_COPY.de.move.schefflenzLeaveNote.includes("keine elektronische Abmeldung"), true);
  const freiburgRegion = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[0]?.startsWith("083") && parts[2] === "Baden-Württemberg").map((parts) => parts[0] ?? "");
  assert.equal(freiburgRegion.length, 294);
  assert.equal(new Set(freiburgRegion).size, 294);
  const register083 = new Set(freiburgRegion);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("083"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = freiburgRegion.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register083.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  const badenWuerttemberg = MUNICIPALITY_LINES.map((line) => line.split("\t")).filter((parts) => parts[0]?.startsWith("08") && parts[2] === "Baden-Württemberg").map((parts) => parts[0] ?? "");
  assert.equal(badenWuerttemberg.length, 1101);
  assert.equal(new Set(badenWuerttemberg).size, 1101);
  const register08 = new Set(badenWuerttemberg);
  for (const situation of HOUSING_SITUATIONS) {
    const verified = HOUSING_RECORDS.filter(
      (record) => record.situation === situation && record.status === "verified" && record.ags.startsWith("08"),
    ).map((record) => record.ags);
    const verifiedSet = new Set(verified);
    const missing = badenWuerttemberg.filter((ags) => !verifiedSet.has(ags));
    const foreign = [...verifiedSet].filter((ags) => !register08.has(ags));
    const duplicates = verified.filter((ags, index) => verified.indexOf(ags) !== index);
    assert.deepEqual({ situation, missing, foreign, duplicates }, { situation, missing: [], foreign: [], duplicates: [] });
  }
  assert.equal(housingRecord("08311000", "arrival")?.office, "Freiburg - Meldewesen");
  assert.equal(housingRecord("08311000", "arrival")?.sourceUrl, "https://www.freiburg.de/pb/-/205332/wohnsitz-als-hauptwohnsitz-anmelden/vbid6025433");
  assert.equal(housingRecord("08311000", "same")?.sourceUrl, "https://www.freiburg.de/pb/-/205332/wohnsitz-anmelden/vbid6020109");
  assert.equal(housingRecord("08311000", "leave")?.sourceUrl, "https://www.freiburg.de/pb/-/205332/wohnung-abmelden/vbid3225");
  assert.equal(housingRecord("08311000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("08315064", "arrival")?.office, "Fachbereich 2 Bürgerservice / Bürgerbüro [Gemeinde Kirchzarten]");
  assert.equal(housingRecord("08315064", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=79199&ags=08315064");
  assert.notEqual(moveOffice("08311000", "other")?.href, moveOffice("08315064", "other")?.href);
  assert.equal(housingRecord("08336004", "arrival")?.office, "Bürgerservice [Gemeindeverwaltungsverband Schönau im Schwarzwald]");
  assert.equal(housingRecord("08336004", "same")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/884?plz=79677&ags=08336004");
  assert.equal(housingRecord("08315048", "leave")?.sourceUrl, "https://www.hartheim.de/pb/-/8379/wohnsitz-abmelden/vbid6016255");
  assert.equal(housingRecord("08326027", "leave")?.sourceUrl, "https://www.huefingen.de/leistung/Wohnsitz-abmelden-service4337");
  assert.equal(housingRecord("08326027", "arrival")?.sourceUrl, "https://www.service-bw.de/zufi/leistungen/112?plz=78183&ags=08326027");
  assert.equal(PREVIEW_COPY.de.move.steinheimLeaveNote.includes("elektronische Abmeldung"), true);
  assert.equal(PREVIEW_COPY.sk.move.pfedelbachSameNote.includes("nie povinný"), true);
  assert.equal(moveOffice("08116077", "leave")?.list, true);
  assert.equal(moveOffice("08117007", "leave")?.list, true);
  for (const ags of ["09761000", "09762000", "09763000", "09764000"]) {
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  assert.equal(HOUSING_RECORDS.filter((record) => record.ags === "09571218").length, 4);
  assert.equal(housingRecord("09571218", "arrival")?.office, "Verwaltungsgemeinschaft Wilburgstetten – Bürgerbüro");
  assert.equal(housingRecord("09571218", "arrival")?.sourceUrl.includes("/365/"), true);
  assert.equal(housingRecord("09571218", "leave")?.sourceUrl.includes("/12466/"), true);
  assert.equal(housingRecord("09571224", "arrival")?.office, "Verwaltungsgemeinschaft Wilburgstetten - Bürgerbüro");
  assert.equal(
    housingRecord("09571224", "arrival")?.sourceUrl,
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=91634&behoerde=09329768769&gemeinde=902412694684",
  );
  assert.equal(JSON.stringify(housingRecord("09571218", "other")).includes("91634"), false);
  assert.equal(JSON.stringify(housingRecord("09571224", "other")).includes("weiltingen.de"), false);
  const roettenbachErlangen =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=91341&behoerde=98218968701&gemeinde=392412764683";
  const roettenbachRoth =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=91187&behoerde=14996745702&gemeinde=704523907682";
  assert.equal(housingRecord("09572149", "other")?.sourceUrl, roettenbachErlangen);
  assert.equal(housingRecord("09576141", "other")?.sourceUrl, roettenbachRoth);
  assert.equal(JSON.stringify(housingRecord("09572149", "other")).includes("91187"), false);
  assert.equal(JSON.stringify(housingRecord("09576141", "other")).includes("91341"), false);
  const schwaig =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=90571&behoerde=24330013716&gemeinde=865635057681";
  const nuernberg =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=90403&behoerde=40553755388&gemeinde=6063439844249";
  assert.equal(housingRecord("09574156", "arrival")?.office, "Gemeinde Schwaig b.Nürnberg - Ordnungs- und Einwohnermeldeamt");
  assert.equal(housingRecord("09574156", "arrival")?.sourceUrl, schwaig);
  assert.equal(housingRecord("09564000", "arrival")?.office, "Stadt Nürnberg");
  assert.equal(housingRecord("09564000", "arrival")?.sourceUrl, nuernberg);
  assert.equal(housingRecord("09564000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.notEqual(housingRecord("09564000", "arrival")?.sourceUrl, housingRecord("09564000", "leave")?.sourceUrl);
  assert.equal(JSON.stringify(housingRecord("09574156", "other")).includes("90403"), false);
  assert.equal(JSON.stringify(housingRecord("09564000", "other")).includes("90571"), false);
  const neustadtAisch =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=91413&behoerde=79108924471&gemeinde=694412750683";
  assert.equal(housingRecord("09575153", "arrival")?.office, "Stadt Neustadt a.d.Aisch - 31 - Bürgerservice, Wahlen und Soziales");
  assert.equal(housingRecord("09575153", "arrival")?.sourceUrl, neustadtAisch);
  assert.equal(JSON.stringify(housingRecord("09575153", "other")).includes("96465"), false);
  assert.equal(JSON.stringify(housingRecord("09575153", "other")).includes("92660"), false);
  for (const ags of ["09561000", "09562000", "09563000", "09565000"]) {
    assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
    assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
    assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
  }
  const neustadtCoburg =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=96465&behoerde=11331154470&gemeinde=405301096695";
  const neustadtWaldnaab =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=92660&behoerde=21442311460&gemeinde=3610523865-68";
  assert.equal(housingRecord("09473151", "arrival")?.office, "Große Kreisstadt Neustadt b.Coburg - Einwohnermeldeamt");
  assert.equal(housingRecord("09473151", "arrival")?.sourceUrl, neustadtCoburg);
  assert.equal(housingRecord("09374139", "arrival")?.office, "Stadt Neustadt a.d.Waldnaab");
  assert.equal(housingRecord("09374139", "arrival")?.sourceUrl, neustadtWaldnaab);
  assert.notEqual(neustadtCoburg, neustadtWaldnaab);
  assert.equal(JSON.stringify(housingRecord("09473151", "other")).includes("92660"), false);
  assert.equal(JSON.stringify(housingRecord("09473151", "other")).includes("91413"), false);
  assert.equal(JSON.stringify(housingRecord("09374139", "other")).includes("96465"), false);
  assert.equal(JSON.stringify(housingRecord("09374139", "other")).includes("91413"), false);
  const trostauOffice = "Verwaltungsgemeinschaft Tröstau";
  assert.equal(housingRecord("09479138", "arrival")?.office, trostauOffice);
  assert.equal(housingRecord("09479161", "arrival")?.office, trostauOffice);
  assert.notEqual(housingRecord("09479138", "other")?.sourceUrl, housingRecord("09479161", "other")?.sourceUrl);
  assert.equal(housingRecord("09461000", "arrival")?.office, "Stadt Bamberg - Sachgebiet Einwohnerwesen");
  assert.equal(housingRecord("09461000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09461000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.equal(housingRecord("09462000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(
    housingRecord("09462000", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/bayreuth/bsp_abmeldung_ausland/",
  );
  assert.equal(housingRecord("09463000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09463000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.equal(housingRecord("09464000", "arrival")?.office, "Einwohnermeldeamt");
  assert.equal(housingRecord("09464000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.notEqual(housingRecord("09464000", "arrival")?.sourceUrl, housingRecord("09464000", "leave")?.sourceUrl);
  const neumarktOffice = "Verwaltungsgemeinschaft Neumarkt i.d.OPf.";
  const neumarktAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=92318&behoerde=91886729465&gemeinde=2472105750251";
  const neumarktSanktVeitAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=84494&behoerde=17442339454&gemeinde=134524397672";
  assert.equal(housingRecord("09373147", "arrival")?.office, "Große Kreisstadt Neumarkt i.d.OPf. - Einwohnermeldeamt");
  assert.equal(housingRecord("09373147", "arrival")?.sourceUrl, neumarktAnmeldung);
  assert.equal(housingRecord("09183129", "arrival")?.sourceUrl, neumarktSanktVeitAnmeldung);
  assert.notEqual(neumarktAnmeldung, neumarktSanktVeitAnmeldung);
  assert.equal(JSON.stringify(housingRecord("09373147", "other")).includes("84494"), false);
  assert.equal(JSON.stringify(housingRecord("09183129", "other")).includes("92318"), false);
  assert.equal(housingRecord("09373114", "arrival")?.office, neumarktOffice);
  assert.equal(housingRecord("09373153", "arrival")?.office, neumarktOffice);
  assert.notEqual(housingRecord("09373114", "other")?.sourceUrl, housingRecord("09373153", "other")?.sourceUrl);
  assert.equal(housingRecord("09361000", "arrival")?.office, "Stadt Amberg - Bürgerbüro");
  assert.equal(housingRecord("09361000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09361000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.equal(
    housingRecord("09361000", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://serviceportal.komuna.net/ambergst/rsp/abmeldunginsausland/start",
  );
  assert.equal(housingRecord("09363000", "arrival")?.office, "Stadt Weiden i.d.OPf. - Einwohnermelde- und Passwesen");
  assert.equal(housingRecord("09363000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09363000", "leave")?.actions).includes("abmeldungnew"), false);
  assert.equal(JSON.stringify(housingRecord("09363000", "same")?.actions).includes("anmeldungnew"), false);
  assert.equal(housingRecord("09362000", "arrival")?.office, "Stadt Regensburg");
  assert.equal(housingRecord("09362000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("09362000", "leave")?.office, "Bürgerzentrum, Abteilung Einwohnerwesen und Wahlen");
  assert.equal(housingRecord("09362000", "leave")?.actions.some((action) => action.key === "online"), false);
  assert.notEqual(housingRecord("09362000", "arrival")?.sourceUrl, housingRecord("09362000", "leave")?.sourceUrl);
  const lallingOffice = "Verwaltungsgemeinschaft Lalling";
  assert.equal(housingRecord("09271123", "arrival")?.office, lallingOffice);
  assert.equal(housingRecord("09271130", "arrival")?.office, lallingOffice);
  assert.notEqual(housingRecord("09271123", "other")?.sourceUrl, housingRecord("09271130", "other")?.sourceUrl);
  assert.equal(housingRecord("09262000", "arrival")?.office, "Meldeamt / Bürgerbüro");
  assert.equal(housingRecord("09262000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09262000", "leave")?.actions).includes("nebenwohnung"), false);
  assert.equal(JSON.stringify(housingRecord("09262000", "leave")?.actions).includes("arbeitsgelegenheiten"), false);
  assert.equal(housingRecord("09263000", "arrival")?.office, "Einwohnermeldeamt");
  assert.equal(housingRecord("09263000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.equal(
    housingRecord("09263000", "leave")?.actions.find((action) => action.key === "online")?.href,
    "https://www.buergerservice-portal.de/bayern/straubing/bsp_abmeldung_ausland/",
  );
  const langquaidOffice = "Verwaltungsgemeinschaft Langquaid";
  assert.equal(housingRecord("09273127", "arrival")?.office, langquaidOffice);
  assert.equal(housingRecord("09273141", "arrival")?.office, langquaidOffice);
  assert.notEqual(housingRecord("09273127", "other")?.sourceUrl, housingRecord("09273141", "other")?.sourceUrl);
  assert.equal(housingRecord("09273127", "other")?.sourceUrl.includes("gemeinde=809080014670"), true);
  const altdorfAnmeldung =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=84032&behoerde=60219934493&gemeinde=490302251670";
  assert.equal(housingRecord("09274113", "arrival")?.office, "Markt Altdorf");
  assert.equal(housingRecord("09274113", "arrival")?.sourceUrl, altdorfAnmeldung);
  assert.equal(housingRecord("09261000", "arrival")?.office, "Bürgerbüro im Einwohner- und Standesamt, Ausländerangelegenheiten");
  assert.equal(housingRecord("09261000", "arrival")?.sourceUrl, "https://landshut.de/leben/buergerbuero/meldewesen");
  assert.equal(housingRecord("09261000", "arrival")?.actions.some((action) => action.key === "online"), false);
  assert.notEqual(housingRecord("09274113", "arrival")?.sourceUrl, housingRecord("09261000", "arrival")?.sourceUrl);
  assert.equal(JSON.stringify(housingRecord("09261000", "leave")?.actions).includes("nebenwohnung"), false);
  assert.equal(JSON.stringify(housingRecord("09261000", "leave")?.actions).includes("abmeldungnew"), false);
  const simbachMarkt =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=94436&behoerde=77996654721&gemeinde=110190184691";
  const simbachInn =
    "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=84359&behoerde=57664513464&gemeinde=597635533671";
  assert.equal(housingRecord("09279135", "other")?.office, "Markt Simbach - Einwohnermeldeamt");
  assert.equal(housingRecord("09279135", "other")?.sourceUrl, simbachMarkt);
  assert.equal(housingRecord("09277145", "other")?.office, "Stadt Simbach a.Inn");
  assert.equal(housingRecord("09277145", "other")?.sourceUrl, simbachInn);
  assert.notEqual(simbachMarkt, simbachInn);
  assert.equal(JSON.stringify(housingRecord("09279135", "other")).includes("84359"), false);
  assert.equal(JSON.stringify(housingRecord("09277145", "other")).includes("94436"), false);
  for (const prefix of ["09172", "09171", "09183", "09177", "09178", "09176", "09185", "09186", "09273", "09274", "09279", "09277", "09271", "09272", "09275", "09276", "09278", "09371", "09372", "09373", "09374", "09375", "09376", "09377", "09471", "09472", "09473", "09474", "09475", "09476", "09477", "09478", "09479", "09571", "09572", "09573", "09574", "09575", "09576", "09577", "09671", "09672", "09673", "09674", "09675", "09676", "09677", "09678", "09679", "09771", "09772", "09773", "09774", "09775", "09776", "09777", "09778", "09779", "09780"]) {
    const district = MUNICIPALITY_LINES.map((line) => line.split("\t")[0] ?? "").filter((ags) => ags.startsWith(prefix));
    assert.equal(
      district.length,
      {
        "09172": 15,
        "09171": 24,
        "09183": 31,
        "09177": 26,
        "09178": 24,
        "09176": 30,
        "09185": 18,
        "09186": 19,
        "09273": 24,
        "09274": 35,
        "09279": 15,
        "09277": 31,
        "09271": 26,
        "09272": 25,
        "09275": 38,
        "09276": 24,
        "09278": 37,
        "09371": 27,
        "09372": 39,
        "09373": 19,
        "09374": 38,
        "09375": 41,
        "09376": 33,
        "09377": 26,
        "09471": 36,
        "09472": 33,
        "09473": 17,
        "09474": 29,
        "09475": 27,
        "09476": 18,
        "09477": 22,
        "09478": 11,
        "09479": 17,
        "09571": 58,
        "09572": 25,
        "09573": 14,
        "09574": 27,
        "09575": 38,
        "09576": 16,
        "09577": 27,
        "09671": 32,
        "09672": 26,
        "09673": 37,
        "09674": 26,
        "09675": 31,
        "09676": 32,
        "09677": 40,
        "09678": 29,
        "09679": 52,
        "09771": 24,
        "09772": 46,
        "09773": 27,
        "09774": 34,
        "09775": 17,
        "09776": 19,
        "09777": 45,
        "09778": 52,
        "09779": 44,
        "09780": 28,
      }[prefix],
    );
    for (const ags of district) {
      for (const situation of ["arrival", "same", "other", "leave"] as const) {
        assert.equal(coverageStatus(ags, situation), "verified");
      }
      assert.equal(housingRecord(ags, "arrival")?.actions.some((action) => action.key === "online"), false);
      assert.notEqual(housingRecord(ags, "arrival")?.sourceUrl, housingRecord(ags, "leave")?.sourceUrl);
      assert.equal(JSON.stringify(housingRecord(ags, "leave")?.actions).includes("abmeldungnew"), false);
    }
  }
  assert.equal(housingRecord("09174136", "leave")?.actions.some((action) => action.key === "online"), false);
  assert.equal(housingRecord("09174141", "leave")?.actions.some((action) => action.key === "online"), false);
  assert.equal(JSON.stringify(housingRecord("09174150", "arrival")).includes("Finsing"), false);
  assert.equal(housingRecord("09184112", "arrival")?.sourceUrl, "https://www.bayernportal.de/dokumente/leistung/8444082781?plz=85609&behoerde=31331014500&gemeinde=533746508674");
  assert.equal(JSON.stringify(housingRecord("09184112", "arrival")).includes("wohnsitzanmeldung.gov.de"), false);
  assert.equal(JSON.stringify(housingRecord("09184112", "arrival")).includes("846323559210"), false);
  assert.equal(moveOffice("09184112", "same")?.href, housingRecord("09184112", "arrival")?.sourceUrl);
  assert.equal(moveOffice("09184112", "same")?.extras.some((extra) => extra.href.includes("wohnsitzanmeldung.gov.de")), true);
  assert.notEqual(moveOffice("09184112", "other")?.href, moveOffice("09184113", "other")?.href);
  assert.equal(moveOffice("09184113", "other")?.officeName, "Gemeinde Baierbrunn");
  assert.equal(moveOffice("09184112", "leave")?.officeName.includes("Aschheim"), true);
  assert.equal(JSON.stringify(moveOffice("09184112", "leave")).includes("8444082781"), false);
  assert.equal(JSON.stringify(moveOffice("09184112", "leave")).includes("form.71407"), false);
  assert.equal(JSON.stringify(moveOffice("09184112", "leave")).includes("wohnsitzanmeldung.gov.de"), false);
  assert.equal(JSON.stringify(moveOffice("09184112", "other")).includes("stadt.muenchen.de"), false);
  assert.equal(JSON.stringify(moveOffice("09162000", "leave")).includes("bayernportal.de"), false);
  const outside = MUNICIPALITY_LINES.map((line) => line.split("\t")).find(
    (parts) =>
      parts[2] === "Bayern" &&
      !parts[0].startsWith("09184") &&
      !parts[0].startsWith("09175") &&
      !parts[0].startsWith("09174") &&
      !parts[0].startsWith("09179") &&
      !parts[0].startsWith("09188") &&
      !parts[0].startsWith("09181") &&
      !parts[0].startsWith("09190") &&
      !parts[0].startsWith("09180") &&
      !parts[0].startsWith("09173") &&
      !parts[0].startsWith("09182") &&
      !parts[0].startsWith("09187") &&
      !parts[0].startsWith("09189") &&
      !parts[0].startsWith("09172") &&
      !parts[0].startsWith("09171") &&
      !parts[0].startsWith("09183") &&
      !parts[0].startsWith("09177") &&
      !parts[0].startsWith("09178") &&
      !parts[0].startsWith("09176") &&
      !parts[0].startsWith("09185") &&
      !parts[0].startsWith("09186") &&
      parts[0] !== "09162000" &&
      parts[0] !== "09163000" &&
      parts[0] !== "09161000" &&
      !parts[0].startsWith("09273") &&
      !parts[0].startsWith("09274") &&
      !parts[0].startsWith("09279") &&
      !parts[0].startsWith("09277") &&
      parts[0] !== "09261000" &&
      !parts[0].startsWith("09271") &&
      !parts[0].startsWith("09272") &&
      !parts[0].startsWith("09275") &&
      !parts[0].startsWith("09276") &&
      !parts[0].startsWith("09278") &&
      parts[0] !== "09262000" &&
      parts[0] !== "09263000" &&
      !parts[0].startsWith("09371") &&
      !parts[0].startsWith("09372") &&
      !parts[0].startsWith("09373") &&
      !parts[0].startsWith("09374") &&
      !parts[0].startsWith("09375") &&
      !parts[0].startsWith("09376") &&
      !parts[0].startsWith("09377") &&
      parts[0] !== "09361000" &&
      parts[0] !== "09362000" &&
      parts[0] !== "09363000" &&
      !parts[0].startsWith("09471") &&
      !parts[0].startsWith("09472") &&
      !parts[0].startsWith("09473") &&
      !parts[0].startsWith("09474") &&
      !parts[0].startsWith("09475") &&
      !parts[0].startsWith("09476") &&
      !parts[0].startsWith("09477") &&
      !parts[0].startsWith("09478") &&
      !parts[0].startsWith("09479") &&
      parts[0] !== "09461000" &&
      parts[0] !== "09462000" &&
      parts[0] !== "09463000" &&
      parts[0] !== "09464000" &&
      !parts[0].startsWith("09571") &&
      !parts[0].startsWith("09572") &&
      !parts[0].startsWith("09573") &&
      !parts[0].startsWith("09574") &&
      !parts[0].startsWith("09575") &&
      !parts[0].startsWith("09576") &&
      !parts[0].startsWith("09577") &&
      parts[0] !== "09561000" &&
      parts[0] !== "09562000" &&
      parts[0] !== "09563000" &&
      parts[0] !== "09564000" &&
      parts[0] !== "09565000" &&
      !parts[0].startsWith("09671") &&
      !parts[0].startsWith("09672") &&
      !parts[0].startsWith("09673") &&
      !parts[0].startsWith("09674") &&
      !parts[0].startsWith("09675") &&
      !parts[0].startsWith("09676") &&
      !parts[0].startsWith("09677") &&
      !parts[0].startsWith("09678") &&
      !parts[0].startsWith("09679") &&
      parts[0] !== "09661000" &&
      parts[0] !== "09662000" &&
      parts[0] !== "09663000" &&
      !parts[0].startsWith("09771") &&
      !parts[0].startsWith("09772") &&
      !parts[0].startsWith("09773") &&
      !parts[0].startsWith("09774") &&
      !parts[0].startsWith("09775") &&
      !parts[0].startsWith("09776") &&
      !parts[0].startsWith("09777") &&
      !parts[0].startsWith("09778") &&
      !parts[0].startsWith("09779") &&
      !parts[0].startsWith("09780") &&
      parts[0] !== "09761000" &&
      parts[0] !== "09762000" &&
      parts[0] !== "09763000" &&
      parts[0] !== "09764000",
  );
  assert.equal(coverageStatus(outside?.[0] ?? "", "arrival"), "missing");
});

test("Dortmund and Gelsenkirchen arrival cards keep the city split paths", () => {
  const dortmundArrival = housingRecord("05913000", "arrival");
  const dortmundOther = housingRecord("05913000", "other");
  assert.equal(dortmundArrival?.sourceUrl, "https://www.dortmund.de/services/wohnsitzanmeldung.html");
  assert.equal(dortmundOther?.sourceUrl, "https://www.dortmund.de/services/wohnsitzanmeldung.html");
  assert.equal(dortmundArrival?.actions.some((action) => action.href.includes("freizuegigkeitsangelegenheiten-38-2-3")), true);
  assert.equal(dortmundArrival?.actions.some((action) => action.href.includes("familiaere-und-unbefristete-aufenthalte-38-4-1")), true);
  assert.equal(dortmundOther?.actions.some((action) => action.href.includes("freizuegigkeitsangelegenheiten-38-2-3")), true);
  assert.equal(dortmundArrival?.actions.some((action) => action.key === "online"), false);
  assert.equal(moveOffice("05913000", "other")?.href, "https://www.dortmund.de/services/wohnsitzanmeldung.html");
  assert.equal(moveOffice("05913000", "other")?.extras.some((extra) => extra.key === "related" && extra.href.includes("freizuegigkeitsangelegenheiten-38-2-3")), true);
  const gelsenkirchenArrival = housingRecord("05513000", "arrival");
  assert.equal(gelsenkirchenArrival?.sourceUrl, "https://www.gelsenkirchen.de/de/_meta/buergerservice/535-anmeldung-beim-bezug-einer-wohnung");
  assert.equal(gelsenkirchenArrival?.actions.some((action) => action.href.includes("1651-anmeldung-aus-dem-eu-ausland")), true);
  assert.equal(gelsenkirchenArrival?.actions.find((action) => action.key === "related")?.label?.de.includes("EUROPAcenter"), true);
  assert.equal(gelsenkirchenArrival?.actions.find((action) => action.key === "related")?.label?.sk.includes("EUROPAcenter"), true);
  assert.equal(gelsenkirchenArrival?.actions.find((action) => action.key === "related")?.label?.en.includes("EUROPAcenter"), true);
  assert.equal(gelsenkirchenArrival?.actions.some((action) => action.key === "online"), false);
});

test("the last large-city arrival cards keep split paths and click-type labels", () => {
  const paderborn = housingRecord("05774032", "arrival");
  assert.equal(paderborn?.sourceUrl, "https://mein-digiport.de/suche/-/vr-bis-detail/dienstleistung/20062/show");
  assert.equal(paderborn?.actions.some((action) => action.href.includes("1976466")), true);
  assert.equal(paderborn?.actions.find((action) => action.key === "page")?.label?.de, "Informationen zur Anmeldung öffnen");
  const moers = housingRecord("05170024", "arrival");
  assert.equal(moers?.sourceUrl, "https://tevis.krzn.de/tevisweb090/select2?md=1");
  assert.equal(moers?.actions.find((action) => action.key === "page")?.kind, "appointment");
  assert.equal(moers?.actions.find((action) => action.key === "page")?.label?.sk, "Otvoriť rezerváciu termínu");
  assert.equal(moers?.actions.some((action) => action.href.includes("anmeldung-des-wohnsitzes-online-beantragung")), true);
  const siegen = housingRecord("05970040", "arrival");
  assert.equal(siegen?.office.includes("Weidenau"), true);
  assert.equal(moveOffice("03404000", "same")?.label?.en, "Open intra-city reregistration information");
  assert.equal(moveOffice("07312000", "leave")?.href, "https://kaiserslautern.de/serviceportal/dl/020679/index.html.de");
  assert.equal(housingRecord("05170024", "arrival")?.actions.some((action) => action.key === "online"), false);
});
