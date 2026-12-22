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
  { ags: "09777111", office: "Gemeinde Aitrang", query: "plz=87648&behoerde=58886610491&gemeinde=298635176679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbiessenhofen/bsp_abmeldung_ausland/" },
  { ags: "09777112", office: "Verwaltungsgemeinschaft Biessenhofen - Gemeindeverwaltungen", query: "plz=87640&behoerde=74219836514&gemeinde=214746291679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbiessenhofen/bsp_abmeldung_ausland/" },
  { ags: "09777114", office: "Verwaltungsgemeinschaft Eggenthal", query: "plz=87650&behoerde=19219871507&gemeinde=315412953679", leaveOnline: "https://serviceportal.komuna.net/eggenthal/rsp/abmeldunginsausland/start" },
  { ags: "09777118", office: "Gemeinde Bidingen", query: "plz=87651&behoerde=23886505514&gemeinde=332190730679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbiessenhofen/bsp_abmeldung_ausland/" },
  { ags: "09777121", office: "Verwaltungsgemeinschaft Buchloe - Einwohnermeldeamt und Gewerbeamt", query: "plz=86807&behoerde=13442367448&gemeinde=402746375677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771219", leaveOnline: "https://serviceportal.komuna.net/buchloe/rsp/abmeldunginsausland/start" },
  { ags: "09777124", office: "Verwaltungsgemeinschaft Eggenthal", query: "plz=87653&behoerde=40553055539&gemeinde=348968507679", leaveOnline: "https://serviceportal.komuna.net/eggenthal/rsp/abmeldunginsausland/start" },
  { ags: "09777125", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87637&behoerde=76108595542&gemeinde=164412960679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777128", office: "Verwaltungsgemeinschaft Eggenthal", query: "plz=87654&behoerde=03552964559&gemeinde=365746284679", leaveOnline: "https://serviceportal.komuna.net/eggenthal/rsp/abmeldunginsausland/start" },
  { ags: "09777129", office: "Stadt Füssen", query: "plz=87629&behoerde=01331224455&gemeinde=114079629679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771290", leaveOnline: "https://serviceportal.komuna.net/fuessen/rsp/abmeldunginsausland/start" },
  { ags: "09777130", office: "Gemeinde Germaringen", query: "plz=87656&behoerde=74664044565&gemeinde=382524061679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771300", leaveOnline: "https://serviceportal.komuna.net/germaringen/rsp/abmeldunginsausland/start" },
  { ags: "09777131", office: "Verwaltungsgemeinschaft Unterthingau", query: "plz=87657&behoerde=77330692569&gemeinde=399301838679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771759", leaveOnline: "https://serviceportal.komuna.net/unterthingau/rsp/abmeldunginsausland/start" },
  { ags: "09777135", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87659&behoerde=44997235596&gemeinde=097301852679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777138", office: "Verwaltungsgemeinschaft Obergünzburg - Melde- & Passamt", query: "plz=87634&behoerde=49108434577&gemeinde=130857406679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771549", leaveOnline: "https://serviceportal.komuna.net/oberguenzburg/rsp/abmeldunginsausland/start" },
  { ags: "09777139", office: "Verwaltungsgemeinschaft Pforzen", query: "plz=87660&behoerde=32219430602&gemeinde=416079615679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpforzen/bsp_abmeldung_ausland/" },
  { ags: "09777140", office: "Verwaltungsgemeinschaft Buchloe - Einwohnermeldeamt und Gewerbeamt", query: "plz=86860&behoerde=49663869603&gemeinde=671190807677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771219", leaveOnline: "https://serviceportal.komuna.net/buchloe/rsp/abmeldunginsausland/start" },
  { ags: "09777141", office: "Verwaltungsgemeinschaft Westendorf", query: "plz=87662&behoerde=50997193605&gemeinde=432857392679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771829", leaveOnline: "https://serviceportal.komuna.net/westendorf/rsp/abmeldunginsausland/start" },
  { ags: "09777144", office: "Verwaltungsgemeinschaft Unterthingau", query: "plz=87647&behoerde=26108245618&gemeinde=265079622679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771759", leaveOnline: "https://serviceportal.komuna.net/unterthingau/rsp/abmeldunginsausland/start" },
  { ags: "09777145", office: "Verwaltungsgemeinschaft Buchloe - Einwohnermeldeamt und Gewerbeamt", query: "plz=86862&behoerde=62330447622&gemeinde=687968584677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771219", leaveOnline: "https://serviceportal.komuna.net/buchloe/rsp/abmeldunginsausland/start" },
  { ags: "09777147", office: "Gemeinde Lechbruck am See", query: "plz=86983&behoerde=81774872626&gemeinde=426190772678", leaveOnline: "https://serviceportal.komuna.net/lechbruck/rsp/abmeldunginsausland/start" },
  { ags: "09777149", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87663&behoerde=15997088628&gemeinde=181190737679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777151", office: "Stadt Marktoberdorf", query: "plz=87616&behoerde=28108931470&gemeinde=063746298679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771510", leaveOnline: "https://serviceportal.komuna.net/marktoberdorf/rsp/abmeldunginsausland/start" },
  { ags: "09777152", office: "Gemeinde Mauerstetten", query: "plz=87665&behoerde=40108147639&gemeinde=466412946679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771520", leaveOnline: "https://www.buergerservice-portal.de/bayern/mauerstetten/bsp_abmeldung_ausland/" },
  { ags: "09777153", office: "Markt Nesselwang", query: "plz=87484&behoerde=80996983650&gemeinde=677857427678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771530", leaveOnline: "https://www.buergerservice-portal.de/bayern/nesselwang/bsp_abmeldung_ausland/" },
  { ags: "09777154", office: "Verwaltungsgemeinschaft Obergünzburg - Melde- & Passamt", query: "plz=87634&behoerde=71552488661&gemeinde=147635183679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771549", leaveOnline: "https://serviceportal.komuna.net/oberguenzburg/rsp/abmeldunginsausland/start" },
  { ags: "09777155", office: "Verwaltungsgemeinschaft Westendorf", query: "plz=86869&behoerde=39996920664&gemeinde=771857469677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771829", leaveOnline: "https://serviceportal.komuna.net/westendorf/rsp/abmeldunginsausland/start" },
  { ags: "09777157", office: "Verwaltungsgemeinschaft Westendorf", query: "plz=87662&behoerde=77552446670&gemeinde=449635169679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771829", leaveOnline: "https://serviceportal.komuna.net/westendorf/rsp/abmeldunginsausland/start" },
  { ags: "09777158", office: "Verwaltungsgemeinschaft Pforzen", query: "plz=87666&behoerde=15774634678&gemeinde=483190723679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpforzen/bsp_abmeldung_ausland/" },
  { ags: "09777159", office: "Gemeinde Pfronten", query: "plz=87459&behoerde=32552411678&gemeinde=543635211678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771590", leaveOnline: "https://www.buergerservice-portal.de/bayern/pfronten/bsp_abmeldung_ausland/" },
  { ags: "09777163", office: "Verwaltungsgemeinschaft Roßhaupten - Bürgerbüro", query: "plz=87669&behoerde=60663442695&gemeinde=516746277679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771669", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrosshaupten/bsp_abmeldung_ausland/" },
  { ags: "09777164", office: "Verwaltungsgemeinschaft Pforzen", query: "plz=87668&behoerde=43885665695&gemeinde=499968500679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgpforzen/bsp_abmeldung_ausland/" },
  { ags: "09777165", office: "Markt Ronsberg", query: "plz=87671&behoerde=13663421700&gemeinde=533524054679" },
  { ags: "09777166", office: "Verwaltungsgemeinschaft Roßhaupten - Bürgerbüro", query: "plz=87672&behoerde=63996752700&gemeinde=550301831679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771669", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgrosshaupten/bsp_abmeldung_ausland/" },
  { ags: "09777167", office: "Gemeinde Ruderatshofen", query: "plz=87674&behoerde=65996738703&gemeinde=567079608679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771129", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbiessenhofen/bsp_abmeldung_ausland/" },
  { ags: "09777168", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87494&behoerde=98885630702&gemeinde=661079650678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777169", office: "Gemeinde Schwangau", query: "plz=87645&behoerde=74663344716&gemeinde=248301845679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771690", leaveOnline: "https://www.buergerservice-portal.de/bayern/schwangau/bsp_abmeldung_ausland/" },
  { ags: "09777170", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87637&behoerde=26329999719&gemeinde=197968514679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777171", office: "Verwaltungsgemeinschaft Stötten a.Auerberg", query: "plz=87675&behoerde=50441058730&gemeinde=600635162679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771719", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstoettenauerberg/bsp_abmeldung_ausland/" },
  { ags: "09777172", office: "Verwaltungsgemeinschaft Westendorf", query: "plz=87677&behoerde=67218835730&gemeinde=617412939679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771829", leaveOnline: "https://serviceportal.komuna.net/westendorf/rsp/abmeldunginsausland/start" },
  { ags: "09777173", office: "Gemeinde Halblech", query: "plz=87642&behoerde=84663974580&gemeinde=231524068679", leaveOnline: "https://serviceportal.komuna.net/halblech/rsp/abmeldunginsausland/start" },
  { ags: "09777175", office: "Verwaltungsgemeinschaft Unterthingau", query: "plz=87647&behoerde=79218751748&gemeinde=281857399679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771759", leaveOnline: "https://serviceportal.komuna.net/unterthingau/rsp/abmeldunginsausland/start" },
  { ags: "09777176", office: "Verwaltungsgemeinschaft Obergünzburg - Melde- & Passamt", query: "plz=87496&behoerde=12774305749&gemeinde=761746312678", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771549", leaveOnline: "https://serviceportal.komuna.net/oberguenzburg/rsp/abmeldunginsausland/start" },
  { ags: "09777177", office: "Verwaltungsgemeinschaft Buchloe - Einwohnermeldeamt und Gewerbeamt", query: "plz=86875&behoerde=15440953753&gemeinde=838968577677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771219", leaveOnline: "https://serviceportal.komuna.net/buchloe/rsp/abmeldunginsausland/start" },
  { ags: "09777179", office: "Verwaltungsgemeinschaft Seeg", query: "plz=87616&behoerde=83218723754&gemeinde=080524075679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771709", leaveOnline: "https://serviceportal.komuna.net/seeg/rsp/abmeldunginsausland/start" },
  { ags: "09777182", office: "Verwaltungsgemeinschaft Westendorf", query: "plz=87679&behoerde=56996451765&gemeinde=634190716679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771829", leaveOnline: "https://serviceportal.komuna.net/westendorf/rsp/abmeldunginsausland/start" },
  { ags: "09777183", office: "Verwaltungsgemeinschaft Stötten a.Auerberg", query: "plz=87675&behoerde=09663449694&gemeinde=583857385679", ewa: "https://wohnsitzanmeldung.gov.de/?b=7771719", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgstoettenauerberg/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisOstallgaeuRecords(): HousingRecord[] {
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
