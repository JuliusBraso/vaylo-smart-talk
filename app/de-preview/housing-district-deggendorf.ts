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
  { ags: "09271111", office: "Gemeinde Aholming", query: "plz=94527&behoerde=57553286489&gemeinde=428967947691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711110", leaveOnline: "https://www.buergerservice-portal.de/bayern/aholming/bsp_abmeldung_ausland/" },
  { ags: "09271113", office: "Gemeinde Auerbach", query: "plz=94530&behoerde=48775453501&gemeinde=462523501691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711130", leaveOnline: "https://www.buergerservice-portal.de/bayern/auerbachdeg/bsp_abmeldung_ausland/" },
  { ags: "09271114", office: "Verwaltungsgemeinschaft Schöllnach", query: "plz=94532&behoerde=82997669502&gemeinde=479301278691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711499", leaveOnline: "https://serviceportal.komuna.net/schoellnach/rsp/abmeldunginsausland/start" },
  { ags: "09271116", office: "Gemeinde Bernried", query: "plz=94505&behoerde=89664289512&gemeinde=220968003690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711160", leaveOnline: "https://www.buergerservice-portal.de/bayern/bernriednb/bsp_abmeldung_ausland/" },
  { ags: "09271118", office: "Verwaltungsgemeinschaft Moos", query: "plz=94533&behoerde=13775348524&gemeinde=496079055691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmoos/bsp_abmeldung_ausland/" },
  { ags: "09271119", office: "Große Kreisstadt Deggendorf", query: "plz=94469&behoerde=79220151446&gemeinde=177301292691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711190", leaveOnline: "https://www.buergerservice-portal.de/bayern/deggendorf/bsp_abmeldung_ausland/" },
  { ags: "09271122", office: "Gemeinde Grafling", query: "plz=94539&behoerde=78664016571&gemeinde=563190163691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711220", leaveOnline: "https://www.buergerservice-portal.de/bayern/grafling/bsp_abmeldung_ausland/" },
  { ags: "09271123", office: "Verwaltungsgemeinschaft Lalling", query: "plz=94541&behoerde=79330678572&gemeinde=579967940691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglalling/bsp_abmeldung_ausland/" },
  { ags: "09271125", office: "Markt Hengersberg", query: "plz=94491&behoerde=22219500587&gemeinde=261190177691", leaveOnline: "https://serviceportal.komuna.net/hengersberg/rsp/abmeldunginsausland/start" },
  { ags: "09271126", office: "Verwaltungsgemeinschaft Lalling", query: "plz=94551&behoerde=12775005598&gemeinde=697412379691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglalling/bsp_abmeldung_ausland/" },
  { ags: "09271127", office: "Gemeinde Iggensbach", query: "plz=94547&behoerde=13441667599&gemeinde=647079048691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711270", leaveOnline: "https://www.buergerservice-portal.de/bayern/iggensbach/bsp_abmeldung_ausland/" },
  { ags: "09271128", office: "Gemeinde Künzing", query: "plz=94550&behoerde=11330454621&gemeinde=680634602691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711280", leaveOnline: "https://serviceportal.komuna.net/kuenzing/rsp/abmeldunginsausland/start" },
  { ags: "09271130", office: "Verwaltungsgemeinschaft Lalling", query: "plz=94551&behoerde=28774893622&gemeinde=714190156691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglalling/bsp_abmeldung_ausland/" },
  { ags: "09271132", office: "Markt Metten", query: "plz=94526&behoerde=08552579642&gemeinde=412190170691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711320" },
  { ags: "09271135", office: "Verwaltungsgemeinschaft Moos", query: "plz=94554&behoerde=78330335646&gemeinde=747745710691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmoos/bsp_abmeldung_ausland/" },
  { ags: "09271138", office: "Gemeinde Niederalteich", query: "plz=94557&behoerde=51441401656&gemeinde=244412400691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711380", leaveOnline: "https://www.buergerservice-portal.de/bayern/niederalteich/bsp_abmeldung_ausland/" },
  { ags: "09271139", office: "Verwaltungsgemeinschaft Oberpöring", query: "plz=94562&behoerde=07108028665&gemeinde=814856818691", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberpoering/bsp_abmeldung_ausland/" },
  { ags: "09271140", office: "Gemeinde Offenberg", query: "plz=94560&behoerde=09774676669&gemeinde=798079041691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711400", leaveOnline: "https://www.buergerservice-portal.de/bayern/offenberg/bsp_abmeldung_ausland/" },
  { ags: "09271141", office: "Stadt Osterhofen", query: "plz=94486&behoerde=89220081461&gemeinde=227634623691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711410", leaveOnline: "https://www.buergerservice-portal.de/bayern/osterhofen/bsp_abmeldung_ausland/" },
  { ags: "09271143", office: "Verwaltungsgemeinschaft Oberpöring", query: "plz=94563&behoerde=94996885671&gemeinde=831634595691", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberpoering/bsp_abmeldung_ausland/" },
  { ags: "09271146", office: "Stadt Plattling", query: "plz=94447&behoerde=24775621465&gemeinde=160523515691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711460" },
  { ags: "09271148", office: "Verwaltungsgemeinschaft Lalling", query: "plz=94571&behoerde=52552271708&gemeinde=881967926691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglalling/bsp_abmeldung_ausland/" },
  { ags: "09271149", office: "Verwaltungsgemeinschaft Schöllnach", query: "plz=94508&behoerde=22330027713&gemeinde=345079062691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711499", leaveOnline: "https://serviceportal.komuna.net/schoellnach/rsp/abmeldunginsausland/start" },
  { ags: "09271151", office: "Gemeinde Stephansposching", query: "plz=94569&behoerde=16218842729&gemeinde=865190149691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711510", leaveOnline: "https://www.buergerservice-portal.de/bayern/stephansposching/bsp_abmeldung_ausland/" },
  { ags: "09271152", office: "Verwaltungsgemeinschaft Oberpöring", query: "plz=94574&behoerde=17440939756&gemeinde=915523480691", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgoberpoering/bsp_abmeldung_ausland/" },
  { ags: "09271153", office: "Markt Winzer", query: "plz=94577&behoerde=61663085772&gemeinde=949079034691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2711530", leaveOnline: "https://www.buergerservice-portal.de/bayern/winzer/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisDeggendorfRecords(): HousingRecord[] {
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
