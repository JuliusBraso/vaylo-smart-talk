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
  { ags: "09181111", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86974&behoerde=29997690498&gemeinde=325524110678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181113", office: "Gemeinde Denklingen", query: "plz=86920&behoerde=01664205531&gemeinde=956413016677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811130", leaveOnline: "https://serviceportal.komuna.net/denklingen/rsp/abmeldunginsausland/start" },
  { ags: "09181114", office: "Markt Dießen am Ammersee", query: "plz=86911&behoerde=02330867532&gemeinde=3026217299250", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811140" },
  { ags: "09181115", office: "Verwaltungsgemeinschaft Schondorf am Ammersee", query: "plz=82279&behoerde=89553062537&gemeinde=3445661724250", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811399", leaveOnline: "https://serviceportal.komuna.net/schondorf/rsp/abmeldunginsausland/start" },
  { ags: "09181116", office: "Gemeinde Egling a.d.Paar", query: "plz=86492&behoerde=74775271540&gemeinde=691413121675", leaveOnline: "https://serviceportal.komuna.net/eglingadp/rsp/abmeldunginsausland/start" },
  { ags: "09181118", office: "Verwaltungsgemeinschaft Windach", query: "plz=86922&behoerde=61997466546&gemeinde=973190793677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811469", leaveOnline: "https://serviceportal.komuna.net/windach/rsp/abmeldunginsausland/start" },
  { ags: "09181120", office: "Verwaltungsgemeinschaft Windach", query: "plz=86923&behoerde=67330762554&gemeinde=989968570677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811469", leaveOnline: "https://serviceportal.komuna.net/windach/rsp/abmeldunginsausland/start" },
  { ags: "09181121", office: "Verwaltungsgemeinschaft Fuchstal", query: "plz=86925&behoerde=70664072559&gemeinde=006746347678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811219", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfuchstal/bsp_abmeldung_ausland/" },
  { ags: "09181122", office: "Gemeinde Geltendorf", query: "plz=82269&behoerde=40441828564&gemeinde=000524635667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811220" },
  { ags: "09181123", office: "Verwaltungsgemeinschaft Schondorf am Ammersee", query: "plz=86926&behoerde=96108455572&gemeinde=023524124678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811399", leaveOnline: "https://serviceportal.komuna.net/schondorf/rsp/abmeldunginsausland/start" },
  { ags: "09181124", office: "Gemeinde Hofstetten", query: "plz=86928&behoerde=25552810592&gemeinde=040301901678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811419" },
  { ags: "09181126", office: "Verwaltungsgemeinschaft Igling", query: "plz=86857&behoerde=29552782598&gemeinde=637635253677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811279", leaveOnline: "https://formular.komuna.net/intelliform/forms/igling/verwaltung/pool/abmeldung-ausland/index?x=1687823" },
  { ags: "09181127", office: "Verwaltungsgemeinschaft Igling", query: "plz=86859&behoerde=30219444599&gemeinde=654413030677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811279", leaveOnline: "https://formular.komuna.net/intelliform/forms/igling/verwaltung/pool/abmeldung-ausland/index?x=1687823" },
  { ags: "09181128", office: "Markt Kaufering", query: "plz=86916&behoerde=85886071607&gemeinde=922857462677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811280" },
  { ags: "09181129", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86981&behoerde=03330510609&gemeinde=409412995678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181130", office: "Große Kreisstadt Landsberg am Lech", query: "plz=86899&behoerde=18109001455&gemeinde=889301908677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811300" },
  { ags: "09181131", office: "Verwaltungsgemeinschaft Igling", query: "plz=86836&behoerde=22552481663&gemeinde=469857483677", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811279", leaveOnline: "https://formular.komuna.net/intelliform/forms/igling/verwaltung/pool/abmeldung-ausland/index?x=1687823" },
  { ags: "09181132", office: "Gemeinde Penzing", query: "plz=86929&behoerde=63441317674&gemeinde=057079678678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811320", leaveOnline: "https://www.buergerservice-portal.de/bayern/penzing/bsp_abmeldung_ausland/" },
  { ags: "09181133", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86946&behoerde=81218737751&gemeinde=224857448678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181134", office: "Verwaltungsgemeinschaft Prittriching", query: "plz=86931&behoerde=37219045685&gemeinde=073857455678", leaveOnline: "https://serviceportal.komuna.net/prittriching/rsp/abmeldunginsausland/start" },
  { ags: "09181135", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86934&behoerde=41885679692&gemeinde=107413009678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181137", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86935&behoerde=47885637701&gemeinde=124190786678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181138", office: "Verwaltungsgemeinschaft Prittriching", query: "plz=86937&behoerde=36441156709&gemeinde=140968563678", leaveOnline: "https://serviceportal.komuna.net/prittriching/rsp/abmeldunginsausland/start" },
  { ags: "09181139", office: "Verwaltungsgemeinschaft Schondorf am Ammersee", query: "plz=86938&behoerde=39774466714&gemeinde=3479217278250", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811399", leaveOnline: "https://serviceportal.komuna.net/schondorf/rsp/abmeldunginsausland/start" },
  { ags: "09181140", office: "Gemeinde Schwifting", query: "plz=86940&behoerde=75996668718&gemeinde=174524117678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811419" },
  { ags: "09181141", office: "Gemeinde Pürgen", query: "plz=86932&behoerde=54663484686&gemeinde=090635232678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811419" },
  { ags: "09181142", office: "Verwaltungsgemeinschaft Reichling", query: "plz=86943&behoerde=87996584736&gemeinde=191301894678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811359", leaveOnline: "https://serviceportal.komuna.net/reichling/rsp/abmeldunginsausland/start" },
  { ags: "09181143", office: "Verwaltungsgemeinschaft Fuchstal", query: "plz=86944&behoerde=93996542745&gemeinde=208079671678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811219", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfuchstal/bsp_abmeldung_ausland/" },
  { ags: "09181144", office: "Gemeinde Utting am Ammersee", query: "plz=86919&behoerde=13440967750&gemeinde=3495995055250", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811440", leaveOnline: "https://www.buergerservice-portal.de/bayern/uttingammersee/bsp_abmeldung_ausland/" },
  { ags: "09181145", office: "Gemeinde Weil", query: "plz=86947&behoerde=71107580761&gemeinde=241635225678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811450", leaveOnline: "https://www.buergerservice-portal.de/bayern/weil/bsp_abmeldung_ausland/" },
  { ags: "09181146", office: "Verwaltungsgemeinschaft Windach", query: "plz=86949&behoerde=93885315770&gemeinde=258413002678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1811469", leaveOnline: "https://serviceportal.komuna.net/windach/rsp/abmeldunginsausland/start" },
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

export function landkreisLandsbergRecords(): HousingRecord[] {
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
