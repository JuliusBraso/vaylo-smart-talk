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
  { ags: "09671111", office: "Stadt Alzenau", query: "plz=63755&behoerde=57775740439&gemeinde=6096105582251", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711110", leaveOnline: "https://serviceportal.komuna.net/alzenau/rsp/abmeldunginsausland/start" },
  { ags: "09671112", office: "Gemeinde Bessenbach - Aufgabenbereich 21 - Ordnungswesen", query: "plz=63856&behoerde=06442066513&gemeinde=993858015665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711120" },
  { ags: "09671113", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63825&behoerde=92330937516&gemeinde=742191360665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671114", office: "Gemeinde Karlstein a.Main", query: "plz=63791&behoerde=85219409606&gemeinde=624746921665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711140", leaveOnline: "https://serviceportal.komuna.net/karlstein/rsp/abmeldunginsausland/start" },
  { ags: "09671119", office: "Gemeinde Geiselbach", query: "plz=63826&behoerde=56552943563&gemeinde=809302468665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711190", leaveOnline: "https://www.buergerservice-portal.de/bayern/geiselbach/bsp_abmeldung_ausland/" },
  { ags: "09671120", office: "Gemeinde Glattbach - Bürgerservicebüro", query: "plz=63864&behoerde=09552922568&gemeinde=060969123666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711200", leaveOnline: "https://www.buergerservice-portal.de/bayern/glattbach/bsp_abmeldung_ausland/" },
  { ags: "09671121", office: "Markt Goldbach", query: "plz=63773&behoerde=43775138569&gemeinde=574413590665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711210", leaveOnline: "https://serviceportal.komuna.net/goldbach/rsp/abmeldunginsausland/start" },
  { ags: "09671122", office: "Markt Großostheim - Einwohnermelde-/Sozial-/Gewerbeamt", query: "plz=63762&behoerde=81330664575&gemeinde=540858036665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711220" },
  { ags: "09671124", office: "Gemeinde Haibach - Einwohnermeldeamt", query: "plz=63808&behoerde=00775089580&gemeinde=675080252665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711240", leaveOnline: "https://serviceportal.komuna.net/haibach/rsp/abmeldunginsausland/start" },
  { ags: "09671126", office: "Verwaltungsgemeinschaft Heigenbrücken", query: "plz=63869&behoerde=04108399585&gemeinde=111302454666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711269" },
  { ags: "09671127", office: "Verwaltungsgemeinschaft Mespelbrunn", query: "plz=63872&behoerde=37663953585&gemeinde=144858008666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmespelbrunn/bsp_abmeldung_ausland/" },
  { ags: "09671128", office: "Verwaltungsgemeinschaft Heigenbrücken", query: "plz=63871&behoerde=04775061586&gemeinde=128080231666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711269" },
  { ags: "09671130", office: "Markt Hösbach", query: "plz=63768&behoerde=95330566596&gemeinde=557635813665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711300", leaveOnline: "https://www.buergerservice-portal.de/bayern/hoesbach/bsp_abmeldung_ausland/" },
  { ags: "09671133", office: "Gemeinde Johannesberg - Einwohnermeldeamt", query: "plz=63867&behoerde=33552754604&gemeinde=077746900666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711330", leaveOnline: "https://www.buergerservice-portal.de/bayern/johannesberg/bsp_abmeldung_ausland/" },
  { ags: "09671134", office: "Gemeinde Kahl a.Main", query: "plz=63796&behoerde=83886085604&gemeinde=641524698665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711340", leaveOnline: "https://www.buergerservice-portal.de/bayern/kahlmain/bsp_abmeldung_ausland/" },
  { ags: "09671135", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63828&behoerde=89886043613&gemeinde=826080245665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671136", office: "Gemeinde Kleinostheim", query: "plz=63801&behoerde=23441597614&gemeinde=658302475665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711360" },
  { ags: "09671138", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63829&behoerde=26774907619&gemeinde=842858022665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671139", office: "Gemeinde Laufach", query: "plz=63846&behoerde=81108210625&gemeinde=943524684665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711390" },
  { ags: "09671140", office: "Gemeinde Mainaschaff", query: "plz=63814&behoerde=18663736632&gemeinde=708635806665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711400", leaveOnline: "https://www.buergerservice-portal.de/bayern/mainaschaff/bsp_abmeldung_ausland/" },
  { ags: "09671141", office: "Verwaltungsgemeinschaft Mespelbrunn", query: "plz=63875&behoerde=91774802641&gemeinde=178413562666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmespelbrunn/bsp_abmeldung_ausland/" },
  { ags: "09671143", office: "Markt Mömbris", query: "plz=63776&behoerde=77663673645&gemeinde=591191367665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711430" },
  { ags: "09671148", office: "Gemeinde Rothenbuch", query: "plz=63860&behoerde=14330083701&gemeinde=027413569666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711480", leaveOnline: "https://www.buergerservice-portal.de/bayern/rothenbuch/bsp_abmeldung_ausland/" },
  { ags: "09671150", office: "Gemeinde Sailauf - Einwohnermeldeamt, Passamt, Amtsblatt, Fundsachen", query: "plz=63877&behoerde=84107839705&gemeinde=195191339666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711500" },
  { ags: "09671152", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63825&behoerde=05552250713&gemeinde=758969137665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671153", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63825&behoerde=28996647723&gemeinde=775746914665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671155", office: "Markt Stockstadt a.Main", query: "plz=63811&behoerde=16885504730&gemeinde=691858029665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711550", leaveOnline: "https://www.buergerservice-portal.de/bayern/stockstadtmain/bsp_abmeldung_ausland/" },
  { ags: "09671156", office: "Gemeinde Waldaschaff", query: "plz=63857&behoerde=99996500754&gemeinde=010635792666", leaveOnline: "https://serviceportal.komuna.net/waldaschaff/rsp/abmeldunginsausland/start" },
  { ags: "09671157", office: "Gemeinde Weibersbrunn", query: "plz=63879&behoerde=52996479759&gemeinde=211969116666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711570" },
  { ags: "09671159", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63825&behoerde=90552005765&gemeinde=792524691665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
  { ags: "09671160", office: "Verwaltungsgemeinschaft Mespelbrunn", query: "plz=63874&behoerde=00997543530&gemeinde=161635785666", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmespelbrunn/bsp_abmeldung_ausland/" },
  { ags: "09671162", office: "Verwaltungsgemeinschaft Schöllkrippen - Melde - und Passwesen", query: "plz=63831&behoerde=24774221767&gemeinde=859635799665", ewa: "https://wohnsitzanmeldung.gov.de/?b=6711529", leaveOnline: "https://serviceportal.komuna.net/schoellkrippen/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAschaffenburgRecords(): HousingRecord[] {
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
