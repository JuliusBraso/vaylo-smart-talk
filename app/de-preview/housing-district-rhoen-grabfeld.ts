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
  { ags: "09673113", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=31997676501&gemeinde=123300970698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673114", office: "Stadt Bad Neustadt a.d.Saale - Bürgerservice", query: "plz=97616&behoerde=26220172442&gemeinde=921967646697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731142", leaveOnline: "https://serviceportal.komuna.net/badneustadtsaale/rsp/abmeldunginsausland/start" },
  { ags: "09673116", office: "Verwaltungsgemeinschaft Mellrichstadt - II.1 Öffentliche Sicherheit und Ordnung", query: "plz=97654&behoerde=86330979507&gemeinde=442078733698" },
  { ags: "09673117", office: "Stadt Bischofsheim i.d.Rhön", query: "plz=97653&behoerde=44997935445&gemeinde=425300956698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731170", leaveOnline: "https://www.buergerservice-portal.de/bayern/bischofsheimrhoen/bsp_abmeldung_ausland/" },
  { ags: "09673123", office: "Verwaltungsgemeinschaft Fladungen - Bürgerbüro", query: "plz=97650&behoerde=97997914449&gemeinde=408523179698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfladungen/bsp_abmeldung_ausland/" },
  { ags: "09673126", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=30330671574&gemeinde=140078747698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673127", office: "Verwaltungsgemeinschaft Saal a.d.Saale", query: "plz=97633&behoerde=47108448574&gemeinde=156856524698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731609", leaveOnline: "https://serviceportal.komuna.net/saalasaale/rsp/abmeldunginsausland/start" },
  { ags: "09673129", office: "Verwaltungsgemeinschaft Fladungen - Bürgerbüro", query: "plz=97647&behoerde=69886183583&gemeinde=341412071698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfladungen/bsp_abmeldung_ausland/" },
  { ags: "09673130", office: "Verwaltungsgemeinschaft Mellrichstadt - II.1 Öffentliche Sicherheit und Ordnung", query: "plz=97640&behoerde=88663946586&gemeinde=274300963698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731429", leaveOnline: "https://serviceportal.komuna.net/mellrichstadt/rsp/abmeldunginsausland/start" },
  { ags: "09673131", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=55775054587&gemeinde=173634301698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673133", office: "Verwaltungsgemeinschaft Heustreu", query: "plz=97618&behoerde=57108378589&gemeinde=972300977697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheustreu/bsp_abmeldung_ausland/" },
  { ags: "09673134", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=58441702591&gemeinde=190412078698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673135", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97618&behoerde=26886134594&gemeinde=989078754697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673136", office: "Verwaltungsgemeinschaft Heustreu", query: "plz=97618&behoerde=10775019595&gemeinde=005856531698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheustreu/bsp_abmeldung_ausland/" },
  { ags: "09673141", office: "Stadt Bad Königshofen i.Grabfeld", query: "plz=97631&behoerde=56331189462&gemeinde=106523193698", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen/rsp/abmeldunginsausland/start" },
  { ags: "09673142", office: "Verwaltungsgemeinschaft Mellrichstadt - II.1 Öffentliche Sicherheit und Ordnung", query: "plz=97638&behoerde=89886743462&gemeinde=257523186698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731429", leaveOnline: "https://serviceportal.komuna.net/mellrichstadt/rsp/abmeldunginsausland/start" },
  { ags: "09673146", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97618&behoerde=01774732657&gemeinde=022634308698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673147", office: "Verwaltungsgemeinschaft Fladungen - Bürgerbüro", query: "plz=97647&behoerde=36663610659&gemeinde=358189848698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731239", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgfladungen/bsp_abmeldung_ausland/" },
  { ags: "09673149", office: "Markt Oberelsbach", query: "plz=97656&behoerde=37996934661&gemeinde=2941438598252", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731490", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberelsbach/bsp_abmeldung_ausland/" },
  { ags: "09673151", office: "Verwaltungsgemeinschaft Mellrichstadt - II.1 Öffentliche Sicherheit und Ordnung", query: "plz=97640&behoerde=58774683667&gemeinde=291078740698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731429", leaveOnline: "https://serviceportal.komuna.net/mellrichstadt/rsp/abmeldunginsausland/start" },
  { ags: "09673153", office: "Verwaltungsgemeinschaft Ostheim v.d.Rhön - Bürgerbüro", query: "plz=97645&behoerde=95886701471&gemeinde=324634294698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731539" },
  { ags: "09673156", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97618&behoerde=78774543697&gemeinde=955523200697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673160", office: "Verwaltungsgemeinschaft Saal a.d.Saale", query: "plz=97633&behoerde=16996731705&gemeinde=207189855698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731609", leaveOnline: "https://serviceportal.komuna.net/saalasaale/rsp/abmeldunginsausland/start" },
  { ags: "09673161", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97616&behoerde=51218947706&gemeinde=938745423697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673162", office: "Gemeinde Sandberg - Melde-, Pass- u. Ordnungsamt", query: "plz=97657&behoerde=18330055707&gemeinde=475634287698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731620", leaveOnline: "https://serviceportal.komuna.net/sandberg/rsp/abmeldunginsausland/start" },
  { ags: "09673163", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97659&behoerde=55885581713&gemeinde=492412064698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673167", office: "Verwaltungsgemeinschaft Ostheim v.d.Rhön - Bürgerbüro", query: "plz=97647&behoerde=62552201723&gemeinde=374967625698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731539" },
  { ags: "09673170", office: "Verwaltungsgemeinschaft Mellrichstadt - II.1 Öffentliche Sicherheit und Ordnung", query: "plz=97640&behoerde=00107727730&gemeinde=307856517698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731429", leaveOnline: "https://serviceportal.komuna.net/mellrichstadt/rsp/abmeldunginsausland/start" },
  { ags: "09673171", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97618&behoerde=83996612730&gemeinde=039412085698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
  { ags: "09673172", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97528&behoerde=34996605732&gemeinde=787745430697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673173", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=68552159732&gemeinde=223967632698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673174", office: "Verwaltungsgemeinschaft Bad Königshofen i.Grabfeld", query: "plz=97633&behoerde=40996563741&gemeinde=240745409698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731419", leaveOnline: "https://serviceportal.komuna.net/badkoenigshofen_vg/rsp/abmeldunginsausland/start" },
  { ags: "09673175", office: "Verwaltungsgemeinschaft Heustreu", query: "plz=97618&behoerde=60440988745&gemeinde=056189862698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheustreu/bsp_abmeldung_ausland/" },
  { ags: "09673182", office: "Verwaltungsgemeinschaft Ostheim v.d.Rhön - Bürgerbüro", query: "plz=97647&behoerde=60329761770&gemeinde=391745402698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731539" },
  { ags: "09673183", office: "Verwaltungsgemeinschaft Heustreu", query: "plz=97618&behoerde=46218632774&gemeinde=072967639698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731339", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgheustreu/bsp_abmeldung_ausland/" },
  { ags: "09673184", office: "Verwaltungsgemeinschaft Saal a.d.Saale", query: "plz=97618&behoerde=13996402776&gemeinde=089745416698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731609", leaveOnline: "https://serviceportal.komuna.net/saalasaale/rsp/abmeldunginsausland/start" },
  { ags: "09673186", office: "Verwaltungsgemeinschaft Bad Neustadt a.d.Saale", query: "plz=97724&behoerde=81553118525&gemeinde=710523165698", ewa: "https://wohnsitzanmeldung.gov.de/?b=6731149" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisRhoenGrabfeldRecords(): HousingRecord[] {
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
