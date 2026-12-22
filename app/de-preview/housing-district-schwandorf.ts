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
  { ags: "09376112", office: "Verwaltungsgemeinschaft Nabburg", query: "plz=92540&behoerde=10553265494&gemeinde=714412610686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761449" },
  { ags: "09376116", office: "Gemeinde Bodenwöhr", query: "plz=92439&behoerde=09775376518&gemeinde=513079286686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761160", leaveOnline: "https://serviceportal.komuna.net/bodenwoehr/rsp/abmeldunginsausland/start" },
  { ags: "09376117", office: "Markt Bruck i.d.OPf.", query: "plz=92436&behoerde=11775362521&gemeinde=496301509686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761170", leaveOnline: "https://serviceportal.komuna.net/bruckopf/rsp/abmeldunginsausland/start" },
  { ags: "09376119", office: "Stadt Burglengenfeld", query: "plz=93133&behoerde=95997928446&gemeinde=955968108687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761190", leaveOnline: "https://www.buergerservice-portal.de/bayern/burglengenfeld/bsp_abmeldung_ausland/" },
  { ags: "09376122", office: "Verwaltungsgemeinschaft Neunburg vorm Wald", query: "plz=92542&behoerde=69441975532&gemeinde=731190387686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761479", leaveOnline: "https://serviceportal.komuna.net/neunburgvw/rsp/abmeldunginsausland/start" },
  { ags: "09376125", office: "Gemeinde Fensterbach", query: "plz=92269&behoerde=16997431554&gemeinde=925857091685", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761250", leaveOnline: "https://serviceportal.komuna.net/fensterbach/rsp/abmeldunginsausland/start" },
  { ags: "09376131", office: "Verwaltungsgemeinschaft Oberviechtach - Sachgebiet 22 - Personalamt (Markt Winklarn‚ Schulverbände Teunz und Winklarn)‚ Liegenschaften‚ Feuerwehrwesen‚ Winterdienst", query: "plz=92723&behoerde=26330699568&gemeinde=502968129687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761519", leaveOnline: "https://serviceportal.komuna.net/oberviechtachvg/rsp/abmeldunginsausland/start" },
  { ags: "09376133", office: "Verwaltungsgemeinschaft Nabburg", query: "plz=92543&behoerde=65886211577&gemeinde=747968164686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761449" },
  { ags: "09376141", office: "Stadt Maxhütte-Haidhof", query: "plz=93142&behoerde=22775635462&gemeinde=989523662687", leaveOnline: "https://serviceportal.komuna.net/maxhuette/rsp/abmeldunginsausland/start" },
  { ags: "09376144", office: "Verwaltungsgemeinschaft Nabburg", query: "plz=92507&behoerde=07331182464&gemeinde=613745948686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761449" },
  { ags: "09376146", office: "Verwaltungsgemeinschaft Neunburg vorm Wald", query: "plz=92445&behoerde=66885854654&gemeinde=563412617686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761479", leaveOnline: "https://serviceportal.komuna.net/neunburgvw/rsp/abmeldunginsausland/start" },
  { ags: "09376147", office: "Stadt Neunburg vorm Wald - Ordnungsamt/Einwohnermeldeamt/Standesamt/Renten", query: "plz=92431&behoerde=25442283466&gemeinde=479523732686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761472", leaveOnline: "https://formular.komuna.net/intelliform/forms/neunburgvw_stadt/verwaltung/pool/abmeldung-ausland/index?x=3638016" },
  { ags: "09376148", office: "Verwaltungsgemeinschaft Oberviechtach - Sachgebiet 22 - Personalamt (Markt Winklarn‚ Schulverbände Teunz und Winklarn)‚ Liegenschaften‚ Feuerwehrwesen‚ Winterdienst", query: "plz=92545&behoerde=18552509657&gemeinde=764745941686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761519", leaveOnline: "https://serviceportal.komuna.net/oberviechtachvg/rsp/abmeldunginsausland/start" },
  { ags: "09376149", office: "Stadt Nittenau", query: "plz=93149&behoerde=26775607468&gemeinde=006301439688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761490", leaveOnline: "https://serviceportal.komuna.net/nittenau/rsp/abmeldunginsausland/start" },
  { ags: "09376150", office: "Markt Wernberg-Köblitz", query: "plz=92533&behoerde=56329789764&gemeinde=664079279686", leaveOnline: "https://serviceportal.komuna.net/wernbergkoeblitz/rsp/abmeldunginsausland/start" },
  { ags: "09376151", office: "Stadt Oberviechtach", query: "plz=92526&behoerde=94553377469&gemeinde=647301502686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761512" },
  { ags: "09376153", office: "Verwaltungsgemeinschaft Pfreimd", query: "plz=92536&behoerde=62331147471&gemeinde=680857056686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761539", leaveOnline: "https://serviceportal.komuna.net/pfreimd/rsp/abmeldunginsausland/start" },
  { ags: "09376159", office: "Gemeinde Schmidgaden - Einwohnermeldeamt", query: "plz=92546&behoerde=04218926711&gemeinde=781523718686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761590", leaveOnline: "https://serviceportal.komuna.net/schmidgaden/rsp/abmeldunginsausland/start" },
  { ags: "09376160", office: "Verwaltungsgemeinschaft Schönsee", query: "plz=92539&behoerde=32108903476&gemeinde=697634833686", leaveOnline: "https://serviceportal.komuna.net/schoensee/rsp/abmeldunginsausland/start" },
  { ags: "09376161", office: "Große Kreisstadt Schwandorf", query: "plz=92421&behoerde=65664457476&gemeinde=462745955686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761610", leaveOnline: "https://serviceportal.komuna.net/schwandorf/rsp/abmeldunginsausland/start" },
  { ags: "09376162", office: "Verwaltungsgemeinschaft Schwarzenfeld", query: "plz=92548&behoerde=41774452717&gemeinde=798301495686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761639", leaveOnline: "https://serviceportal.komuna.net/schwarzenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09376163", office: "Verwaltungsgemeinschaft Schwarzenfeld", query: "plz=92521&behoerde=92107783717&gemeinde=630523725686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761639", leaveOnline: "https://serviceportal.komuna.net/schwarzenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09376164", office: "Verwaltungsgemeinschaft Neunburg vorm Wald", query: "plz=92447&behoerde=08885560718&gemeinde=580190394686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761479", leaveOnline: "https://serviceportal.komuna.net/neunburgvw/rsp/abmeldunginsausland/start" },
  { ags: "09376167", office: "Verwaltungsgemeinschaft Schönsee", query: "plz=92549&behoerde=63885525725&gemeinde=815079272686", leaveOnline: "https://serviceportal.komuna.net/schoensee/rsp/abmeldunginsausland/start" },
  { ags: "09376168", office: "Verwaltungsgemeinschaft Wackersdorf", query: "plz=92449&behoerde=65218849727&gemeinde=6062550028251", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761759", leaveOnline: "https://serviceportal.komuna.net/wackersdorf/rsp/abmeldunginsausland/start" },
  { ags: "09376169", office: "Verwaltungsgemeinschaft Schwarzenfeld", query: "plz=92551&behoerde=67885497731&gemeinde=831857049686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761639", leaveOnline: "https://serviceportal.komuna.net/schwarzenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09376170", office: "Stadt Teublitz - Fachbereich 1 Sachgebiet 1.1 Bürgerdienstleistungen/Bürgerbüro", query: "plz=93158&behoerde=34775551480&gemeinde=056634770688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761700", leaveOnline: "https://www.buergerservice-portal.de/bayern/teublitz/bsp_abmeldung_ausland/" },
  { ags: "09376171", office: "Verwaltungsgemeinschaft Oberviechtach - Sachgebiet 22 - Personalamt (Markt Winklarn‚ Schulverbände Teunz und Winklarn)‚ Liegenschaften‚ Feuerwehrwesen‚ Winterdienst", query: "plz=92552&behoerde=71218807736&gemeinde=848634826686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761519", leaveOnline: "https://serviceportal.komuna.net/oberviechtachvg/rsp/abmeldunginsausland/start" },
  { ags: "09376172", office: "Verwaltungsgemeinschaft Neunburg vorm Wald", query: "plz=92554&behoerde=38329915737&gemeinde=9283883212251", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761479", leaveOnline: "https://serviceportal.komuna.net/neunburgvw/rsp/abmeldunginsausland/start" },
  { ags: "09376173", office: "Verwaltungsgemeinschaft Pfreimd", query: "plz=92555&behoerde=57774340741&gemeinde=882190380686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761539", leaveOnline: "https://serviceportal.komuna.net/pfreimd/rsp/abmeldunginsausland/start" },
  { ags: "09376175", office: "Verwaltungsgemeinschaft Wackersdorf", query: "plz=92442&behoerde=65774284753&gemeinde=529857063686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761759", leaveOnline: "https://serviceportal.komuna.net/wackersdorf/rsp/abmeldunginsausland/start" },
  { ags: "09376176", office: "Verwaltungsgemeinschaft Schönsee", query: "plz=92557&behoerde=70440918760&gemeinde=898968157686", leaveOnline: "https://serviceportal.komuna.net/schoensee/rsp/abmeldunginsausland/start" },
  { ags: "09376178", office: "Verwaltungsgemeinschaft Oberviechtach - Sachgebiet 22 - Personalamt (Markt Winklarn‚ Schulverbände Teunz und Winklarn)‚ Liegenschaften‚ Feuerwehrwesen‚ Winterdienst", query: "plz=92559&behoerde=94551977771&gemeinde=915745934686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3761519", leaveOnline: "https://serviceportal.komuna.net/oberviechtachvg/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisSchwandorfRecords(): HousingRecord[] {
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
