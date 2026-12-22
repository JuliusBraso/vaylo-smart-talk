import type { HousingAction, HousingRecord } from "./housing-coverage";

const PORTAL = "https://www.bayernportal.de";
const AN = `${PORTAL}/dokumente/leistung/8444082781`;
const AB = `${PORTAL}/dokumente/leistung/846323559210`;
const CHECKED = "2026-12-17";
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
  { ags: "09173111", office: "Gemeinde Bad Heilbrunn", query: "plz=83670&behoerde=01775432506&gemeinde=154746711670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731110", leaveOnline: "https://serviceportal.komuna.net/badheilbrunn/rsp/abmeldunginsausland/start" },
  { ags: "09173112", office: "Stadt Bad Tölz", query: "plz=83646&behoerde=91331294439&gemeinde=087635603670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731120", leaveOnline: "https://serviceportal.komuna.net/badtoelz/rsp/abmeldunginsausland/start" },
  { ags: "09173113", office: "Verwaltungsgemeinschaft Benediktbeuern", query: "plz=83671&behoerde=54108749509&gemeinde=171524488670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbenediktbeuern/bsp_abmeldung_ausland/" },
  { ags: "09173115", office: "Verwaltungsgemeinschaft Benediktbeuern", query: "plz=83673&behoerde=07108728514&gemeinde=188302265670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbenediktbeuern/bsp_abmeldung_ausland/" },
  { ags: "09173118", office: "Gemeinde Dietramszell", query: "plz=83623&behoerde=02997529533&gemeinde=003746718670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731180", leaveOnline: "https://serviceportal.komuna.net/dietramszell/rsp/abmeldunginsausland/start" },
  { ags: "09173120", office: "Gemeinde Egling", query: "plz=82544&behoerde=57997494540&gemeinde=225302356668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731200", leaveOnline: "https://www.buergerservice-portal.de/bayern/egling/bsp_abmeldung_ausland/" },
  { ags: "09173123", office: "Gemeinde Eurasburg", query: "plz=82547&behoerde=14997445551&gemeinde=242080133668", leaveOnline: "https://formular.komuna.net/intelliform/forms/eurasburg/verwaltung/pool/abmeldung-ausland/index?x=1607774" },
  { ags: "09173124", office: "Gemeinde Gaißach", query: "plz=83674&behoerde=38441842561&gemeinde=1566550700250", leaveOnline: "https://serviceportal.komuna.net/gaissach/rsp/abmeldunginsausland/start" },
  { ags: "09173126", office: "Stadt Geretsried", query: "plz=82538&behoerde=82553461451&gemeinde=191746802668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731260", leaveOnline: "https://www.buergerservice-portal.de/bayern/geretsried/bsp_abmeldung_ausland/" },
  { ags: "09173127", office: "Gemeinde Reichersbeuern", query: "plz=83677&behoerde=12886232573&gemeinde=238635596670", leaveOnline: "https://serviceportal.komuna.net/reichersbeuern/rsp/abmeldunginsausland/start" },
  { ags: "09173130", office: "Gemeinde Icking", query: "plz=82057&behoerde=63108336598&gemeinde=614635764666", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731300", leaveOnline: "https://serviceportal.komuna.net/icking/rsp/abmeldunginsausland/start" },
  { ags: "09173131", office: "Gemeinde Jachenau", query: "plz=83676&behoerde=16108315603&gemeinde=221857819670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731310" },
  { ags: "09173133", office: "Verwaltungsgemeinschaft Kochel a.See - Einwohnermeldeamt", query: "plz=82431&behoerde=24108259615&gemeinde=822635708667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731339", leaveOnline: "https://serviceportal.komuna.net/kochel/rsp/abmeldunginsausland/start" },
  { ags: "09173134", office: "Gemeinde Königsdorf", query: "plz=82549&behoerde=41552698616&gemeinde=258857910668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731340", leaveOnline: "https://serviceportal.komuna.net/koenigsdorf/rsp/abmeldunginsausland/start" },
  { ags: "09173135", office: "Gemeinde Lenggries", query: "plz=83661&behoerde=32774865628&gemeinde=121191157670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731350", leaveOnline: "https://www.buergerservice-portal.de/bayern/lenggries/bsp_abmeldung_ausland/" },
  { ags: "09173137", office: "Gemeinde Münsing", query: "plz=82541&behoerde=29996990649&gemeinde=208524579668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731370" },
  { ags: "09173140", office: "Gemeinde Reichersbeuern", query: "plz=83677&behoerde=74774571691&gemeinde=255413373670", leaveOnline: "https://serviceportal.komuna.net/reichersbeuern/rsp/abmeldunginsausland/start" },
  { ags: "09173141", office: "Gemeinde Reichersbeuern", query: "plz=83679&behoerde=67330062705&gemeinde=272191150670", leaveOnline: "https://serviceportal.komuna.net/reichersbeuern/rsp/abmeldunginsausland/start" },
  { ags: "09173142", office: "Verwaltungsgemeinschaft Kochel a.See - Einwohnermeldeamt", query: "plz=82444&behoerde=70663372710&gemeinde=956857924667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731339", leaveOnline: "https://serviceportal.komuna.net/kochel/rsp/abmeldunginsausland/start" },
  { ags: "09173145", office: "Gemeinde Wackersberg", query: "plz=83646&behoerde=48996507753&gemeinde=104413380670", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731450", leaveOnline: "https://www.buergerservice-portal.de/bayern/wackersberg/bsp_abmeldung_ausland/" },
  { ags: "09173147", office: "Stadt Wolfratshausen", query: "plz=82515&behoerde=58331175465&gemeinde=174969025668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1731470", leaveOnline: "https://serviceportal.komuna.net/wolfratshausen/rsp/abmeldunginsausland/start" },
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

export function landkreisBadToelzWolfratshausenRecords(): HousingRecord[] {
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
