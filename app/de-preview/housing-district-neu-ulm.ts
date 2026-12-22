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
  { ags: "09775111", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=89281&behoerde=11219927495&gemeinde=791857329680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751119", leaveOnline: "https://serviceportal.komuna.net/altenstadt_iller/rsp/abmeldunginsausland/start" },
  { ags: "09775115", office: "Gemeinde Bellenberg - FB: Service und Soziales", query: "plz=89287&behoerde=37330972509&gemeinde=825412883680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751150" },
  { ags: "09775118", office: "Verwaltungsgemeinschaft Buch", query: "plz=89290&behoerde=62775355522&gemeinde=842190660680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751189", leaveOnline: "https://serviceportal.komuna.net/buch_vg/rsp/abmeldunginsausland/start" },
  { ags: "09775126", office: "Verwaltungsgemeinschaft Pfaffenhofen a.d.Roth - Bürgerservice Pfaffenhofen / Holzheim", query: "plz=89291&behoerde=61108350595&gemeinde=858968437680", leaveOnline: "https://serviceportal.komuna.net/pfaffenhofen_roth/rsp/abmeldunginsausland/start" },
  { ags: "09775129", office: "Stadt Illertissen - SG 22 Bürgerdienste", query: "plz=89257&behoerde=84553447454&gemeinde=707968444680", leaveOnline: "https://serviceportal.komuna.net/illertissen/rsp/abmeldunginsausland/start" },
  { ags: "09775132", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=89293&behoerde=02663848608&gemeinde=875746214680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751119", leaveOnline: "https://serviceportal.komuna.net/altenstadt_iller/rsp/abmeldunginsausland/start" },
  { ags: "09775134", office: "Gemeinde Nersingen", query: "plz=89278&behoerde=64219206650&gemeinde=775079552680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751340", leaveOnline: "https://serviceportal.komuna.net/nersingen/rsp/abmeldunginsausland/start" },
  { ags: "09775135", office: "Große Kreisstadt Neu-Ulm - Abteilung Bürgerdienste", query: "plz=89231&behoerde=20108987458&gemeinde=801078670699", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751350", leaveOnline: "https://serviceportal.komuna.net/neuulm/rsp/abmeldunginsausland/start" },
  { ags: "09775139", office: "Gemeinde Elchingen - Sachgebiet 11 Bürgerdienste, Ordnung und Soziales", query: "plz=89275&behoerde=59997480543&gemeinde=758301775680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751390", leaveOnline: "https://serviceportal.komuna.net/elchingen/rsp/abmeldunginsausland/start" },
  { ags: "09775141", office: "Verwaltungsgemeinschaft Buch", query: "plz=89294&behoerde=74219136665&gemeinde=909301768680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751189", leaveOnline: "https://serviceportal.komuna.net/buch_vg/rsp/abmeldunginsausland/start" },
  { ags: "09775142", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=89296&behoerde=60774669670&gemeinde=926079545680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751119", leaveOnline: "https://serviceportal.komuna.net/altenstadt_iller/rsp/abmeldunginsausland/start" },
  { ags: "09775143", office: "Verwaltungsgemeinschaft Pfaffenhofen a.d.Roth - Bürgerservice Pfaffenhofen / Holzheim", query: "plz=89284&behoerde=81552418676&gemeinde=808635106680", leaveOnline: "https://serviceportal.komuna.net/pfaffenhofen_roth/rsp/abmeldunginsausland/start" },
  { ags: "09775149", office: "Gemeinde Roggenburg - 23 Meldeamt", query: "plz=89297&behoerde=45885651698&gemeinde=942857322680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751490", leaveOnline: "https://serviceportal.komuna.net/roggenburg/rsp/abmeldunginsausland/start" },
  { ags: "09775152", office: "Stadt Senden - Einwohnermeldewesen", query: "plz=89250&behoerde=28775593471&gemeinde=691190667680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751520", leaveOnline: "https://formular.komuna.net/intelliform/forms/senden/verwaltung/pool/abmeldung-ausland/index?x=7628064" },
  { ags: "09775161", office: "Verwaltungsgemeinschaft Buch", query: "plz=89299&behoerde=95329866747&gemeinde=959635099680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751189", leaveOnline: "https://serviceportal.komuna.net/buch_vg/rsp/abmeldunginsausland/start" },
  { ags: "09775162", office: "Stadt Vöhringen - Bürger- und Sozialbüro", query: "plz=89269&behoerde=32775565477&gemeinde=741523998680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751620", leaveOnline: "https://serviceportal.komuna.net/voehringen/rsp/abmeldunginsausland/start" },
  { ags: "09775164", office: "Stadt Weißenhorn", query: "plz=89264&behoerde=99886673477&gemeinde=724746221680", ewa: "https://wohnsitzanmeldung.gov.de/?b=7751640", leaveOnline: "https://serviceportal.komuna.net/weissenhorn/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNeuUlmRecords(): HousingRecord[] {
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
