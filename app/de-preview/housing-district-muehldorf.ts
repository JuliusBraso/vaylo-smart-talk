import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-17";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09183112", office: "Gemeinde Ampfing - Sachbereich 10.140 - Melde- und Passamt, Gewerbeamt, Wahlen, Fundamt, Bürgerbüro", query: "plz=84539&behoerde=46108805497&gemeinde=386191052672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831120", leaveOnline: "https://www.buergerservice-portal.de/bayern/ampfing/bsp_abmeldung_ausland/" },
  { ags: "09183113", office: "Gemeinde Aschau a.Inn - Einwohnermeldeamt, Renten, Fischereiwesen", query: "plz=84544&behoerde=97775460499&gemeinde=9047413429-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831130", leaveOnline: "https://serviceportal.komuna.net/aschauinn/rsp/abmeldunginsausland/start" },
  { ags: "09183114", office: "Markt Buchbach", query: "plz=84428&behoerde=29886463523&gemeinde=933191073671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831140", leaveOnline: "https://www.buergerservice-portal.de/bayern/buchbach/bsp_abmeldung_ausland/" },
  { ags: "09183115", office: "Verwaltungsgemeinschaft Neumarkt-Sankt Veit - Einwohnermeldeamt", query: "plz=84546&behoerde=74108609539&gemeinde=453302160672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831299", leaveOnline: "https://formular.komuna.net/intelliform/forms/neumarktsv/verwaltung/pool/abmeldung-ausland/index?x=1707843" },
  { ags: "09183116", office: "Verwaltungsgemeinschaft Rohrbach - Einwohnermeldeamt/Renten/Gewerbe", query: "plz=84513&behoerde=29108574547&gemeinde=268746613672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrohrbach/bsp_abmeldung_ausland/" },
  { ags: "09183118", office: "Geschäftsstelle der Verwaltungsgemeinschaft Gars a.Inn", query: "plz=83536&behoerde=39108504562&gemeinde=718524509669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831189", leaveOnline: "https://serviceportal.komuna.net/garsainn/rsp/abmeldunginsausland/start" },
  { ags: "09183119", office: "Markt Haag i.OB - Einwohnermeldeamt", query: "plz=83527&behoerde=49775096578&gemeinde=668191178669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831190", leaveOnline: "https://formular.komuna.net/intelliform/forms/haagiob/verwaltung/pool/abmeldung-ausland/index?x=1707734" },
  { ags: "09183120", office: "Verwaltungsgemeinschaft Heldenstein - Melde- und Gewerbeamt/Bürgerbüro", query: "plz=84431&behoerde=21552838586&gemeinde=966746627671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831209", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheldenstein/bsp_abmeldung_ausland/" },
  { ags: "09183122", office: "Verwaltungsgemeinschaft Kraiburg a.Inn", query: "plz=84555&behoerde=83219423603&gemeinde=084191066672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkraiburginn/bsp_abmeldung_ausland/" },
  { ags: "09183123", office: "Verwaltungsgemeinschaft Reichertsheim - Einwohnermeldeamt", query: "plz=83527&behoerde=87219395609&gemeinde=651413401669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831409", leaveOnline: "https://serviceportal.komuna.net/reichertsheim/rsp/abmeldunginsausland/start" },
  { ags: "09183124", office: "Verwaltungsgemeinschaft Kraiburg a.Inn", query: "plz=84559&behoerde=42886022618&gemeinde=9215191199-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkraiburginn/bsp_abmeldung_ausland/" },
  { ags: "09183125", office: "Verwaltungsgemeinschaft Oberbergkirchen - Einwohnermeldeamt/Passamt", query: "plz=84494&behoerde=17330412630&gemeinde=151302174672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberbergkirchen/bsp_abmeldung_ausland/" },
  { ags: "09183126", office: "Verwaltungsgemeinschaft Maitenbeth", query: "plz=83558&behoerde=85774844632&gemeinde=869524502669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831269" },
  { ags: "09183127", office: "Gemeinde Mettenheim", query: "plz=84562&behoerde=25330356642&gemeinde=637857707672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831270" },
  { ags: "09183128", office: "Stadt Mühldorf a.Inn - Bürgerbüro: Melde- und Passwesen, Wahlen, Gewerbe, Soziales, Märkte, Fundsachen", query: "plz=84453&behoerde=83886785453&gemeinde=067413289672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831280", leaveOnline: "https://www.buergerservice-portal.de/bayern/muehldorfinn/bsp_abmeldung_ausland/" },
  { ags: "09183129", office: "Verwaltungsgemeinschaft Neumarkt-Sankt Veit - Einwohnermeldeamt", query: "plz=84494&behoerde=17442339454&gemeinde=134524397672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831299", leaveOnline: "https://formular.komuna.net/intelliform/forms/neumarktsv/verwaltung/pool/abmeldung-ausland/index?x=1707843" },
  { ags: "09183130", office: "Verwaltungsgemeinschaft Rohrbach - Einwohnermeldeamt/Renten/Gewerbe", query: "plz=84494&behoerde=68219178656&gemeinde=168079951672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrohrbach/bsp_abmeldung_ausland/" },
  { ags: "09183131", office: "Verwaltungsgemeinschaft Rohrbach - Einwohnermeldeamt/Renten/Gewerbe", query: "plz=84494&behoerde=85663617657&gemeinde=184857728672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831169", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrohrbach/bsp_abmeldung_ausland/" },
  { ags: "09183132", office: "Verwaltungsgemeinschaft Oberbergkirchen - Einwohnermeldeamt/Passamt", query: "plz=84564&behoerde=70885826660&gemeinde=654635484672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberbergkirchen/bsp_abmeldung_ausland/" },
  { ags: "09183134", office: "Verwaltungsgemeinschaft Polling - Melde- , Gewerbe- und Passwesen sowie Straßenverkehr", query: "plz=84565&behoerde=89663589663&gemeinde=671413261672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpolling/bsp_abmeldung_ausland/" },
  { ags: "09183135", office: "Gemeinde Obertaufkirchen", query: "plz=84419&behoerde=92330237667&gemeinde=866079965671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831350" },
  { ags: "09183136", office: "Verwaltungsgemeinschaft Polling - Melde- , Gewerbe- und Passwesen sowie Straßenverkehr", query: "plz=84570&behoerde=68107951681&gemeinde=738524369672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831369", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpolling/bsp_abmeldung_ausland/" },
  { ags: "09183138", office: "Verwaltungsgemeinschaft Heldenstein - Melde- und Gewerbeamt/Bürgerbüro", query: "plz=84431&behoerde=06330139689&gemeinde=949968850671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831209", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheldenstein/bsp_abmeldung_ausland/" },
  { ags: "09183139", office: "Verwaltungsgemeinschaft Maitenbeth", query: "plz=83562&behoerde=90219024689&gemeinde=903080056669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831269" },
  { ags: "09183140", office: "Verwaltungsgemeinschaft Reichertsheim - Einwohnermeldeamt", query: "plz=84437&behoerde=08330125692&gemeinde=033857735672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831409", leaveOnline: "https://serviceportal.komuna.net/reichertsheim/rsp/abmeldunginsausland/start" },
  { ags: "09183143", office: "Verwaltungsgemeinschaft Oberbergkirchen - Einwohnermeldeamt/Passamt", query: "plz=84573&behoerde=89441135713&gemeinde=772079923672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberbergkirchen/bsp_abmeldung_ausland/" },
  { ags: "09183144", office: "Gemeinde Schwindegg - 23 Melde- und Passwesen", query: "plz=84419&behoerde=92774445718&gemeinde=882857742671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831440", leaveOnline: "https://serviceportal.komuna.net/schwindegg/rsp/abmeldunginsausland/start" },
  { ags: "09183145", office: "Verwaltungsgemeinschaft Kraiburg a.Inn", query: "plz=84574&behoerde=03441037735&gemeinde=788857700672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831249", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkraiburginn/bsp_abmeldung_ausland/" },
  { ags: "09183147", office: "Geschäftsstelle der Verwaltungsgemeinschaft Gars a.Inn", query: "plz=83567&behoerde=78552089747&gemeinde=936635610669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831189", leaveOnline: "https://serviceportal.komuna.net/garsainn/rsp/abmeldunginsausland/start" },
  { ags: "09183148", office: "Stadt Waldkraiburg - 34 Bürgerangelegenheiten", query: "plz=84478&behoerde=09331168467&gemeinde=100968843672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831480" },
  { ags: "09183151", office: "Verwaltungsgemeinschaft Oberbergkirchen - Einwohnermeldeamt/Passamt", query: "plz=84539&behoerde=97885287776&gemeinde=402968829672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1831329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberbergkirchen/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisMuehldorfRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = `${AN}?${item.query}`;
    const deregistration = `${AB}?${item.query}`;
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
