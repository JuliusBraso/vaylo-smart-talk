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
  { ags: "09278112", office: "Verwaltungsgemeinschaft Rain", query: "plz=94345&behoerde=40775509489&gemeinde=640412428690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781779", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrainsr/bsp_abmeldung_ausland/" },
  { ags: "09278113", office: "Verwaltungsgemeinschaft Aiterhofen", query: "plz=94330&behoerde=42108833491&gemeinde=489412435690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaiterhofen/bsp_abmeldung_ausland/" },
  { ags: "09278116", office: "Verwaltungsgemeinschaft Mitterfels - Meldeamt und Gewerbeamt", query: "plz=94347&behoerde=80997683499&gemeinde=657190205690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmitterfels/bsp_abmeldung_ausland/" },
  { ags: "09278117", office: "Verwaltungsgemeinschaft Rain", query: "plz=94348&behoerde=98442122500&gemeinde=673967982690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781779", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrainsr/bsp_abmeldung_ausland/" },
  { ags: "09278118", office: "Stadt Bogen", query: "plz=94327&behoerde=28886820446&gemeinde=472634658690", leaveOnline: "https://www.buergerservice-portal.de/bayern/bogen/bsp_abmeldung_ausland/" },
  { ags: "09278120", office: "Verwaltungsgemeinschaft Mitterfels - Meldeamt und Gewerbeamt", query: "plz=94350&behoerde=15664107552&gemeinde=690745759690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmitterfels/bsp_abmeldung_ausland/" },
  { ags: "09278121", office: "Gemeinde Feldkirchen - Bürgerservice", query: "plz=94351&behoerde=49886323553&gemeinde=707523536690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781210", leaveOnline: "https://www.buergerservice-portal.de/bayern/feldkircheninb/bsp_abmeldung_ausland/" },
  { ags: "09278123", office: "Stadt Geiselhöring - Bürgerbüro", query: "plz=94333&behoerde=81220137449&gemeinde=522967989690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781230" },
  { ags: "09278129", office: "Gemeinde Haibach", query: "plz=94353&behoerde=83997312579&gemeinde=724301313690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781290", leaveOnline: "https://www.buergerservice-portal.de/bayern/haibachnb/bsp_abmeldung_ausland/" },
  { ags: "09278134", office: "Verwaltungsgemeinschaft Mitterfels - Meldeamt und Gewerbeamt", query: "plz=94354&behoerde=52441744582&gemeinde=741079090690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmitterfels/bsp_abmeldung_ausland/" },
  { ags: "09278139", office: "Verwaltungsgemeinschaft Hunderdorf - Ordnungswesen / Meldeamt / Standesamt", query: "plz=94336&behoerde=95997228597&gemeinde=539745766690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghunderdorf/bsp_abmeldung_ausland/" },
  { ags: "09278140", office: "Verwaltungsgemeinschaft Straßkirchen - Einwohnermeldeamt", query: "plz=94342&behoerde=98663876601&gemeinde=590079097690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781929", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstrasskirchen/bsp_abmeldung_ausland/" },
  { ags: "09278141", office: "Gemeinde Kirchroth - Sachgebiet 21 - Bürgerservice, Standes-/Meldeamt, Ordnungswesen", query: "plz=94356&behoerde=55663827612&gemeinde=757856867690" },
  { ags: "09278143", office: "Gemeinde Konzell", query: "plz=94357&behoerde=42219360617&gemeinde=774634644690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781430" },
  { ags: "09278144", office: "Gemeinde Laberweinting", query: "plz=84082&behoerde=95219339621&gemeinde=674857798670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781440", leaveOnline: "https://www.buergerservice-portal.de/bayern/laberweinting/bsp_abmeldung_ausland/" },
  { ags: "09278146", office: "Gemeinde Leiblfing - Bürgerbüro", query: "plz=94339&behoerde=32108203627&gemeinde=573301320690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781460", leaveOnline: "https://www.buergerservice-portal.de/bayern/leiblfing/bsp_abmeldung_ausland/" },
  { ags: "09278147", office: "Verwaltungsgemeinschaft Stallwang", query: "plz=94359&behoerde=50885966630&gemeinde=791412421690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstallwang/bsp_abmeldung_ausland/" },
  { ags: "09278148", office: "Markt Mallersdorf-Pfaffenberg", query: "plz=84066&behoerde=36108175633&gemeinde=590968913670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781480", leaveOnline: "https://www.buergerservice-portal.de/bayern/mallersdorfpfaffenberg/bsp_abmeldung_ausland/" },
  { ags: "09278149", office: "Verwaltungsgemeinschaft Schwarzach", query: "plz=94553&behoerde=36774837634&gemeinde=730967933691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781879" },
  { ags: "09278151", office: "Verwaltungsgemeinschaft Mitterfels - Meldeamt und Gewerbeamt", query: "plz=94360&behoerde=93774788644&gemeinde=808190198690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781519", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgmitterfels/bsp_abmeldung_ausland/" },
  { ags: "09278154", office: "Verwaltungsgemeinschaft Hunderdorf - Ordnungswesen / Meldeamt / Standesamt", query: "plz=94362&behoerde=99774746653&gemeinde=824967975690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghunderdorf/bsp_abmeldung_ausland/" },
  { ags: "09278159", office: "Verwaltungsgemeinschaft Schwarzach", query: "plz=94559&behoerde=35996948658&gemeinde=781301264691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781879" },
  { ags: "09278167", office: "Gemeinde Oberschneiding - Einwohnermeldeamt/Ordnungsamt", query: "plz=94363&behoerde=24552467666&gemeinde=841745752690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781670", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberschneiding/bsp_abmeldung_ausland/" },
  { ags: "09278170", office: "Gemeinde Parkstetten - Bürgerbüro", query: "plz=94365&behoerde=95663547672&gemeinde=858523529690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781700" },
  { ags: "09278171", office: "Verwaltungsgemeinschaft Schwarzach", query: "plz=94366&behoerde=96996871674&gemeinde=875301306690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781879" },
  { ags: "09278172", office: "Verwaltungsgemeinschaft Rain", query: "plz=94368&behoerde=13774648675&gemeinde=892079083690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781779", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrainsr/bsp_abmeldung_ausland/" },
  { ags: "09278177", office: "Verwaltungsgemeinschaft Rain", query: "plz=94369&behoerde=21774592687&gemeinde=908856860690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781779", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrainsr/bsp_abmeldung_ausland/" },
  { ags: "09278178", office: "Gemeinde Rattenberg - Bürgerbüro", query: "plz=94371&behoerde=89552362688&gemeinde=925634637690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781780", leaveOnline: "https://www.buergerservice-portal.de/bayern/rattenberg/bsp_abmeldung_ausland/" },
  { ags: "09278179", office: "Verwaltungsgemeinschaft Stallwang", query: "plz=94372&behoerde=23107916689&gemeinde=942412414690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstallwang/bsp_abmeldung_ausland/" },
  { ags: "09278182", office: "Verwaltungsgemeinschaft Aiterhofen", query: "plz=94330&behoerde=00885616706&gemeinde=506190212690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781139", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaiterhofen/bsp_abmeldung_ausland/" },
  { ags: "09278184", office: "Gemeinde Sankt Englmar", query: "plz=94379&behoerde=35107832707&gemeinde=7620412568-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781840", leaveOnline: "https://www.buergerservice-portal.de/bayern/sanktenglmar/bsp_abmeldung_ausland/" },
  { ags: "09278187", office: "Verwaltungsgemeinschaft Schwarzach", query: "plz=94374&behoerde=08218898717&gemeinde=959190191690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781879" },
  { ags: "09278189", office: "Verwaltungsgemeinschaft Stallwang", query: "plz=94375&behoerde=14218856726&gemeinde=975967968690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781899", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstallwang/bsp_abmeldung_ausland/" },
  { ags: "09278190", office: "Gemeinde Steinach - Paß- und Meldeamt", query: "plz=94377&behoerde=31663295727&gemeinde=992745745690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781900", leaveOnline: "https://www.buergerservice-portal.de/bayern/steinach/bsp_abmeldung_ausland/" },
  { ags: "09278192", office: "Verwaltungsgemeinschaft Straßkirchen - Einwohnermeldeamt", query: "plz=94342&behoerde=00774389731&gemeinde=606856874690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781929", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstrasskirchen/bsp_abmeldung_ausland/" },
  { ags: "09278197", office: "Gemeinde Wiesenfelden", query: "plz=94344&behoerde=75107552767&gemeinde=623634651690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781970", leaveOnline: "https://www.buergerservice-portal.de/bayern/wiesenfelden/bsp_abmeldung_ausland/" },
  { ags: "09278198", office: "Verwaltungsgemeinschaft Hunderdorf - Ordnungswesen / Meldeamt / Standesamt", query: "plz=94336&behoerde=10663092771&gemeinde=556523543690", ewa: "https://wohnsitzanmeldung.gov.de/?b=2781399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghunderdorf/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisStraubingBogenRecords(): HousingRecord[] {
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
