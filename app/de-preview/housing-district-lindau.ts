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
  { ags: "09776111", office: "Gemeinde Bodolz", query: "plz=88131&behoerde=26553153518&gemeinde=372412904680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761110" },
  { ags: "09776112", office: "Verwaltungsgemeinschaft Argental", query: "plz=88167&behoerde=42441814567&gemeinde=540190674680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgargental/bsp_abmeldung_ausland/" },
  { ags: "09776113", office: "Verwaltungsgemeinschaft Argental", query: "plz=88167&behoerde=48441772576&gemeinde=556968451680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgargental/bsp_abmeldung_ausland/" },
  { ags: "09776114", office: "Markt Heimenkirch - Einwohnermeldeamt", query: "plz=88178&behoerde=54441730585&gemeinde=657635113680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761140", leaveOnline: "https://serviceportal.komuna.net/heimenkirch/rsp/abmeldunginsausland/start" },
  { ags: "09776115", office: "Verwaltungsgemeinschaft Sigmarszell", query: "plz=88138&behoerde=06108385588&gemeinde=405968458680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761269", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsigmarszell/bsp_abmeldung_ausland/" },
  { ags: "09776116", office: "Große Kreisstadt Lindau (Bodensee)", query: "plz=88131&behoerde=61109050444&gemeinde=389190681680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761160", leaveOnline: "https://serviceportal.komuna.net/lindau/rsp/abmeldunginsausland/start" },
  { ags: "09776117", office: "Stadt Lindenberg i.Allgäu", query: "plz=88161&behoerde=78553489445&gemeinde=523412897680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761170", leaveOnline: "https://serviceportal.komuna.net/lindenberg/rsp/abmeldunginsausland/start" },
  { ags: "09776118", office: "Verwaltungsgemeinschaft Argental", query: "plz=88167&behoerde=85108182631&gemeinde=573746228680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgargental/bsp_abmeldung_ausland/" },
  { ags: "09776120", office: "Gemeinde Nonnenhorn - Einwohnermeldeamt, Fundamt, Renten, öffentliche Sicherheit und Ordnung, Passamt", query: "plz=88149&behoerde=69552502658&gemeinde=506635120680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761200" },
  { ags: "09776121", office: "Verwaltungsgemeinschaft Stiefenhofen", query: "plz=88179&behoerde=40663582665&gemeinde=674412890680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761279", leaveOnline: "https://serviceportal.komuna.net/stiefenhofen/rsp/abmeldunginsausland/start" },
  { ags: "09776122", office: "Gemeinde Opfenbach", query: "plz=88145&behoerde=27219115670&gemeinde=473079566680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761220", leaveOnline: "https://serviceportal.komuna.net/opfenbach/rsp/abmeldunginsausland/start" },
  { ags: "09776124", office: "Verwaltungsgemeinschaft Argental", query: "plz=88167&behoerde=97552306700&gemeinde=590524005680", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgargental/bsp_abmeldung_ausland/" },
  { ags: "09776125", office: "Markt Scheidegg", query: "plz=88175&behoerde=86107825708&gemeinde=640857336680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761250", leaveOnline: "https://formular.komuna.net/intelliform/forms/scheidegg/verwaltung/pool/abmeldung-ausland/index?x=7637794" },
  { ags: "09776126", office: "Verwaltungsgemeinschaft Sigmarszell", query: "plz=88138&behoerde=61218877721&gemeinde=422746235680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761269", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsigmarszell/bsp_abmeldung_ausland/" },
  { ags: "09776127", office: "Verwaltungsgemeinschaft Stiefenhofen", query: "plz=88167&behoerde=66552173729&gemeinde=607301782680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761279", leaveOnline: "https://serviceportal.komuna.net/stiefenhofen/rsp/abmeldunginsausland/start" },
  { ags: "09776128", office: "Gemeinde Wasserburg (Bodensee)", query: "plz=88142&behoerde=52329817758&gemeinde=456301789680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761280", leaveOnline: "https://www.buergerservice-portal.de/bayern/wasserburgbodensee/bsp_abmeldung_ausland/" },
  { ags: "09776129", office: "Markt Weiler-Simmerberg", query: "plz=88171&behoerde=21440911762&gemeinde=5291217194250", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761290", leaveOnline: "https://serviceportal.komuna.net/weilersimmerberg/rsp/abmeldunginsausland/start" },
  { ags: "09776130", office: "Verwaltungsgemeinschaft Sigmarszell", query: "plz=88138&behoerde=22107573763&gemeinde=439524012680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761269", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsigmarszell/bsp_abmeldung_ausland/" },
  { ags: "09776131", office: "Gemeinde Hergatz", query: "plz=88145&behoerde=89330608587&gemeinde=489857343680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7761310", leaveOnline: "https://serviceportal.komuna.net/hergatz/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisLindauRecords(): HousingRecord[] {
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
