import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-15";
const ARRIVAL_WITHHELD = "Die elektronische Anmeldung zeigt die bei der bisherigen Meldebehörde gespeicherten Daten. Für die erste Anmeldung nach dem Zuzug aus dem Ausland bleibt die persönliche Anmeldung bei der genannten Stelle.";

type DistrictMunicipality = Readonly<{
  ags: string;
  office: string;
  leaveOffice?: string;
  query: string;
  ewa?: string;
  leaveOnline?: string;
  appointment?: string;
  confirmation?: string;
}>;

const DISTRICT: readonly DistrictMunicipality[] = [
  { ags: "09179111", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82276&behoerde=23331070488&gemeinde=050857966667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179113", office: "Gemeinde Alling", query: "plz=82239&behoerde=26664380493&gemeinde=950191304666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791130", leaveOnline: "https://serviceportal.komuna.net/alling/rsp/abmeldunginsausland/start" },
  { ags: "09179114", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82278&behoerde=95108812495&gemeinde=067635743667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179117", office: "Gemeinde Egenhofen", query: "plz=82281&behoerde=06997501539&gemeinde=101191297667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791170", leaveOnline: "https://serviceportal.komuna.net/egenhofen/rsp/abmeldunginsausland/start" },
  { ags: "09179118", office: "Gemeinde Eichenau", query: "plz=82223&behoerde=08997487542&gemeinde=883080196666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791180", leaveOnline: "https://www.buergerservice-portal.de/bayern/eichenau/bsp_abmeldung_ausland/" },
  { ags: "09179119", office: "Gemeinde Emmering", query: "plz=82275&behoerde=94219696544&gemeinde=034080189667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791190", leaveOnline: "https://www.buergerservice-portal.de/bayern/emmering/bsp_abmeldung_ausland/" },
  { ags: "09179121", office: "Große Kreisstadt Fürstenfeldbruck", query: "plz=82256&behoerde=46331259447&gemeinde=966969081666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791210", leaveOnline: "https://www.buergerservice-portal.de/bayern/fuerstenfeldbruck/bsp_abmeldung_ausland/" },
  { ags: "09179123", office: "Große Kreisstadt Germering", query: "plz=82110&behoerde=64442360449&gemeinde=698524649666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791230", leaveOnline: "https://www.buergerservice-portal.de/bayern/germering/bsp_abmeldung_ausland/" },
  { ags: "09179125", office: "Verwaltungsgemeinschaft Grafrath", query: "plz=82284&behoerde=95441793571&gemeinde=117969074667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791259", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrafrath/bsp_abmeldung_ausland/" },
  { ags: "09179126", office: "Gemeinde Gröbenzell", query: "plz=82194&behoerde=96775117573&gemeinde=815969088666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791260", leaveOnline: "https://www.buergerservice-portal.de/bayern/groebenzell/bsp_abmeldung_ausland/" },
  { ags: "09179128", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82285&behoerde=85997298582&gemeinde=134746851667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179130", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82287&behoerde=66441646603&gemeinde=151524628667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179131", office: "Verwaltungsgemeinschaft Grafrath", query: "plz=82288&behoerde=92552691617&gemeinde=168302405667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791259", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrafrath/bsp_abmeldung_ausland/" },
  { ags: "09179132", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82290&behoerde=95886001622&gemeinde=185080182667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179134", office: "Gemeinde Maisach", query: "plz=82216&behoerde=68997067632&gemeinde=866302419666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791340", leaveOnline: "https://formular.komuna.net/intelliform/forms/maisach/verwaltung/pool/abmeldung-ausland/index?x=1667884" },
  { ags: "09179136", office: "Gemeinde Mammendorf", query: "plz=82291&behoerde=52885952633&gemeinde=201857959667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179137", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82293&behoerde=60219234644&gemeinde=218635736667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179138", office: "Gemeinde Moorenweis", query: "plz=82272&behoerde=61552558646&gemeinde=017302412667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791380", leaveOnline: "https://www.buergerservice-portal.de/bayern/moorenweis/bsp_abmeldung_ausland/" },
  { ags: "09179140", office: "Verwaltungsgemeinschaft Mammendorf", query: "plz=82294&behoerde=74885798666&gemeinde=235413513667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791369", leaveOnline: "https://serviceportal.komuna.net/mammendorf/rsp/abmeldunginsausland/start" },
  { ags: "09179142", office: "Stadt Olching", query: "plz=82140&behoerde=10441338670&gemeinde=732080203666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791420", leaveOnline: "https://serviceportal.komuna.net/olching/rsp/abmeldunginsausland/start" },
  { ags: "09179145", office: "Stadt Puchheim", query: "plz=82178&behoerde=04330153686&gemeinde=799191311666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791450", leaveOnline: "https://serviceportal.komuna.net/puchheim/rsp/abmeldunginsausland/start" },
  { ags: "09179147", office: "Verwaltungsgemeinschaft Grafrath", query: "plz=82296&behoerde=73330020714&gemeinde=252191290667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791259", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrafrath/bsp_abmeldung_ausland/" },
  { ags: "09179149", office: "Gemeinde Türkenfeld", query: "plz=82299&behoerde=59107664743&gemeinde=285746844667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1791490", leaveOnline: "https://serviceportal.komuna.net/tuerkenfeld/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  if (item.appointment) actions.push({ key: "appointment", kind: "appointment", href: item.appointment });
  if (item.confirmation) actions.push({ key: "confirmation", kind: "pdf", href: item.confirmation });
  return actions;
}

export function landkreisFuerstenfeldbruckRecords(): HousingRecord[] {
  return DISTRICT.flatMap((item) => {
    const registration = `${AN}?${item.query}`;
    const deregistration = `${AB}?${item.query}`;
    const shared = {
      id: item.ags,
      ags: item.ags,
      status: "verified" as const,
      checked: CHECKED,
    };
    const leaveActions: HousingAction[] = [page(deregistration)];
    if (item.appointment) leaveActions.push({ key: "appointment", kind: "appointment", href: item.appointment });
    if (item.leaveOnline) leaveActions.push({ key: "online", kind: "online", href: item.leaveOnline });
    return [
      {
        ...shared,
        situation: "arrival" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, false),
        withheld: ARRIVAL_WITHHELD,
      },
      {
        ...shared,
        situation: "same" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "other" as const,
        office: item.office,
        localName: "Wohnsitz; Anmeldung",
        sourceUrl: registration,
        sourceTitle: "Wohnsitz; Anmeldung",
        actions: registerActions(item, true),
      },
      {
        ...shared,
        situation: "leave" as const,
        office: item.leaveOffice ?? item.office,
        localName: "Wohnsitz; Abmeldung",
        sourceUrl: deregistration,
        sourceTitle: "Wohnsitz; Abmeldung",
        actions: leaveActions,
      },
    ];
  });
}
