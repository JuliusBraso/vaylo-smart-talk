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
  { ags: "09171111", office: "Stadt Altötting - Einwohnermeldeamt", query: "plz=84503&behoerde=07442409439&gemeinde=218413282672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711110" },
  { ags: "09171112", office: "Stadt Burghausen", query: "plz=84489&behoerde=74553517439&gemeinde=117746620672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711120", leaveOnline: "https://www.buergerservice-portal.de/bayern/burghausen/bsp_abmeldung_ausland/" },
  { ags: "09171113", office: "Gemeinde Burgkirchen a.d.Alz - Passwesen, Melderecht, Ausländerrecht", query: "plz=84508&behoerde=64775341525&gemeinde=8846080105-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711130", leaveOnline: "https://www.buergerservice-portal.de/bayern/burgkirchenalz/bsp_abmeldung_ausland/" },
  { ags: "09171114", office: "Verwaltungsgemeinschaft Emmerting", query: "plz=84547&behoerde=10997473545&gemeinde=470079937672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgemmerting/bsp_abmeldung_ausland/" },
  { ags: "09171115", office: "Verwaltungsgemeinschaft Reischach", query: "plz=84567&behoerde=96219682547&gemeinde=688191038672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgreischach/bsp_abmeldung_ausland/" },
  { ags: "09171116", office: "Verwaltungsgemeinschaft Kirchweidach", query: "plz=84550&behoerde=82775215552&gemeinde=9114524537-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711229", leaveOnline: "https://serviceportal.komuna.net/kirchweidach/rsp/abmeldunginsausland/start" },
  { ags: "09171117", office: "Gemeinde Garching a.d.Alz - Einwohnermeldeamt", query: "plz=84518&behoerde=05552950562&gemeinde=8896413436-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711170", leaveOnline: "https://www.buergerservice-portal.de/bayern/garchingalz/bsp_abmeldung_ausland/" },
  { ags: "09171118", office: "Gemeinde Haiming", query: "plz=84533&behoerde=51108420580&gemeinde=335857721672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711180", leaveOnline: "https://www.buergerservice-portal.de/bayern/haiming/bsp_abmeldung_ausland/" },
  { ags: "09171119", office: "Verwaltungsgemeinschaft Kirchweidach", query: "plz=84553&behoerde=85330636581&gemeinde=537191045672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711229", leaveOnline: "https://serviceportal.komuna.net/kirchweidach/rsp/abmeldunginsausland/start" },
  { ags: "09171121", office: "Verwaltungsgemeinschaft Unterneukirchen", query: "plz=84556&behoerde=35552740607&gemeinde=553968822672", leaveOnline: "https://serviceportal.komuna.net/unterneukirchen/rsp/abmeldunginsausland/start" },
  { ags: "09171122", office: "Verwaltungsgemeinschaft Kirchweidach", query: "plz=84558&behoerde=89219381612&gemeinde=570746599672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711229", leaveOnline: "https://serviceportal.komuna.net/kirchweidach/rsp/abmeldunginsausland/start" },
  { ags: "09171123", office: "Verwaltungsgemeinschaft Marktl - Öffentliche Sicherheit und Ordnung", query: "plz=84533&behoerde=71663715636&gemeinde=352635498672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711239", leaveOnline: "https://serviceportal.komuna.net/marktl/rsp/abmeldunginsausland/start" },
  { ags: "09171124", office: "Verwaltungsgemeinschaft Emmerting", query: "plz=84561&behoerde=40774809640&gemeinde=621079930672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgemmerting/bsp_abmeldung_ausland/" },
  { ags: "09171125", office: "Stadt Neuötting - Einwohnermeldeamt", query: "plz=84524&behoerde=98664576450&gemeinde=302302167672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711250" },
  { ags: "09171126", office: "Verwaltungsgemeinschaft Reischach", query: "plz=84567&behoerde=80219094674&gemeinde=704968815672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgreischach/bsp_abmeldung_ausland/" },
  { ags: "09171127", office: "Gemeinde Pleiskirchen", query: "plz=84568&behoerde=50663512680&gemeinde=721746592672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711270", leaveOnline: "https://www.buergerservice-portal.de/bayern/pleiskirchen/bsp_abmeldung_ausland/" },
  { ags: "09171129", office: "Verwaltungsgemeinschaft Reischach", query: "plz=84571&behoerde=92219010692&gemeinde=755302146672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgreischach/bsp_abmeldung_ausland/" },
  { ags: "09171130", office: "Verwaltungsgemeinschaft Marktl - Öffentliche Sicherheit und Ordnung", query: "plz=84533&behoerde=47774410726&gemeinde=369413275672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711239", leaveOnline: "https://serviceportal.komuna.net/marktl/rsp/abmeldunginsausland/start" },
  { ags: "09171131", office: "Gemeinde Teising - Einwohnermeldeamt, Gewerbe- und Sozialamt", query: "plz=84576&behoerde=87329922735&gemeinde=201635505672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711310", leaveOnline: "https://formular.komuna.net/intelliform/forms/teising/verwaltung/pool/abmeldung-ausland/index?x=1587854" },
  { ags: "09171132", office: "Stadt Töging a.Inn - Hauptamt", query: "plz=84513&behoerde=01997886456&gemeinde=8862857882-66", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711320", leaveOnline: "https://www.buergerservice-portal.de/bayern/toeginginn/bsp_abmeldung_ausland/" },
  { ags: "09171133", office: "Markt Tüßling - Einwohnermeldeamt; öffentl. Sicherheit und Ordnung; Gewerbeamt", query: "plz=84577&behoerde=09440995744&gemeinde=805635477672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711330", leaveOnline: "https://serviceportal.komuna.net/tuessling/rsp/abmeldunginsausland/start" },
  { ags: "09171134", office: "Verwaltungsgemeinschaft Kirchweidach", query: "plz=84558&behoerde=42996549744&gemeinde=587524376672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711229", leaveOnline: "https://serviceportal.komuna.net/kirchweidach/rsp/abmeldunginsausland/start" },
  { ags: "09171135", office: "Verwaltungsgemeinschaft Unterneukirchen", query: "plz=84579&behoerde=44996535747&gemeinde=822413254672", leaveOnline: "https://serviceportal.komuna.net/unterneukirchen/rsp/abmeldunginsausland/start" },
  { ags: "09171137", office: "Gemeinde Winhöring", query: "plz=84543&behoerde=60996423771&gemeinde=419746606672", ewa: "https://wohnsitzanmeldung.gov.de/?b=1711370" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAltoettingRecords(): HousingRecord[] {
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
