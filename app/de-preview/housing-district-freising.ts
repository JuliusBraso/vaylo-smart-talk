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
  { ags: "09178113", office: "Verwaltungsgemeinschaft Allershausen - Einwohnermeldeamt, Gewerbeamt, Fundamt, Rentenangelegenheiten", query: "plz=85391&behoerde=09886603493&gemeinde=879413205673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781139", leaveOnline: "https://formular.komuna.net/intelliform/forms/allershausen/verwaltung/pool/abmeldung-ausland/index?x=1657683" },
  { ags: "09178115", office: "Verwaltungsgemeinschaft Zolling", query: "plz=85395&behoerde=81664345500&gemeinde=896190982673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781579", leaveOnline: "https://serviceportal.komuna.net/zolling/rsp/abmeldunginsausland/start" },
  { ags: "09178116", office: "Markt Au i.d.Hallertau - Amt 1/10 - Bürgerdienste (Ewo, Gewerbe...)", query: "plz=84072&behoerde=15219899501&gemeinde=624524467670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781160", leaveOnline: "https://serviceportal.komuna.net/auidh/rsp/abmeldunginsausland/start" },
  { ags: "09178120", office: "Gemeinde Eching - Bürgerbüro", query: "plz=85386&behoerde=55997508537&gemeinde=862635428673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781200", leaveOnline: "https://www.buergerservice-portal.de/bayern/eching/bsp_abmeldung_ausland/" },
  { ags: "09178122", office: "Gemeinde Rudelzhausen - Einwohnermeldeamt", query: "plz=84104&behoerde=15663407703&gemeinde=892968899670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781220", leaveOnline: "https://www.buergerservice-portal.de/bayern/rudelzhausen/bsp_abmeldung_ausland/" },
  { ags: "09178123", office: "Gemeinde Fahrenzhausen", query: "plz=85777&behoerde=65330776551&gemeinde=037079818675", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781230", leaveOnline: "https://www.buergerservice-portal.de/bayern/fahrenzhausen/bsp_abmeldung_ausland/" },
  { ags: "09178124", office: "Große Kreisstadt Freising", query: "plz=85354&behoerde=14775691450&gemeinde=733967562699", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781240", leaveOnline: "https://www.buergerservice-portal.de/bayern/freising/bsp_abmeldung_ausland/" },
  { ags: "09178125", office: "Verwaltungsgemeinschaft Mauern - Bürgerbüro / Einwohnermeldeamt und Passamt", query: "plz=85408&behoerde=71997396561&gemeinde=996857644673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781429", leaveOnline: "https://serviceportal.komuna.net/mauern/rsp/abmeldunginsausland/start" },
  { ags: "09178129", office: "Verwaltungsgemeinschaft Zolling", query: "plz=85410&behoerde=32997319578&gemeinde=013635421674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781579", leaveOnline: "https://serviceportal.komuna.net/zolling/rsp/abmeldunginsausland/start" },
  { ags: "09178130", office: "Gemeinde Hallbergmoos - S1 Bürgerbüro, Standesamt, Wahlen", query: "plz=85399&behoerde=51775082581&gemeinde=929746536673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781300", leaveOnline: "https://serviceportal.komuna.net/hallbergmoos/rsp/abmeldunginsausland/start" },
  { ags: "09178132", office: "Verwaltungsgemeinschaft Mauern - Bürgerbüro / Einwohnermeldeamt und Passamt", query: "plz=85413&behoerde=78552789596&gemeinde=047190975674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781429", leaveOnline: "https://serviceportal.komuna.net/mauern/rsp/abmeldunginsausland/start" },
  { ags: "09178133", office: "Gemeinde Hohenkammer", query: "plz=85411&behoerde=42997249593&gemeinde=030413198674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781330", leaveOnline: "https://serviceportal.komuna.net/hohenkammer/rsp/abmeldunginsausland/start" },
  { ags: "09178136", office: "Gemeinde Kirchdorf a.d.Amper - Einwohnermeldeamt, Passamt, Gewerbeamt", query: "plz=85414&behoerde=20774949610&gemeinde=063968752674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781360" },
  { ags: "09178137", office: "Gemeinde Kranzberg", query: "plz=85402&behoerde=76441576618&gemeinde=946524313673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781370", leaveOnline: "https://serviceportal.komuna.net/kranzberg/rsp/abmeldunginsausland/start" },
  { ags: "09178138", office: "Gemeinde Langenbach - Einwohnermeldeamt", query: "plz=85416&behoerde=46219332623&gemeinde=080746529674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781380", leaveOnline: "https://serviceportal.komuna.net/langenbach/rsp/abmeldunginsausland/start" },
  { ags: "09178140", office: "Gemeinde Marzling - Einwohnermeldeamt / Passamt / öffentl. Ordnung", query: "plz=85417&behoerde=72997039638&gemeinde=097524306674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781400" },
  { ags: "09178142", office: "Verwaltungsgemeinschaft Mauern - Bürgerbüro / Einwohnermeldeamt und Passamt", query: "plz=85419&behoerde=23330370639&gemeinde=114302083674", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781429", leaveOnline: "https://serviceportal.komuna.net/mauern/rsp/abmeldunginsausland/start" },
  { ags: "09178143", office: "Stadt Moosburg a.d.Isar - SG 12 Einwohnermelde- u. Passamt, Standesamt, Wahlamt", query: "plz=85368&behoerde=06664520463&gemeinde=812302097673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781430", leaveOnline: "https://www.buergerservice-portal.de/bayern/moosburgisar/bsp_abmeldung_ausland/" },
  { ags: "09178144", office: "Markt Nandlstadt - Bürgerbüro (Einwohnermelde-/Pass-/Gewerbe-/Fundamt)", query: "plz=85405&behoerde=13885875650&gemeinde=963302090673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781440", leaveOnline: "https://serviceportal.komuna.net/nandlstadt/rsp/abmeldunginsausland/start" },
  { ags: "09178145", office: "Gemeinde Neufahrn b.Freising - Pass- und Einwohnermeldeamt, Fundamt", query: "plz=85375&behoerde=82330307652&gemeinde=845857651673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781450", leaveOnline: "https://www.buergerservice-portal.de/bayern/neufahrn/bsp_abmeldung_ausland/" },
  { ags: "09178150", office: "Verwaltungsgemeinschaft Allershausen - Einwohnermeldeamt, Gewerbeamt, Fundamt, Rentenangelegenheiten", query: "plz=85307&behoerde=62774655673&gemeinde=778746543673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781139", leaveOnline: "https://formular.komuna.net/intelliform/forms/allershausen/verwaltung/pool/abmeldung-ausland/index?x=1657683" },
  { ags: "09178155", office: "Verwaltungsgemeinschaft Mauern - Bürgerbüro / Einwohnermeldeamt und Passamt", query: "plz=85368&behoerde=68440932757&gemeinde=829079874673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781429", leaveOnline: "https://serviceportal.komuna.net/mauern/rsp/abmeldunginsausland/start" },
  { ags: "09178156", office: "Verwaltungsgemeinschaft Zolling", query: "plz=85395&behoerde=79107524773&gemeinde=912968759673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781579", leaveOnline: "https://serviceportal.komuna.net/zolling/rsp/abmeldunginsausland/start" },
  { ags: "09178157", office: "Verwaltungsgemeinschaft Zolling", query: "plz=85406&behoerde=99218611778&gemeinde=980079867673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1781579", leaveOnline: "https://serviceportal.komuna.net/zolling/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisFreisingRecords(): HousingRecord[] {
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
