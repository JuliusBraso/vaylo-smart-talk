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
  { ags: "09674111", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=97491&behoerde=58219948490&gemeinde=385078782697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
  { ags: "09674118", office: "Verwaltungsgemeinschaft Ebelsbach - Einwohnermelde- und Passamt", query: "plz=96151&behoerde=60775369519&gemeinde=230856706694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebelsbach/bsp_abmeldung_ausland/" },
  { ags: "09674120", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=97494&behoerde=64108679524&gemeinde=418634336697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
  { ags: "09674121", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=97496&behoerde=15108672526&gemeinde=435412113697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
  { ags: "09674129", office: "Verwaltungsgemeinschaft Ebelsbach - Einwohnermelde- und Passamt", query: "plz=97500&behoerde=21775292536&gemeinde=485745444697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebelsbach/bsp_abmeldung_ausland/" },
  { ags: "09674130", office: "Verwaltungsgemeinschaft Ebern", query: "plz=96106&behoerde=34886778455&gemeinde=945634497693", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebern/bsp_abmeldung_ausland/" },
  { ags: "09674133", office: "Stadt Eltmann", query: "plz=97483&behoerde=85886771456&gemeinde=317967674697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741330", leaveOnline: "https://serviceportal.komuna.net/eltmann/rsp/abmeldunginsausland/start" },
  { ags: "09674139", office: "Verwaltungsgemeinschaft Theres", query: "plz=97503&behoerde=04886288561&gemeinde=519300998697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741809" },
  { ags: "09674147", office: "Stadt Haßfurt", query: "plz=97437&behoerde=58997837466&gemeinde=116634350697", leaveOnline: "https://serviceportal.komuna.net/hassfurt/rsp/abmeldunginsausland/start" },
  { ags: "09674149", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=97461&behoerde=43553384468&gemeinde=234078789697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
  { ags: "09674153", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=97519&behoerde=10330111695&gemeinde=687078768697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
  { ags: "09674159", office: "Gemeinde Oberaurach", query: "plz=97514&behoerde=54108049660&gemeinde=636745437697", leaveOnline: "https://serviceportal.komuna.net/oberaurach/rsp/abmeldunginsausland/start" },
  { ags: "09674160", office: "Verwaltungsgemeinschaft Ebelsbach - Einwohnermelde- und Passamt", query: "plz=96166&behoerde=38886050612&gemeinde=398634476694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebelsbach/bsp_abmeldung_ausland/" },
  { ags: "09674163", office: "Gemeinde Knetzgau", query: "plz=97478&behoerde=07330482615&gemeinde=301189897697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741630", leaveOnline: "https://www.buergerservice-portal.de/bayern/knetzgau/bsp_abmeldung_ausland/" },
  { ags: "09674164", office: "Stadt Königsberg i.Bay.", query: "plz=97486&behoerde=83108896477&gemeinde=334745451697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741640" },
  { ags: "09674171", office: "Markt Maroldsweisach", query: "plz=96126&behoerde=05885931638&gemeinde=046301159694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741710", leaveOnline: "https://serviceportal.komuna.net/maroldsweisach/rsp/abmeldunginsausland/start" },
  { ags: "09674180", office: "Verwaltungsgemeinschaft Theres", query: "plz=97531&behoerde=05441023738&gemeinde=821300984697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741809" },
  { ags: "09674184", office: "Verwaltungsgemeinschaft Ebern", query: "plz=96176&behoerde=31885749677&gemeinde=532856692694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebern/bsp_abmeldung_ausland/" },
  { ags: "09674187", office: "Gemeinde Rauhenebrach", query: "plz=96181&behoerde=56663470689&gemeinde=583190023694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741870" },
  { ags: "09674190", office: "Verwaltungsgemeinschaft Ebern", query: "plz=96184&behoerde=59330118693&gemeinde=616745577694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebern/bsp_abmeldung_ausland/" },
  { ags: "09674195", office: "Gemeinde Sand a.Main", query: "plz=97522&behoerde=01552278707&gemeinde=720634322697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741950", leaveOnline: "https://serviceportal.komuna.net/sandamain/rsp/abmeldunginsausland/start" },
  { ags: "09674201", office: "Verwaltungsgemeinschaft Ebelsbach - Einwohnermelde- und Passamt", query: "plz=96188&behoerde=49774396729&gemeinde=667078908694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgebelsbach/bsp_abmeldung_ausland/" },
  { ags: "09674210", office: "Gemeinde Untermerzbach", query: "plz=96190&behoerde=28218758747&gemeinde=683856685694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6742100", leaveOnline: "https://serviceportal.komuna.net/untermerzbach/rsp/abmeldunginsausland/start" },
  { ags: "09674219", office: "Verwaltungsgemeinschaft Theres", query: "plz=97539&behoerde=79774186774&gemeinde=905189869697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741809" },
  { ags: "09674221", office: "Stadt Zeil a.Main - Öffentliche Sicherheit und Ordnung", query: "plz=97475&behoerde=72331077486&gemeinde=284412120697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6742210", leaveOnline: "https://serviceportal.komuna.net/zeilamain/rsp/abmeldunginsausland/start" },
  { ags: "09674223", office: "Verwaltungsgemeinschaft Hofheim i.UFr. - Bürgerservice (mit Ordnungswesen, Standesamt und Einwohnermeldeamt)", query: "plz=96126&behoerde=29775236548&gemeinde=063078936694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6741499" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisHassbergeRecords(): HousingRecord[] {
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
