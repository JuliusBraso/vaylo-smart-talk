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
  { ags: "09190111", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=86972&behoerde=94442150494&gemeinde=308746333678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaltenstadt/bsp_abmeldung_ausland/" },
  { ags: "09190113", office: "Gemeinde Antdorf", query: "plz=82387&behoerde=96442136497&gemeinde=520635722667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901269" },
  { ags: "09190114", office: "Gemeinde Bernbeuren", query: "plz=86975&behoerde=22553181512&gemeinde=342301887678", leaveOnline: "https://serviceportal.komuna.net/bernbeuren/rsp/abmeldunginsausland/start" },
  { ags: "09190115", office: "Gemeinde Bernried am Starnberger See", query: "plz=82347&behoerde=72886512512&gemeinde=5995438920251", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901150", leaveOnline: "https://www.buergerservice-portal.de/bayern/bernried/bsp_abmeldung_ausland/" },
  { ags: "09190117", office: "Verwaltungsgemeinschaft Rottenbuch", query: "plz=82389&behoerde=25886491517&gemeinde=537413499667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901459", leaveOnline: "https://serviceportal.komuna.net/rottenbuch/rsp/abmeldunginsausland/start" },
  { ags: "09190118", office: "Gemeinde Bernbeuren", query: "plz=86977&behoerde=14442010525&gemeinde=359079664678", leaveOnline: "https://serviceportal.komuna.net/bernbeuren/rsp/abmeldunginsausland/start" },
  { ags: "09190120", office: "Verwaltungsgemeinschaft Huglfing", query: "plz=82390&behoerde=55330846536&gemeinde=554191276667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901319" },
  { ags: "09190121", office: "Verwaltungsgemeinschaft Huglfing", query: "plz=82436&behoerde=41219717540&gemeinde=872969039667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901319" },
  { ags: "09190126", office: "Verwaltungsgemeinschaft Habach", query: "plz=82392&behoerde=00108427579&gemeinde=570969053667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901269" },
  { ags: "09190129", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=86978&behoerde=26219472593&gemeinde=375857441678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaltenstadt/bsp_abmeldung_ausland/" },
  { ags: "09190130", office: "Gemeinde Hohenpeißenberg", query: "plz=82383&behoerde=93330580593&gemeinde=470302391667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901300", leaveOnline: "https://www.buergerservice-portal.de/bayern/hohenpeissenberg/bsp_abmeldung_ausland/" },
  { ags: "09190131", office: "Verwaltungsgemeinschaft Huglfing", query: "plz=82386&behoerde=45663897597&gemeinde=487080168667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901319" },
  { ags: "09190132", office: "Verwaltungsgemeinschaft Seeshaupt", query: "plz=82393&behoerde=79886113598&gemeinde=587746830667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901529", leaveOnline: "https://serviceportal.komuna.net/seeshaupt/rsp/abmeldunginsausland/start" },
  { ags: "09190133", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=86980&behoerde=47663883600&gemeinde=392635218678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaltenstadt/bsp_abmeldung_ausland/" },
  { ags: "09190135", office: "Verwaltungsgemeinschaft Huglfing", query: "plz=82386&behoerde=38663596662&gemeinde=503857945667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901319" },
  { ags: "09190136", office: "Verwaltungsgemeinschaft Habach", query: "plz=82395&behoerde=08441352667&gemeinde=604524607667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901269" },
  { ags: "09190138", office: "Gemeinde Pähl", query: "plz=82396&behoerde=28552439672&gemeinde=621302384667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901380", leaveOnline: "https://www.buergerservice-portal.de/bayern/paehl/bsp_abmeldung_ausland/" },
  { ags: "09190139", office: "Markt Peißenberg", query: "plz=82380&behoerde=96330209673&gemeinde=453524614667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901390", leaveOnline: "https://www.buergerservice-portal.de/bayern/peissenberg/bsp_abmeldung_ausland/" },
  { ags: "09190140", office: "Markt Peiting", query: "plz=86971&behoerde=13107986674&gemeinde=291968556678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901400", leaveOnline: "https://formular.komuna.net/intelliform/forms/peiting/verwaltung/pool/abmeldung-ausland/index?x=1777944" },
  { ags: "09190141", office: "Stadt Penzberg", query: "plz=82377&behoerde=72442304461&gemeinde=436746837667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901410", leaveOnline: "https://www.buergerservice-portal.de/bayern/penzberg/bsp_abmeldung_ausland/" },
  { ags: "09190142", office: "Gemeinde Polling", query: "plz=82398&behoerde=84885728681&gemeinde=638080161667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901420", leaveOnline: "https://serviceportal.komuna.net/polling/rsp/abmeldunginsausland/start" },
  { ags: "09190143", office: "Verwaltungsgemeinschaft Steingaden", query: "plz=86984&behoerde=36552383684&gemeinde=442968549678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901549", leaveOnline: "https://serviceportal.komuna.net/steingaden/rsp/abmeldunginsausland/start" },
  { ags: "09190144", office: "Gemeinde Raisting", query: "plz=82399&behoerde=38552369687&gemeinde=654857938667" },
  { ags: "09190145", office: "Verwaltungsgemeinschaft Rottenbuch", query: "plz=82401&behoerde=31774522702&gemeinde=671635715667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901459", leaveOnline: "https://serviceportal.komuna.net/rottenbuch/rsp/abmeldunginsausland/start" },
  { ags: "09190148", office: "Stadt Schongau", query: "plz=86956&behoerde=26108945467&gemeinde=275190779678" },
  { ags: "09190149", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=86986&behoerde=73996682715&gemeinde=459746326678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaltenstadt/bsp_abmeldung_ausland/" },
  { ags: "09190151", office: "Verwaltungsgemeinschaft Altenstadt", query: "plz=86987&behoerde=07552236716&gemeinde=476524103678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901119", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaltenstadt/bsp_abmeldung_ausland/" },
  { ags: "09190152", office: "Verwaltungsgemeinschaft Seeshaupt", query: "plz=82402&behoerde=76663330719&gemeinde=688413492667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901529", leaveOnline: "https://serviceportal.komuna.net/seeshaupt/rsp/abmeldunginsausland/start" },
  { ags: "09190153", office: "Verwaltungsgemeinschaft Habach", query: "plz=82404&behoerde=28329985722&gemeinde=705191269667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901269" },
  { ags: "09190154", office: "Verwaltungsgemeinschaft Steingaden", query: "plz=86989&behoerde=15552180728&gemeinde=493301880678", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901549", leaveOnline: "https://serviceportal.komuna.net/steingaden/rsp/abmeldunginsausland/start" },
  { ags: "09190157", office: "Stadt Weilheim in Oberbayern", query: "plz=82362&behoerde=47553356474&gemeinde=419969060667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901570", leaveOnline: "https://www.buergerservice-portal.de/bayern/weilheim/bsp_abmeldung_ausland/" },
  { ags: "09190158", office: "Gemeinde Wessobrunn", query: "plz=82405&behoerde=23440897765&gemeinde=7941216144252", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901580", leaveOnline: "https://serviceportal.komuna.net/wessobrunn/rsp/abmeldunginsausland/start" },
  { ags: "09190159", office: "Gemeinde Wielenbach", query: "plz=82407&behoerde=91218667766&gemeinde=738746823667", leaveOnline: "https://serviceportal.komuna.net/wielenbach/rsp/abmeldunginsausland/start" },
  { ags: "09190160", office: "Verwaltungsgemeinschaft Steingaden", query: "plz=82409&behoerde=76440876769&gemeinde=755524600667", ewa: "https://wohnsitzanmeldung.gov.de/?b=1901549", leaveOnline: "https://serviceportal.komuna.net/steingaden/rsp/abmeldunginsausland/start" },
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

export function landkreisWeilheimSchongauRecords(): HousingRecord[] {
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
