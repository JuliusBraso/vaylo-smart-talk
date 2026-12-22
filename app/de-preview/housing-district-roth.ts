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
  { ags: "09576111", office: "Stadt Abenberg - Einwohnermeldeamt", query: "plz=91183&behoerde=40997963439&gemeinde=670968353682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761110", leaveOnline: "https://serviceportal.komuna.net/abenberg/rsp/abmeldunginsausland/start" },
  { ags: "09576113", office: "Markt Allersberg", query: "plz=90584&behoerde=93108826492&gemeinde=915968388681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761130", leaveOnline: "https://www.buergerservice-portal.de/bayern/allersberg/bsp_abmeldung_ausland/" },
  { ags: "09576117", office: "Gemeinde Büchenbach", query: "plz=91186&behoerde=80219794523&gemeinde=687746130682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761170", leaveOnline: "https://www.buergerservice-portal.de/bayern/buechenbach/bsp_abmeldung_ausland/" },
  { ags: "09576121", office: "Gemeinde Georgensgmünd", query: "plz=91166&behoerde=90775159564&gemeinde=587079468682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761210", leaveOnline: "https://www.buergerservice-portal.de/bayern/georgensgmuend/bsp_abmeldung_ausland/" },
  { ags: "09576122", office: "Stadt Greding", query: "plz=91171&behoerde=14109029449&gemeinde=603857245682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761220", leaveOnline: "https://serviceportal.komuna.net/greding/rsp/abmeldunginsausland/start" },
  { ags: "09576126", office: "Stadt Heideck", query: "plz=91180&behoerde=66442346452&gemeinde=654190576682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761260", leaveOnline: "https://www.buergerservice-portal.de/bayern/heideck/bsp_abmeldung_ausland/" },
  { ags: "09576127", office: "Stadt Hilpoltstein", query: "plz=91161&behoerde=50331231453&gemeinde=570301691682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761270", leaveOnline: "https://formular.komuna.net/intelliform/forms/hilpoltstein/verwaltung/pool/abmeldung-ausland/index?x=5637814" },
  { ags: "09576128", office: "Gemeinde Kammerstein", query: "plz=91126&behoerde=84552747605&gemeinde=536746137682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761280", leaveOnline: "https://www.buergerservice-portal.de/bayern/kammerstein/bsp_abmeldung_ausland/" },
  { ags: "09576132", office: "Markt Schwanstetten - Bürgerservice", query: "plz=90596&behoerde=91441121716&gemeinde=999857273681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761320", leaveOnline: "https://www.buergerservice-portal.de/bayern/schwanstetten/bsp_abmeldung_ausland/" },
  { ags: "09576137", office: "Gemeinde Rednitzhembach", query: "plz=91126&behoerde=23774578690&gemeinde=503190583682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761370", leaveOnline: "https://serviceportal.komuna.net/rednitzhembach/rsp/abmeldunginsausland/start" },
  { ags: "09576141", office: "Gemeinde Röttenbach", query: "plz=91187&behoerde=14996745702&gemeinde=704523907682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761410", leaveOnline: "https://serviceportal.komuna.net/roettenbach/rsp/abmeldunginsausland/start" },
  { ags: "09576142", office: "Gemeinde Rohr", query: "plz=91189&behoerde=79441205698&gemeinde=721301684682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761420", leaveOnline: "https://www.buergerservice-portal.de/bayern/rohrmfr/bsp_abmeldung_ausland/" },
  { ags: "09576143", office: "Stadt Roth - Bürgerbüro", query: "plz=91154&behoerde=56997851463&gemeinde=553523914682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761430", leaveOnline: "https://www.buergerservice-portal.de/bayern/roth/bsp_abmeldung_ausland/" },
  { ags: "09576147", office: "Stadt Spalt - Einwohnermeldeamt", query: "plz=91174&behoerde=42220060466&gemeinde=620635022682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761470", leaveOnline: "https://serviceportal.komuna.net/spalt/rsp/abmeldunginsausland/start" },
  { ags: "09576148", office: "Markt Thalmässing", query: "plz=91177&behoerde=21552138737&gemeinde=637412799682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761480", leaveOnline: "https://www.buergerservice-portal.de/bayern/thalmaessing/bsp_abmeldung_ausland/" },
  { ags: "09576151", office: "Markt Wendelstein - Einwohner-/Passamt, Bürgerbüro", query: "plz=90530&behoerde=05996458764&gemeinde=714635064681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5761510", leaveOnline: "https://www.buergerservice-portal.de/bayern/wendelstein/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisRothRecords(): HousingRecord[] {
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
