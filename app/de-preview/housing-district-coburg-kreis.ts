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
  { ags: "09473112", office: "Gemeinde Ahorn - Bürgerbüro", query: "plz=96482&behoerde=74331063489&gemeinde=472412204695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731120", leaveOnline: "https://www.buergerservice-portal.de/bayern/ahorn/bsp_abmeldung_ausland/" },
  { ags: "09473120", office: "Gemeinde Dörfles-Esbach - H 22 - Bürgerservice", query: "plz=96487&behoerde=87553076534&gemeinde=522745535695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731200" },
  { ags: "09473121", office: "Gemeinde Ebersdorf b.Coburg", query: "plz=96237&behoerde=88886400536&gemeinde=851634455694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731210" },
  { ags: "09473132", office: "Gemeinde Großheirath - Einwohnermeldeamt - Passamt", query: "plz=96269&behoerde=97441779574&gemeinde=019412225695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731320" },
  { ags: "09473134", office: "Verwaltungsgemeinschaft Grub a.Forst", query: "plz=96271&behoerde=31663995576&gemeinde=036190002695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrubforst/bsp_abmeldung_ausland/" },
  { ags: "09473138", office: "Gemeinde Itzgrund - Einwohnermelde-, Pass- und Gewerbeamt", query: "plz=96274&behoerde=99330538602&gemeinde=069745556695", leaveOnline: "https://www.buergerservice-portal.de/bayern/itzgrund/bsp_abmeldung_ausland/" },
  { ags: "09473141", office: "Gemeinde Lautertal - Einwohnermeldeamt", query: "plz=96486&behoerde=48219318626&gemeinde=505967758695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731410" },
  { ags: "09473144", office: "Gemeinde Meeder", query: "plz=96484&behoerde=90441478639&gemeinde=489189981695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731440", leaveOnline: "https://www.buergerservice-portal.de/bayern/meeder/bsp_abmeldung_ausland/" },
  { ags: "09473151", office: "Große Kreisstadt Neustadt b.Coburg - Einwohnermeldeamt", query: "plz=96465&behoerde=11331154470&gemeinde=405301096695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731510", leaveOnline: "https://www.buergerservice-portal.de/bayern/neustadtcob/bsp_abmeldung_ausland/" },
  { ags: "09473153", office: "Verwaltungsgemeinschaft Grub a.Forst", query: "plz=96489&behoerde=84996955656&gemeinde=539523312695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731349", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrubforst/bsp_abmeldung_ausland/" },
  { ags: "09473158", office: "Stadt Bad Rodach - Ordnungsamt", query: "plz=96476&behoerde=48220018475&gemeinde=438856650695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731580", leaveOnline: "https://www.buergerservice-portal.de/bayern/badrodach/bsp_abmeldung_ausland/" },
  { ags: "09473159", office: "Stadt Rödental", query: "plz=96472&behoerde=15331126476&gemeinde=422078873695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731590", leaveOnline: "https://formular.komuna.net/intelliform/forms/roedental/verwaltung/pool/abmeldung-ausland/index?x=4608134" },
  { ags: "09473165", office: "Stadt Seßlach - Einwohnermeldeamt", query: "plz=96145&behoerde=16664450478&gemeinde=163745598694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731650" },
  { ags: "09473166", office: "Gemeinde Sonnefeld - Einwohnermeldeamt", query: "plz=96242&behoerde=79329978723&gemeinde=868412232694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731660" },
  { ags: "09473170", office: "Gemeinde Untersiemau - Einwohnermelde- und Passamt", query: "plz=96253&behoerde=45663197748&gemeinde=918745563694" },
  { ags: "09473174", office: "Gemeinde Weidhausen b.Coburg", query: "plz=96279&behoerde=36885364760&gemeinde=120078887695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731740", leaveOnline: "https://www.buergerservice-portal.de/bayern/weidhausen/bsp_abmeldung_ausland/" },
  { ags: "09473175", office: "Gemeinde Weitramsdorf - Einwohnermeldeamt, Passamt, Bürgerbüro", query: "plz=96479&behoerde=55663127763&gemeinde=455634427695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4731750" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisCoburgRecords(): HousingRecord[] {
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
