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
  { ags: "09273111", office: "Stadt Abensberg", query: "plz=93326&behoerde=24220186439&gemeinde=3076105722251", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731110" },
  { ags: "09273113", office: "Verwaltungsgemeinschaft Mainburg", query: "plz=84089&behoerde=74997725490&gemeinde=725191129670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmainburg/bsp_abmeldung_ausland/" },
  { ags: "09273115", office: "Verwaltungsgemeinschaft Mainburg", query: "plz=84091&behoerde=64886568500&gemeinde=741968906670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmainburg/bsp_abmeldung_ausland/" },
  { ags: "09273116", office: "Markt Bad Abbach", query: "plz=93077&behoerde=50775439504&gemeinde=603634791687", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731160", leaveOnline: "https://www.buergerservice-portal.de/bayern/badabbach/bsp_abmeldung_ausland/" },
  { ags: "09273119", office: "Verwaltungsgemeinschaft Siegenburg", query: "plz=93354&behoerde=90330951513&gemeinde=677412519688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731729", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsiegenburg/bsp_abmeldung_ausland/" },
  { ags: "09273121", office: "Verwaltungsgemeinschaft Ihrlerstein", query: "plz=93343&behoerde=63997452549&gemeinde=559968080688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgihrlerstein/bsp_abmeldung_ausland/" },
  { ags: "09273125", office: "Verwaltungsgemeinschaft Langquaid", query: "plz=93345&behoerde=36330629583&gemeinde=576745857688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731419", leaveOnline: "https://serviceportal.komuna.net/langquaid/rsp/abmeldunginsausland/start" },
  { ags: "09273127", office: "Verwaltungsgemeinschaft Langquaid", query: "plz=84097&behoerde=56441716588&gemeinde=809080014670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731419", leaveOnline: "https://serviceportal.komuna.net/langquaid/rsp/abmeldunginsausland/start" },
  { ags: "09273133", office: "Verwaltungsgemeinschaft Ihrlerstein", query: "plz=93346&behoerde=46997221599&gemeinde=593523634688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgihrlerstein/bsp_abmeldung_ausland/" },
  { ags: "09273137", office: "Stadt Kelheim", query: "plz=93309&behoerde=20775649459&gemeinde=459301418688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731370" },
  { ags: "09273139", office: "Verwaltungsgemeinschaft Siegenburg", query: "plz=93348&behoerde=03997172610&gemeinde=610301411688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731729", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsiegenburg/bsp_abmeldung_ausland/" },
  { ags: "09273141", office: "Verwaltungsgemeinschaft Langquaid", query: "plz=84085&behoerde=80441548624&gemeinde=691635575670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731419", leaveOnline: "https://serviceportal.komuna.net/langquaid/rsp/abmeldunginsausland/start" },
  { ags: "09273147", office: "Stadt Mainburg", query: "plz=84048&behoerde=75108952465&gemeinde=523857805670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731472", leaveOnline: "https://serviceportal.komuna.net/mainburg/rsp/abmeldunginsausland/start" },
  { ags: "09273152", office: "Stadt Neustadt a.d.Donau", query: "plz=93333&behoerde=61664485470&gemeinde=492856972688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731520", leaveOnline: "https://www.buergerservice-portal.de/bayern/neustadtdon/bsp_abmeldung_ausland/" },
  { ags: "09273159", office: "Markt Painten", query: "plz=93351&behoerde=45330216672&gemeinde=643856965688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731590", leaveOnline: "https://www.buergerservice-portal.de/bayern/painten/bsp_abmeldung_ausland/" },
  { ags: "09273163", office: "Verwaltungsgemeinschaft Mainburg", query: "plz=84094&behoerde=27108588544&gemeinde=775524460670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmainburg/bsp_abmeldung_ausland/" },
  { ags: "09273164", office: "Stadt Riedenburg", query: "plz=93339&behoerde=66331119477&gemeinde=526412526688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731640", leaveOnline: "https://formular.komuna.net/intelliform/forms/riedenburg/verwaltung/pool/abmeldung-ausland/index?x=2608184" },
  { ags: "09273165", office: "Markt Rohr i.NB", query: "plz=93352&behoerde=96218982698&gemeinde=660634742688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731650" },
  { ags: "09273166", office: "Verwaltungsgemeinschaft Saal a.d.Donau", query: "plz=93342&behoerde=00218954705&gemeinde=543190303688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731669" },
  { ags: "09273172", office: "Verwaltungsgemeinschaft Siegenburg", query: "plz=93354&behoerde=10885546721&gemeinde=694190296688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731729", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsiegenburg/bsp_abmeldung_ausland/" },
  { ags: "09273175", office: "Verwaltungsgemeinschaft Saal a.d.Donau", query: "plz=93356&behoerde=54441030736&gemeinde=710968073688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731669" },
  { ags: "09273177", office: "Verwaltungsgemeinschaft Siegenburg", query: "plz=93358&behoerde=07441009741&gemeinde=727745850688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731729", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsiegenburg/bsp_abmeldung_ausland/" },
  { ags: "09273178", office: "Verwaltungsgemeinschaft Mainburg", query: "plz=84106&behoerde=48329845752&gemeinde=909746676670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731479", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmainburg/bsp_abmeldung_ausland/" },
  { ags: "09273181", office: "Verwaltungsgemeinschaft Siegenburg", query: "plz=93359&behoerde=26107545769&gemeinde=744523627688", ewa: "https://wohnsitzanmeldung.gov.de/?b=2731729", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgsiegenburg/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisKelheimRecords(): HousingRecord[] {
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
