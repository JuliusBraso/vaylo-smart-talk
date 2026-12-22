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
  { ags: "09180112", office: "Gemeinde Bad Kohlgrub", query: "plz=82433&behoerde=18553209506&gemeinde=839413485667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801120", leaveOnline: "https://serviceportal.komuna.net/badkohlgrub/rsp/abmeldunginsausland/start" },
  { ags: "09180113", office: "Gemeinde Bad Bayersoien", query: "plz=82435&behoerde=84330993504&gemeinde=856191262667", leaveOnline: "https://serviceportal.komuna.net/saulgrub/rsp/abmeldunginsausland/start" },
  { ags: "09180114", office: "Verwaltungsgemeinschaft Ohlstadt", query: "plz=82438&behoerde=80108567548&gemeinde=889746816667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801279", leaveOnline: "https://serviceportal.komuna.net/ohlstadt/rsp/abmeldunginsausland/start" },
  { ags: "09180115", office: "Verwaltungsgemeinschaft Unterammergau", query: "plz=82488&behoerde=97553006549&gemeinde=057524586668", leaveOnline: "https://serviceportal.komuna.net/unterammergau/rsp/abmeldunginsausland/start" },
  { ags: "09180116", office: "Gemeinde Farchant", query: "plz=82490&behoerde=49219661552&gemeinde=074302363668", leaveOnline: "https://serviceportal.komuna.net/farchant/rsp/abmeldunginsausland/start" },
  { ags: "09180117", office: "Markt Garmisch-Partenkirchen", query: "plz=82467&behoerde=22330727562&gemeinde=007191255668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801170", leaveOnline: "https://serviceportal.komuna.net/garmisch/rsp/abmeldunginsausland/start" },
  { ags: "09180118", office: "Gemeinde Grainau", query: "plz=82491&behoerde=12219570572&gemeinde=091080140668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801180" },
  { ags: "09180119", office: "Verwaltungsgemeinschaft Ohlstadt", query: "plz=82439&behoerde=14886218576&gemeinde=906524593667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801279", leaveOnline: "https://serviceportal.komuna.net/ohlstadt/rsp/abmeldunginsausland/start" },
  { ags: "09180122", office: "Gemeinde Krün", query: "plz=82494&behoerde=93886015619&gemeinde=107857917668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801220", leaveOnline: "https://serviceportal.komuna.net/kruen/rsp/abmeldunginsausland/start" },
  { ags: "09180123", office: "Markt Mittenwald", query: "plz=82481&behoerde=76997011644&gemeinde=023969032668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801230" },
  { ags: "09180124", office: "Markt Murnau a.Staffelsee", query: "plz=82418&behoerde=80330321649&gemeinde=772302377667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801240", leaveOnline: "https://serviceportal.komuna.net/murnau/rsp/abmeldunginsausland/start" },
  { ags: "09180125", office: "Gemeinde Oberammergau", query: "plz=82487&behoerde=03774718660&gemeinde=040746809668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801250", leaveOnline: "https://serviceportal.komuna.net/oberammergau/rsp/abmeldunginsausland/start" },
  { ags: "09180126", office: "Gemeinde Oberau", query: "plz=82496&behoerde=20552495660&gemeinde=124635694668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801260", leaveOnline: "https://formular.komuna.net/intelliform/forms/oberau/verwaltung/pool/abmeldung-ausland/index?x=1677804" },
  { ags: "09180127", office: "Verwaltungsgemeinschaft Ohlstadt", query: "plz=82441&behoerde=76885784669&gemeinde=923302370667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801279", leaveOnline: "https://serviceportal.komuna.net/ohlstadt/rsp/abmeldunginsausland/start" },
  { ags: "09180128", office: "Verwaltungsgemeinschaft Seehausen a.Staffelsee", query: "plz=82418&behoerde=27774550696&gemeinde=789080154667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801329", leaveOnline: "https://serviceportal.komuna.net/seehausenas/rsp/abmeldunginsausland/start" },
  { ags: "09180129", office: "Gemeinde Saulgrub", query: "plz=82442&behoerde=02218940708&gemeinde=940080147667", leaveOnline: "https://serviceportal.komuna.net/saulgrub/rsp/abmeldunginsausland/start" },
  { ags: "09180131", office: "Verwaltungsgemeinschaft Ohlstadt", query: "plz=82445&behoerde=41107790716&gemeinde=3242993676253", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801279", leaveOnline: "https://serviceportal.komuna.net/ohlstadt/rsp/abmeldunginsausland/start" },
  { ags: "09180132", office: "Verwaltungsgemeinschaft Seehausen a.Staffelsee", query: "plz=82418&behoerde=43107776719&gemeinde=805857931667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801329", leaveOnline: "https://serviceportal.komuna.net/seehausenas/rsp/abmeldunginsausland/start" },
  { ags: "09180133", office: "Verwaltungsgemeinschaft Seehausen a.Staffelsee", query: "plz=82447&behoerde=79996640724&gemeinde=973635701667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801329", leaveOnline: "https://serviceportal.komuna.net/seehausenas/rsp/abmeldunginsausland/start" },
  { ags: "09180134", office: "Gemeinde Uffing a.Staffelsee", query: "plz=82449&behoerde=26885434745&gemeinde=990413478667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801340", leaveOnline: "https://serviceportal.komuna.net/uffing/rsp/abmeldunginsausland/start" },
  { ags: "09180135", office: "Verwaltungsgemeinschaft Unterammergau", query: "plz=82497&behoerde=77218765745&gemeinde=141413471668", leaveOnline: "https://serviceportal.komuna.net/unterammergau/rsp/abmeldunginsausland/start" },
  { ags: "09180136", office: "Gemeinde Wallgau", query: "plz=82499&behoerde=67774270756&gemeinde=158191248668", ewa: "https://wohnsitzanmeldung.gov.de/?b=1801360", leaveOnline: "https://serviceportal.komuna.net/wallgau/rsp/abmeldunginsausland/start" },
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

export function landkreisGarmischPartenkirchenRecords(): HousingRecord[] {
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
