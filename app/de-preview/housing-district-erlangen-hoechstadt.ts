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
  { ags: "09572111", office: "Gemeinde Adelsdorf - 23 Bürgerservice", query: "plz=91325&behoerde=06553293488&gemeinde=274968325683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721110" },
  { ags: "09572114", office: "Verwaltungsgemeinschaft Aurachtal", query: "plz=91086&behoerde=66219892502&gemeinde=352190590682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721149" },
  { ags: "09572115", office: "Stadt Baiersdorf - SG 11.6 - Einwohnermeldeamt / Passamt", query: "plz=91083&behoerde=43664611443&gemeinde=318635036682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721150", leaveOnline: "https://serviceportal.komuna.net/baiersdorf/rsp/abmeldunginsausland/start" },
  { ags: "09572119", office: "Gemeinde Bubenreuth", query: "plz=91088&behoerde=29219801522&gemeinde=368968367682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721190" },
  { ags: "09572120", office: "Verwaltungsgemeinschaft Uttenreuth", query: "plz=91054&behoerde=47330902524&gemeinde=167635043682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721589" },
  { ags: "09572121", office: "Markt Eckental - Einwohnermeldeamt", query: "plz=90542&behoerde=06330839538&gemeinde=748190618681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721210", leaveOnline: "https://serviceportal.komuna.net/eckental/rsp/abmeldunginsausland/start" },
  { ags: "09572126", office: "Verwaltungsgemeinschaft Höchstadt a.d.Aisch", query: "plz=91350&behoerde=29664009573&gemeinde=476301649683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstadtaisch/bsp_abmeldung_ausland/" },
  { ags: "09572127", office: "Verwaltungsgemeinschaft Heßdorf", query: "plz=91091&behoerde=63886225574&gemeinde=402523921682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghessdorf/bsp_abmeldung_ausland/" },
  { ags: "09572130", office: "Gemeinde Hemhofen", query: "plz=91334&behoerde=55108392586&gemeinde=342079433683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721300", leaveOnline: "https://www.buergerservice-portal.de/bayern/hemhofen/bsp_abmeldung_ausland/" },
  { ags: "09572131", office: "Markt Heroldsberg", query: "plz=90562&behoerde=39663939588&gemeinde=832079503681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721310", leaveOnline: "https://formular.komuna.net/intelliform/forms/heroldsberg/verwaltung/pool/abmeldung-ausland/index?x=5597854" },
  { ags: "09572132", office: "Stadt Herzogenaurach", query: "plz=91074&behoerde=52331217456&gemeinde=184412820682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721320" },
  { ags: "09572133", office: "Verwaltungsgemeinschaft Heßdorf", query: "plz=91093&behoerde=89997270588&gemeinde=419301698682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghessdorf/bsp_abmeldung_ausland/" },
  { ags: "09572135", office: "Stadt Höchstadt a.d.Aisch - Einwohnerwesen", query: "plz=91315&behoerde=69775656457&gemeinde=224634994683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721352" },
  { ags: "09572137", office: "Gemeinde Kalchreuth", query: "plz=90562&behoerde=17441639605&gemeinde=848857280681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721370", leaveOnline: "https://www.buergerservice-portal.de/bayern/kalchreuth/bsp_abmeldung_ausland/" },
  { ags: "09572139", office: "Verwaltungsgemeinschaft Höchstadt a.d.Aisch", query: "plz=91475&behoerde=67663743630&gemeinde=979634959683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstadtaisch/bsp_abmeldung_ausland/" },
  { ags: "09572141", office: "Verwaltungsgemeinschaft Uttenreuth", query: "plz=91080&behoerde=89108154637&gemeinde=268301705682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721589" },
  { ags: "09572142", office: "Gemeinde Möhrendorf", query: "plz=91096&behoerde=60885896645&gemeinde=452857252682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721420", leaveOnline: "https://serviceportal.komuna.net/moehrendorf/rsp/abmeldunginsausland/start" },
  { ags: "09572143", office: "Verwaltungsgemeinschaft Höchstadt a.d.Aisch", query: "plz=96172&behoerde=46108105648&gemeinde=482523361694", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstadtaisch/bsp_abmeldung_ausland/" },
  { ags: "09572147", office: "Verwaltungsgemeinschaft Aurachtal", query: "plz=91097&behoerde=23885805665&gemeinde=469635029682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721149" },
  { ags: "09572149", office: "Gemeinde Röttenbach", query: "plz=91341&behoerde=98218968701&gemeinde=392412764683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721490" },
  { ags: "09572154", office: "Verwaltungsgemeinschaft Uttenreuth", query: "plz=91080&behoerde=46441086724&gemeinde=285079482682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721589" },
  { ags: "09572158", office: "Verwaltungsgemeinschaft Uttenreuth", query: "plz=91080&behoerde=96663190749&gemeinde=301857259682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721589" },
  { ags: "09572159", office: "Verwaltungsgemeinschaft Höchstadt a.d.Aisch", query: "plz=91487&behoerde=30885406751&gemeinde=113857175684", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721359", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstadtaisch/bsp_abmeldung_ausland/" },
  { ags: "09572160", office: "Markt Wachenroth", query: "plz=96193&behoerde=32218730753&gemeinde=717412239694", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721600", leaveOnline: "https://serviceportal.komuna.net/wachenroth/rsp/abmeldunginsausland/start" },
  { ags: "09572164", office: "Markt Weisendorf", query: "plz=91085&behoerde=54996465762&gemeinde=335412813682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5721640" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisErlangenHoechstadtRecords(): HousingRecord[] {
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
