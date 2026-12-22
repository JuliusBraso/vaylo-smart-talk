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
  { ags: "09279112", office: "Stadt Dingolfing - Meldeamt", query: "plz=84130&behoerde=08109071440&gemeinde=960080007670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791120", leaveOnline: "https://serviceportal.komuna.net/dingolfing/rsp/abmeldunginsausland/start" },
  { ags: "09279113", office: "Markt Eichendorf - Einwohnermeldeamt/Paßamt/Kfz-Abmeldungen/Friedhof", query: "plz=94428&behoerde=42553041542&gemeinde=076634630691", leaveOnline: "https://www.buergerservice-portal.de/bayern/eichendorf/bsp_abmeldung_ausland/" },
  { ags: "09279115", office: "Markt Frontenhausen - Bürgerdienstleistungen", query: "plz=84160&behoerde=20330741559&gemeinde=077524446671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791150", leaveOnline: "https://serviceportal.komuna.net/frontenhausen/rsp/abmeldunginsausland/start" },
  { ags: "09279116", office: "Verwaltungsgemeinschaft Mamming", query: "plz=84177&behoerde=44441800570&gemeinde=262079993671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791259", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmamming/bsp_abmeldung_ausland/" },
  { ags: "09279122", office: "Stadt Landau a.d.Isar - Meldeamt", query: "plz=94405&behoerde=80553475448&gemeinde=026301299691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791220", leaveOnline: "https://serviceportal.komuna.net/landau/rsp/abmeldunginsausland/start" },
  { ags: "09279124", office: "Gemeinde Loiching", query: "plz=84180&behoerde=34108189630&gemeinde=295635547671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791240", leaveOnline: "https://serviceportal.komuna.net/loiching/rsp/abmeldunginsausland/start" },
  { ags: "09279125", office: "Verwaltungsgemeinschaft Mamming", query: "plz=94437&behoerde=69663729633&gemeinde=126967961691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791259", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmamming/bsp_abmeldung_ausland/" },
  { ags: "09279126", office: "Gemeinde Marklkofen", query: "plz=84163&behoerde=53552614634&gemeinde=094302223671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791260", leaveOnline: "https://serviceportal.komuna.net/marklkofen/rsp/abmeldunginsausland/start" },
  { ags: "09279127", office: "Gemeinde Mengkofen - Bürgerbüro/Standesamt", query: "plz=84152&behoerde=24663694641&gemeinde=043968892671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791270", leaveOnline: "https://www.buergerservice-portal.de/bayern/mengkofen/bsp_abmeldung_ausland/" },
  { ags: "09279128", office: "Gemeinde Moosthenning - Einwohnermeldeamt, Passamt, Gewerbeamt", query: "plz=84164&behoerde=45441443647&gemeinde=111080000671" },
  { ags: "09279130", office: "Gemeinde Niederviehbach - Einwohnermeldeamt", query: "plz=84183&behoerde=02441394658&gemeinde=329191101671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791300", leaveOnline: "https://www.buergerservice-portal.de/bayern/niederviehbach/bsp_abmeldung_ausland/" },
  { ags: "09279132", office: "Markt Pilsting - Einwohnermeldeamt", query: "plz=94431&behoerde=16441296679&gemeinde=093412407691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791320", leaveOnline: "https://serviceportal.komuna.net/pilsting/rsp/abmeldunginsausland/start" },
  { ags: "09279134", office: "Markt Reisbach - Einwohnermeldeamt / Ordnungsamt", query: "plz=94419&behoerde=75441233692&gemeinde=043079076691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791340", leaveOnline: "https://serviceportal.komuna.net/reisbach/rsp/abmeldunginsausland/start" },
  { ags: "09279135", office: "Markt Simbach - Einwohnermeldeamt", query: "plz=94436&behoerde=77996654721&gemeinde=110190184691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791350", leaveOnline: "https://serviceportal.komuna.net/simbach/rsp/abmeldunginsausland/start" },
  { ags: "09279137", office: "Markt Wallersdorf - Einwohnermeldeamt", query: "plz=94522&behoerde=34218716756&gemeinde=395412393691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2791370", leaveOnline: "https://www.buergerservice-portal.de/bayern/wallersdorf/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisDingolfingLandauRecords(): HousingRecord[] {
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
