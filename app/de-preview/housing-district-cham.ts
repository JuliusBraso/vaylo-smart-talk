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
  { ags: "09372112", office: "Gemeinde Arnschwang", query: "plz=93473&behoerde=13886575499&gemeinde=996190282688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721120", leaveOnline: "https://serviceportal.komuna.net/arnschwang/rsp/abmeldunginsausland/start" },
  { ags: "09372113", office: "Gemeinde Arrach", query: "plz=93474&behoerde=47442129499&gemeinde=012968059689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721130", leaveOnline: "https://www.buergerservice-portal.de/bayern/arrach/bsp_abmeldung_ausland/" },
  { ags: "09372115", office: "Gemeinde Blaibach", query: "plz=93476&behoerde=58775383516&gemeinde=029745836689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721150", leaveOnline: "https://www.buergerservice-portal.de/bayern/blaibach/bsp_abmeldung_ausland/" },
  { ags: "09372116", office: "Stadt Cham - Ordnungsamt", query: "plz=93413&behoerde=93997942443&gemeinde=761301404688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721160", leaveOnline: "https://serviceportal.komuna.net/cham/rsp/abmeldunginsausland/start" },
  { ags: "09372117", office: "Gemeinde Chamerau - Bürgerbüro", query: "plz=93466&behoerde=83553104528&gemeinde=929079174688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721170", leaveOnline: "https://www.buergerservice-portal.de/bayern/chamerau/bsp_abmeldung_ausland/" },
  { ags: "09372124", office: "Markt Eschlkam", query: "plz=93458&behoerde=96886344548&gemeinde=878745843688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721240", leaveOnline: "https://www.buergerservice-portal.de/bayern/eschlkam/bsp_abmeldung_ausland/" },
  { ags: "09372125", office: "Verwaltungsgemeinschaft Falkenstein", query: "plz=93167&behoerde=32441884552&gemeinde=123745878688", leaveOnline: "https://serviceportal.komuna.net/falkenstein/rsp/abmeldunginsausland/start" },
  { ags: "09372126", office: "Stadt Furth im Wald", query: "plz=93437&behoerde=16109015452&gemeinde=794856958688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721260" },
  { ags: "09372128", office: "Verwaltungsgemeinschaft Weiding", query: "plz=93477&behoerde=43108476568&gemeinde=046523613689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721749" },
  { ags: "09372130", office: "Gemeinde Grafenwiesen - Einwohnermeldeamt", query: "plz=93479&behoerde=61886239571&gemeinde=063301390689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721300", leaveOnline: "https://www.buergerservice-portal.de/bayern/grafenwiesen/bsp_abmeldung_ausland/" },
  { ags: "09372135", office: "Gemeinde Hohenwarth - Einwohnermeldeamt", query: "plz=93480&behoerde=77219465594&gemeinde=080079167689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721350", leaveOnline: "https://www.buergerservice-portal.de/bayern/hohenwarth/bsp_abmeldung_ausland/" },
  { ags: "09372137", office: "Stadt Bad Kötzting", query: "plz=93444&behoerde=37553426459&gemeinde=6045772251251" },
  { ags: "09372138", office: "Markt Lam", query: "plz=93462&behoerde=45552670622&gemeinde=895523620688", leaveOnline: "https://serviceportal.komuna.net/lam/rsp/abmeldunginsausland/start" },
  { ags: "09372142", office: "Verwaltungsgemeinschaft Falkenstein", query: "plz=93185&behoerde=75663687642&gemeinde=291523648688", leaveOnline: "https://serviceportal.komuna.net/falkenstein/rsp/abmeldunginsausland/start" },
  { ags: "09372143", office: "Gemeinde Miltach", query: "plz=93468&behoerde=09219241643&gemeinde=945856951688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721430", leaveOnline: "https://www.buergerservice-portal.de/bayern/miltach/bsp_abmeldung_ausland/" },
  { ags: "09372144", office: "Markt Neukirchen b.Hl.Blut", query: "plz=93453&behoerde=16552523654&gemeinde=845190289688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721440", leaveOnline: "https://www.buergerservice-portal.de/bayern/neukirchenhlblut/bsp_abmeldung_ausland/" },
  { ags: "09372146", office: "Gemeinde Pemfling", query: "plz=93482&behoerde=29885763674&gemeinde=096856944689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721460" },
  { ags: "09372147", office: "Verwaltungsgemeinschaft Stamsried", query: "plz=93483&behoerde=02330167683&gemeinde=113634721689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721619", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstamsried/bsp_abmeldung_ausland/" },
  { ags: "09372149", office: "Verwaltungsgemeinschaft Walderbach", query: "plz=93189&behoerde=07663463691&gemeinde=341856979688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721709", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwalderbach/bsp_abmeldung_ausland/" },
  { ags: "09372150", office: "Verwaltungsgemeinschaft Falkenstein", query: "plz=93191&behoerde=76107895693&gemeinde=358634756688", leaveOnline: "https://serviceportal.komuna.net/falkenstein/rsp/abmeldunginsausland/start" },
  { ags: "09372151", office: "Gemeinde Rimbach", query: "plz=93485&behoerde=78107881696&gemeinde=130412498689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721510", leaveOnline: "https://serviceportal.komuna.net/rimbach/rsp/abmeldunginsausland/start" },
  { ags: "09372153", office: "Stadt Roding", query: "plz=93426&behoerde=45553370471&gemeinde=778079181688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721530" },
  { ags: "09372154", office: "Stadt Rötz", query: "plz=92444&behoerde=46220032472&gemeinde=546634840686", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721540", leaveOnline: "https://serviceportal.komuna.net/roetz/rsp/abmeldunginsausland/start" },
  { ags: "09372155", office: "Gemeinde Runding", query: "plz=93486&behoerde=83441177704&gemeinde=147190275689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721550", leaveOnline: "https://www.buergerservice-portal.de/bayern/runding/bsp_abmeldung_ausland/" },
  { ags: "09372157", office: "Gemeinde Schönthal", query: "plz=93488&behoerde=06885574715&gemeinde=163968052689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721570", leaveOnline: "https://www.buergerservice-portal.de/bayern/schoenthal/bsp_abmeldung_ausland/" },
  { ags: "09372158", office: "Gemeinde Schorndorf", query: "plz=93489&behoerde=57218905715&gemeinde=180745829689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721580", leaveOnline: "https://www.buergerservice-portal.de/bayern/schorndorf/bsp_abmeldung_ausland/" },
  { ags: "09372161", office: "Verwaltungsgemeinschaft Stamsried", query: "plz=93491&behoerde=81329964726&gemeinde=197523606689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721619", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstamsried/bsp_abmeldung_ausland/" },
  { ags: "09372163", office: "Verwaltungsgemeinschaft Tiefenbach", query: "plz=93464&behoerde=06774347740&gemeinde=912301397688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721639" },
  { ags: "09372164", office: "Gemeinde Traitsching", query: "plz=93455&behoerde=24218786741&gemeinde=861968066688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721640", leaveOnline: "https://formular.komuna.net/intelliform/forms/traitsching/verwaltung/pool/abmeldung-ausland/index?x=3598184" },
  { ags: "09372165", office: "Verwaltungsgemeinschaft Tiefenbach", query: "plz=93492&behoerde=08107671742&gemeinde=214301383689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721639" },
  { ags: "09372167", office: "Verwaltungsgemeinschaft Wald", query: "plz=93199&behoerde=81774172777&gemeinde=442523641688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721699", leaveOnline: "https://serviceportal.komuna.net/wald/rsp/abmeldunginsausland/start" },
  { ags: "09372168", office: "Gemeinde Waffenbrunn", query: "plz=93494&behoerde=82552061753&gemeinde=231079160689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721680", leaveOnline: "https://www.buergerservice-portal.de/bayern/waffenbrunn/bsp_abmeldung_ausland/" },
  { ags: "09372169", office: "Verwaltungsgemeinschaft Wald", query: "plz=93192&behoerde=66440946754&gemeinde=375412533688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721699", leaveOnline: "https://serviceportal.komuna.net/wald/rsp/abmeldunginsausland/start" },
  { ags: "09372170", office: "Verwaltungsgemeinschaft Walderbach", query: "plz=93194&behoerde=50329831755&gemeinde=392190310688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721709", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwalderbach/bsp_abmeldung_ausland/" },
  { ags: "09372171", office: "Stadt Waldmünchen - Meldeamt / Bürgerbüro", query: "plz=93449&behoerde=68331105480&gemeinde=828412512688", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721710", leaveOnline: "https://serviceportal.komuna.net/waldmuenchen/rsp/abmeldunginsausland/start" },
  { ags: "09372174", office: "Verwaltungsgemeinschaft Weiding", query: "plz=93495&behoerde=53663141760&gemeinde=247856937689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721749" },
  { ags: "09372175", office: "Gemeinde Willmering", query: "plz=93497&behoerde=77107538770&gemeinde=264634714689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721750", leaveOnline: "https://www.buergerservice-portal.de/bayern/willmering/bsp_abmeldung_ausland/" },
  { ags: "09372177", office: "Gemeinde Zandt - Einwohnermeldeamt", query: "plz=93499&behoerde=81107510776&gemeinde=281412491689", ewa: "https://wohnsitzanmeldung.gov.de/?b=3721770", leaveOnline: "https://www.buergerservice-portal.de/bayern/zandt/bsp_abmeldung_ausland/" },
  { ags: "09372178", office: "Gemeinde Lohberg", query: "plz=93470&behoerde=00552635630&gemeinde=962634728688", leaveOnline: "https://www.buergerservice-portal.de/bayern/lohberg/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisChamRecords(): HousingRecord[] {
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
