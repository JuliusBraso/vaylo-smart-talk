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
  { ags: "09172111", office: "Gemeinde Ainring", query: "plz=83404&behoerde=08553279491&gemeinde=382968969669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721110", leaveOnline: "https://formular.komuna.net/intelliform/forms/ainring/verwaltung/pool/abmeldung-ausland/index?x=1597654" },
  { ags: "09172112", office: "Gemeinde Anger", query: "plz=83454&behoerde=79664359497&gemeinde=500413408669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721120", leaveOnline: "https://serviceportal.komuna.net/anger/rsp/abmeldunginsausland/start" },
  { ags: "09172114", office: "Große Kreisstadt Bad Reichenhall", query: "plz=83435&behoerde=75886841441&gemeinde=466857854669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721140" },
  { ags: "09172115", office: "Gemeinde Bayerisch Gmain", query: "plz=83457&behoerde=70219864508&gemeinde=517191185669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721150", leaveOnline: "https://www.buergerservice-portal.de/bayern/bayerischgmain/bsp_abmeldung_ausland/" },
  { ags: "09172116", office: "Markt Berchtesgaden", query: "plz=83471&behoerde=04442080510&gemeinde=567524516669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721160", leaveOnline: "https://www.buergerservice-portal.de/bayern/berchtesgaden/bsp_abmeldung_ausland/" },
  { ags: "09172117", office: "Gemeinde Bischofswiesen - Bürgerbüro", query: "plz=83483&behoerde=25219829516&gemeinde=584302293669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721170", leaveOnline: "https://www.buergerservice-portal.de/bayern/bischofswiesen/bsp_abmeldung_ausland/" },
  { ags: "09172118", office: "Stadt Freilassing - Einwohnermelde-, Pass- und Sozialwesen", query: "plz=83395&behoerde=95331266445&gemeinde=0340438255253", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721180", leaveOnline: "https://serviceportal.komuna.net/freilassing/rsp/abmeldunginsausland/start" },
  { ags: "09172122", office: "Stadt Laufen - Ordnungs- und Meldeamt", query: "plz=83410&behoerde=30220144448&gemeinde=399746746669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721220", leaveOnline: "https://serviceportal.komuna.net/laufen/rsp/abmeldunginsausland/start" },
  { ags: "09172124", office: "Markt Marktschellenberg", query: "plz=83487&behoerde=38774823637&gemeinde=617857847669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721240", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktschellenberg/bsp_abmeldung_ausland/" },
  { ags: "09172128", office: "Gemeinde Piding", query: "plz=83451&behoerde=66107965678&gemeinde=483635631669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721280", leaveOnline: "https://serviceportal.komuna.net/piding/rsp/abmeldunginsausland/start" },
  { ags: "09172129", office: "Gemeinde Ramsau b.Berchtesgaden", query: "plz=83486&behoerde=05663477688&gemeinde=601080070669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721290", leaveOnline: "https://serviceportal.komuna.net/ramsau/rsp/abmeldunginsausland/start" },
  { ags: "09172130", office: "Gemeinde Saaldorf-Surheim", query: "plz=83416&behoerde=33774508705&gemeinde=433302300669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721300" },
  { ags: "09172131", office: "Gemeinde Schneizlreuth", query: "plz=83458&behoerde=38441142712&gemeinde=533968962669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721310", leaveOnline: "https://www.buergerservice-portal.de/bayern/schneizlreuth/bsp_abmeldung_ausland/" },
  { ags: "09172132", office: "Gemeinde Schönau a.Königssee", query: "plz=83471&behoerde=72663358713&gemeinde=550746739669", ewa: "https://wohnsitzanmeldung.gov.de/?b=1721320", leaveOnline: "https://serviceportal.komuna.net/schoenauak/rsp/abmeldunginsausland/start" },
  { ags: "09172134", office: "Markt Teisendorf - Sachgebiet 1 - Ordnungsamt, Passamt", query: "plz=83317&behoerde=70552145735&gemeinde=064191206669", leaveOnline: "https://www.buergerservice-portal.de/bayern/teisendorf/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisBerchtesgadenerLandRecords(): HousingRecord[] {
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
