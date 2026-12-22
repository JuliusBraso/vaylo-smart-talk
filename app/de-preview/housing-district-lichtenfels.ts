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
  { ags: "09478111", office: "Gemeinde Altenkunstadt - Hauptverwaltung / Paß-, Melde- und Standesamt", query: "plz=96264&behoerde=44108819494&gemeinde=985856671694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781110" },
  { ags: "09478116", office: "Stadt Burgkunstadt - Einwohnermelde- und Passamt, Rentenversicherungsamt, Fundamt", query: "plz=96224&behoerde=44331273444&gemeinde=818078901694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781160", leaveOnline: "https://www.buergerservice-portal.de/bayern/burgkunstadt/bsp_abmeldung_ausland/" },
  { ags: "09478120", office: "Markt Ebensfeld - Einwohnermeldeamt, Ordnungsamt", query: "plz=96250&behoerde=38553069536&gemeinde=901967786694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781200", leaveOnline: "https://serviceportal.komuna.net/ebensfeld/rsp/abmeldunginsausland/start" },
  { ags: "09478127", office: "Verwaltungsgemeinschaft Hochstadt-Marktzeuln - Melde- /Pass- und Gewerbeamt", query: "plz=96272&behoerde=75219479591&gemeinde=052967779695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781449", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghochstadtmarktzeuln/bsp_abmeldung_ausland/" },
  { ags: "09478139", office: "Stadt Lichtenfels - Sachbereich Einwohnermeldeamt und Bürgerservice", query: "plz=96215&behoerde=54997865460&gemeinde=801301124694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781390", leaveOnline: "https://serviceportal.komuna.net/lichtenfels/rsp/abmeldunginsausland/start" },
  { ags: "09478143", office: "Verwaltungsgemeinschaft Redwitz a.d.Rodach - Einwohnermeldeamt/Ordnungsamt", query: "plz=96257&behoerde=54885938636&gemeinde=935523340694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgredwitz/bsp_abmeldung_ausland/" },
  { ags: "09478144", office: "Verwaltungsgemeinschaft Hochstadt-Marktzeuln - Melde- /Pass- und Gewerbeamt", query: "plz=96275&behoerde=72330377637&gemeinde=086523333695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781449", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghochstadtmarktzeuln/bsp_abmeldung_ausland/" },
  { ags: "09478145", office: "Gemeinde Michelau i.OFr.", query: "plz=96247&behoerde=42108133642&gemeinde=885190009694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781450" },
  { ags: "09478155", office: "Verwaltungsgemeinschaft Redwitz a.d.Rodach - Einwohnermeldeamt/Ordnungsamt", query: "plz=96257&behoerde=40552355690&gemeinde=952301117694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781559", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgredwitz/bsp_abmeldung_ausland/" },
  { ags: "09478165", office: "Stadt Bad Staffelstein - Einwohnermeldeamt", query: "plz=96231&behoerde=50220004478&gemeinde=1445745724-69" },
  { ags: "09478176", office: "Stadt Weismain - Einwohnermeldeamt", query: "plz=96260&behoerde=19331098482&gemeinde=969078894694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4781760" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisLichtenfelsRecords(): HousingRecord[] {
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
