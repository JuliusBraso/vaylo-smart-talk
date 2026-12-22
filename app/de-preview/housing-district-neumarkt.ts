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
  { ags: "09373112", office: "Stadt Berching - Einwohnermelde- und Gewerbeamt", query: "plz=92334&behoerde=24886848440&gemeinde=211079300686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731120" },
  { ags: "09373113", office: "Gemeinde Berg b.Neumarkt i.d.OPf. - Bürgerbüro", query: "plz=92348&behoerde=54775411510&gemeinde=278190408686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731130", leaveOnline: "https://serviceportal.komuna.net/bergbneumarkt/rsp/abmeldunginsausland/start" },
  { ags: "09373114", office: "Verwaltungsgemeinschaft Neumarkt i.d.OPf.", query: "plz=92361&behoerde=39330958512&gemeinde=362079293686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731479", leaveOnline: "https://serviceportal.komuna.net/neumarktiopf_vg/rsp/abmeldunginsausland/start" },
  { ags: "09373115", office: "Markt Breitenbrunn - Einwohnermeldeamt/Allgemeine Verwaltung", query: "plz=92363&behoerde=11108700520&gemeinde=378857070686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731150", leaveOnline: "https://serviceportal.komuna.net/breitenbrunn/rsp/abmeldunginsausland/start" },
  { ags: "09373119", office: "Gemeinde Deining - Einwohnermeldeamt / Passamt", query: "plz=92364&behoerde=34553097530&gemeinde=395634847686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731190", leaveOnline: "https://www.buergerservice-portal.de/bayern/deining/bsp_abmeldung_ausland/" },
  { ags: "09373121", office: "Stadt Dietfurt a.d.Altmühl", query: "plz=92345&behoerde=63109036447&gemeinde=2872301677-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731210", leaveOnline: "https://serviceportal.komuna.net/dietfurt/rsp/abmeldunginsausland/start" },
  { ags: "09373126", office: "Stadt Freystadt - Sachgebiet 11 Bürgerdienstleistungen", query: "plz=92342&behoerde=32886792452&gemeinde=244634854686" },
  { ags: "09373134", office: "Markt Hohenfels", query: "plz=92366&behoerde=09441695593&gemeinde=412412624686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731340", leaveOnline: "https://formular.komuna.net/intelliform/forms/hohenfels/verwaltung/pool/abmeldung-ausland/index?x=3607884" },
  { ags: "09373140", office: "Markt Lauterhofen - Einwohnermeldeamt", query: "plz=92283&behoerde=31441541626&gemeinde=076857084686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731400", leaveOnline: "https://serviceportal.komuna.net/lauterhofen/rsp/abmeldunginsausland/start" },
  { ags: "09373143", office: "Markt Lupburg - Einwohnermeldeamt", query: "plz=92331&behoerde=34774851631&gemeinde=194301523686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731430", leaveOnline: "https://serviceportal.komuna.net/lupburg/rsp/abmeldunginsausland/start" },
  { ags: "09373146", office: "Gemeinde Mühlhausen", query: "plz=92360&behoerde=29330328648&gemeinde=345301516686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731460", leaveOnline: "https://serviceportal.komuna.net/muehlhausen/rsp/abmeldunginsausland/start" },
  { ags: "09373147", office: "Große Kreisstadt Neumarkt i.d.OPf. - Einwohnermeldeamt", query: "plz=92318&behoerde=91886729465&gemeinde=2472105750251", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731472" },
  { ags: "09373151", office: "Stadt Parsberg", query: "plz=92331&behoerde=77775600469&gemeinde=177523746686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731510", leaveOnline: "https://serviceportal.komuna.net/parsberg/rsp/abmeldunginsausland/start" },
  { ags: "09373153", office: "Verwaltungsgemeinschaft Neumarkt i.d.OPf.", query: "plz=92367&behoerde=99663519678&gemeinde=429190401686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731479", leaveOnline: "https://serviceportal.komuna.net/neumarktiopf_vg/rsp/abmeldunginsausland/start" },
  { ags: "09373155", office: "Markt Postbauer-Heng - Bürgerbüro, Einwohnermelde- und Gewerbeamt", query: "plz=92353&behoerde=35885721683&gemeinde=294968185686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731550", leaveOnline: "https://serviceportal.komuna.net/postbauerheng/rsp/abmeldunginsausland/start" },
  { ags: "09373156", office: "Markt Pyrbaum - Bürgerbüro, Einwohnermeldeamt", query: "plz=90602&behoerde=04996815687&gemeinde=033412827682", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731560", leaveOnline: "https://serviceportal.komuna.net/pyrbaum/rsp/abmeldunginsausland/start" },
  { ags: "09373159", office: "Verwaltungsgemeinschaft Neumarkt i.d.OPf.", query: "plz=92369&behoerde=26996661720&gemeinde=445968178686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731479", leaveOnline: "https://serviceportal.komuna.net/neumarktiopf_vg/rsp/abmeldunginsausland/start" },
  { ags: "09373160", office: "Gemeinde Seubersdorf i.d.OPf. - Einwohnermeldeamt", query: "plz=92358&behoerde=60552215720&gemeinde=328523739686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731600", leaveOnline: "https://serviceportal.komuna.net/seubersdorf/rsp/abmeldunginsausland/start" },
  { ags: "09373167", office: "Stadt Velburg", query: "plz=92355&behoerde=17331112479&gemeinde=311745962686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3731670", leaveOnline: "https://formular.komuna.net/intelliform/forms/velburg/verwaltung/pool/abmeldung-ausland/index?x=3608214" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNeumarktRecords(): HousingRecord[] {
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
