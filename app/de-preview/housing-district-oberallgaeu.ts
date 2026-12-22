import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-18";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09780112", office: "Markt Altusried - Einwohnermeldeamt/Passamt", query: "plz=87452&behoerde=45442143496&gemeinde=526857434678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801120", leaveOnline: "https://serviceportal.komuna.net/altusried/rsp/abmeldunginsausland/start" },
  { ags: "09780113", office: "Verwaltungsgemeinschaft Hörnergruppe - 11 Bürgerbüro", query: "plz=87538&behoerde=35997648507&gemeinde=879190751678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801219", leaveOnline: "https://serviceportal.komuna.net/hoernergruppe/rsp/abmeldunginsausland/start" },
  { ags: "09780114", office: "Gemeinde Betzigau - Bürgerbüro", query: "plz=87488&behoerde=23219843513&gemeinde=711412981678", leaveOnline: "https://serviceportal.komuna.net/betzigau/rsp/abmeldunginsausland/start" },
  { ags: "09780115", office: "Gemeinde Blaichach", query: "plz=87544&behoerde=75553160516&gemeinde=963079636678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801150", leaveOnline: "https://www.buergerservice-portal.de/bayern/blaichach/bsp_abmeldung_ausland/" },
  { ags: "09780116", office: "Verwaltungsgemeinschaft Hörnergruppe - 11 Bürgerbüro", query: "plz=87538&behoerde=76886484518&gemeinde=895968528678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801219", leaveOnline: "https://serviceportal.komuna.net/hoernergruppe/rsp/abmeldunginsausland/start" },
  { ags: "09780117", office: "Markt Buchenberg", query: "plz=87474&behoerde=96997571523&gemeinde=610746319678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801170", leaveOnline: "https://serviceportal.komuna.net/buchenberg/rsp/abmeldunginsausland/start" },
  { ags: "09780118", office: "Gemeinde Burgberg i.Allgäu - Bürgerbüro", query: "plz=87545&behoerde=80886456524&gemeinde=979857413678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801180", leaveOnline: "https://www.buergerservice-portal.de/bayern/burgbergallgaeu/bsp_abmeldung_ausland/" },
  { ags: "09780119", office: "Markt Dietmannsried", query: "plz=87463&behoerde=86219752532&gemeinde=560412988678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801190", leaveOnline: "https://serviceportal.komuna.net/dietmannsried/rsp/abmeldunginsausland/start" },
  { ags: "09780120", office: "Gemeinde Durach - Sachgebiet 12 Bürgerdienstleistungen und Standesamt", query: "plz=87471&behoerde=71441961535&gemeinde=593968542678" },
  { ags: "09780121", office: "Verwaltungsgemeinschaft Hörnergruppe - 11 Bürgerbüro", query: "plz=87538&behoerde=51219647555&gemeinde=912746305678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801219", leaveOnline: "https://serviceportal.komuna.net/hoernergruppe/rsp/abmeldunginsausland/start" },
  { ags: "09780122", office: "Gemeinde Haldenwang", query: "plz=87490&behoerde=18219528581&gemeinde=728190758678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801220", leaveOnline: "https://www.buergerservice-portal.de/bayern/haldenwang/bsp_abmeldung_ausland/" },
  { ags: "09780123", office: "Markt Bad Hindelang - Einwohnermeldeamt", query: "plz=87541&behoerde=57775040590&gemeinde=946301859678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801230", leaveOnline: "https://formular.komuna.net/intelliform/forms/hindelang/verwaltung/pool/abmeldung-ausland/index?x=7677774" },
  { ags: "09780124", office: "Stadt Immenstadt i.Allgäu - Referat Infostelle / Bürgerbüro", query: "plz=87509&behoerde=81886799450&gemeinde=812079643678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801240", leaveOnline: "https://serviceportal.komuna.net/immenstadt/rsp/abmeldunginsausland/start" },
  { ags: "09780125", office: "Gemeinde Lauben - Einwohnermeldeamt", query: "plz=87493&behoerde=47552656625&gemeinde=744968535678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801250", leaveOnline: "https://www.buergerservice-portal.de/bayern/lauben/bsp_abmeldung_ausland/" },
  { ags: "09780127", office: "Verwaltungsgemeinschaft Weitnau", query: "plz=87547&behoerde=59552572643&gemeinde=996635190678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801449" },
  { ags: "09780128", office: "Gemeinde Oy-Mittelberg - Standesamt", query: "plz=87466&behoerde=11774662672&gemeinde=577190765678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801280", leaveOnline: "https://www.buergerservice-portal.de/bayern/oymittelberg/bsp_abmeldung_ausland/" },
  { ags: "09780131", office: "Verwaltungsgemeinschaft Hörnergruppe - 11 Bürgerbüro", query: "plz=87538&behoerde=05774704663&gemeinde=929524082678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801219", leaveOnline: "https://serviceportal.komuna.net/hoernergruppe/rsp/abmeldunginsausland/start" },
  { ags: "09780132", office: "Markt Oberstaufen - Sachgebiet 12 Ordnungs- und Sozialwesen", query: "plz=87534&behoerde=25219129667&gemeinde=862412974678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801320", leaveOnline: "https://serviceportal.komuna.net/oberstaufen/rsp/abmeldunginsausland/start" },
  { ags: "09780133", office: "Markt Oberstdorf - Meldewesen", query: "plz=87561&behoerde=41996906667&gemeinde=030190744679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801330", leaveOnline: "https://serviceportal.komuna.net/oberstdorf/rsp/abmeldunginsausland/start" },
  { ags: "09780134", office: "Verwaltungsgemeinschaft Hörnergruppe - 11 Bürgerbüro", query: "plz=87527&behoerde=60108007669&gemeinde=828857420678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801219", leaveOnline: "https://serviceportal.komuna.net/hoernergruppe/rsp/abmeldunginsausland/start" },
  { ags: "09780137", office: "Gemeinde Rettenberg", query: "plz=87549&behoerde=26441226694&gemeinde=013412967679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801370" },
  { ags: "09780139", office: "Stadt Sonthofen - 322 Team Einwohnermeldeamt", query: "plz=87527&behoerde=22108973461&gemeinde=845635197678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801390", leaveOnline: "https://www.buergerservice-portal.de/bayern/sonthofen/bsp_abmeldung_ausland/" },
  { ags: "09780140", office: "Markt Sulzberg - SG 1.8 Bürgerbüro", query: "plz=87477&behoerde=18218828732&gemeinde=627524096678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801400" },
  { ags: "09780143", office: "Gemeinde Waltenhofen", query: "plz=87448&behoerde=34885378757&gemeinde=510079657678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801430", leaveOnline: "https://www.buergerservice-portal.de/bayern/waltenhofen/bsp_abmeldung_ausland/" },
  { ags: "09780144", office: "Verwaltungsgemeinschaft Weitnau", query: "plz=87480&behoerde=38885350763&gemeinde=644301873678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801449" },
  { ags: "09780145", office: "Markt Wertach - Markt Wertach", query: "plz=87497&behoerde=89885343764&gemeinde=778524089678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801450", leaveOnline: "https://www.buergerservice-portal.de/bayern/wertach/bsp_abmeldung_ausland/" },
  { ags: "09780146", office: "Markt Wiggensbach", query: "plz=87487&behoerde=92551991768&gemeinde=694635204678", leaveOnline: "https://serviceportal.komuna.net/wiggensbach/rsp/abmeldunginsausland/start" },
  { ags: "09780147", office: "Gemeinde Wildpoldsried", query: "plz=87499&behoerde=59663099769&gemeinde=795301866678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7801470", leaveOnline: "https://www.buergerservice-portal.de/bayern/wildpoldsried/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisOberallgaeuRecords(): HousingRecord[] {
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
