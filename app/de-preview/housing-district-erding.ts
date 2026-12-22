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
  { ags: "09177112", office: "Verwaltungsgemeinschaft Wartenberg - Sachgebiet 11 - Bürgerbüro", query: "plz=85459&behoerde=55442073511&gemeinde=231746522674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwartenberg/bsp_abmeldung_ausland/" },
  { ags: "09177113", office: "Gemeinde Bockhorn - Fachbereich 12 - Sozial- und Ordnungswesen", query: "plz=85461&behoerde=59442045517&gemeinde=248524299674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771130", leaveOnline: "https://www.buergerservice-portal.de/bayern/bockhorn/bsp_abmeldung_ausland/" },
  { ags: "09177114", office: "Verwaltungsgemeinschaft Pastetten - Einwohnermeldeamt", query: "plz=85656&behoerde=79553132522&gemeinde=1396302209-67", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771359" },
  { ags: "09177115", office: "Stadt Dorfen - I.5 Bürgerservice, Melde- und Passwesen", query: "plz=84405&behoerde=10109057443&gemeinde=815746634671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771150" },
  { ags: "09177116", office: "Verwaltungsgemeinschaft Oberding - Allgemeine Verwaltung, Öffentliche Sicherheit und Ordnung, Melde- und Passamt, Wahlen", query: "plz=85462&behoerde=43219703543&gemeinde=265302076674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771339", leaveOnline: "https://serviceportal.komuna.net/oberding/rsp/abmeldunginsausland/start" },
  { ags: "09177117", office: "Große Kreisstadt Erding", query: "plz=85435&behoerde=94664604444&gemeinde=131079860674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771170", leaveOnline: "https://www.buergerservice-portal.de/bayern/erding/bsp_abmeldung_ausland/" },
  { ags: "09177118", office: "Gemeinde Finsing - Bürgerbüro", query: "plz=85464&behoerde=00886316555&gemeinde=282079853674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771180", leaveOnline: "https://serviceportal.komuna.net/finsing/rsp/abmeldunginsausland/start" },
  { ags: "09177119", office: "Gemeinde Forstern", query: "plz=85659&behoerde=51886309556&gemeinde=818968717674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771190", leaveOnline: "https://serviceportal.komuna.net/forstern/rsp/abmeldunginsausland/start" },
  { ags: "09177120", office: "Gemeinde Fraunberg", query: "plz=85447&behoerde=69330748557&gemeinde=181413191674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771200", leaveOnline: "https://www.buergerservice-portal.de/bayern/fraunberg/bsp_abmeldung_ausland/" },
  { ags: "09177121", office: "Verwaltungsgemeinschaft Steinkirchen - Bürgerbüro / Ordnungsamt / Einwohnermeldeamt", query: "plz=84432&behoerde=10108357594&gemeinde=983524404671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinkirchen/bsp_abmeldung_ausland/" },
  { ags: "09177122", office: "Verwaltungsgemeinschaft Steinkirchen - Bürgerbüro / Ordnungsamt / Einwohnermeldeamt", query: "plz=84416&behoerde=97997214600&gemeinde=8443413457-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinkirchen/bsp_abmeldung_ausland/" },
  { ags: "09177123", office: "Markt Isen", query: "plz=84424&behoerde=48997207602&gemeinde=899635519671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771230", leaveOnline: "https://www.buergerservice-portal.de/bayern/isen/bsp_abmeldung_ausland/" },
  { ags: "09177124", office: "Verwaltungsgemeinschaft Steinkirchen - Bürgerbüro / Ordnungsamt / Einwohnermeldeamt", query: "plz=84434&behoerde=53663841609&gemeinde=000302181672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinkirchen/bsp_abmeldung_ausland/" },
  { ags: "09177126", office: "Verwaltungsgemeinschaft Wartenberg - Sachgebiet 11 - Bürgerbüro", query: "plz=85465&behoerde=13330440624&gemeinde=298857630674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwartenberg/bsp_abmeldung_ausland/" },
  { ags: "09177127", office: "Gemeinde Lengdorf - Meldeamt", query: "plz=84435&behoerde=99219311627&gemeinde=017079958672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771270" },
  { ags: "09177130", office: "Gemeinde Moosinning", query: "plz=85452&behoerde=28663666647&gemeinde=198190968674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771300", leaveOnline: "https://www.buergerservice-portal.de/bayern/moosinning/bsp_abmeldung_ausland/" },
  { ags: "09177131", office: "Verwaltungsgemeinschaft Oberneuching", query: "plz=85467&behoerde=98441422651&gemeinde=315635407674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberneuching/bsp_abmeldung_ausland/" },
  { ags: "09177133", office: "Verwaltungsgemeinschaft Oberding - Allgemeine Verwaltung, Öffentliche Sicherheit und Ordnung, Melde- und Passamt, Wahlen", query: "plz=85445&behoerde=04441380661&gemeinde=164635414674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771339", leaveOnline: "https://serviceportal.komuna.net/oberding/rsp/abmeldunginsausland/start" },
  { ags: "09177134", office: "Verwaltungsgemeinschaft Oberneuching", query: "plz=85570&behoerde=94330223670&gemeinde=466635400674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberneuching/bsp_abmeldung_ausland/" },
  { ags: "09177135", office: "Verwaltungsgemeinschaft Pastetten - Einwohnermeldeamt", query: "plz=85669&behoerde=29219101673&gemeinde=919635379674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771359" },
  { ags: "09177137", office: "Gemeinde Sankt Wolfgang", query: "plz=84427&behoerde=68663386707&gemeinde=916413296671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771370", leaveOnline: "https://serviceportal.komuna.net/stwolfgang/rsp/abmeldunginsausland/start" },
  { ags: "09177138", office: "Verwaltungsgemeinschaft Steinkirchen - Bürgerbüro / Ordnungsamt / Einwohnermeldeamt", query: "plz=84439&behoerde=49107734728&gemeinde=050635512672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771389", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsteinkirchen/bsp_abmeldung_ausland/" },
  { ags: "09177139", office: "Gemeinde Taufkirchen (Vils)", query: "plz=84416&behoerde=36996591735&gemeinde=849302188671", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771390", leaveOnline: "https://www.buergerservice-portal.de/bayern/taufkirchenvils/bsp_abmeldung_ausland/" },
  { ags: "09177142", office: "Verwaltungsgemeinschaft Hörlkofen - Sachgebiet 1.5 - Vergabestelle", query: "plz=85469&behoerde=84552047756&gemeinde=332413184674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771449", leaveOnline: "https://serviceportal.komuna.net/hoerlkofen/rsp/abmeldunginsausland/start" },
  { ags: "09177143", office: "Verwaltungsgemeinschaft Wartenberg - Sachgebiet 11 - Bürgerbüro", query: "plz=85456&behoerde=18774263758&gemeinde=214968745674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwartenberg/bsp_abmeldung_ausland/" },
  { ags: "09177144", office: "Verwaltungsgemeinschaft Hörlkofen - Sachgebiet 1.5 - Vergabestelle", query: "plz=85457&behoerde=63663071775&gemeinde=147857637674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1771449", leaveOnline: "https://serviceportal.komuna.net/hoerlkofen/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisErdingRecords(): HousingRecord[] {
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
