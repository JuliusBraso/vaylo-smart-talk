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
  { ags: "09772111", office: "Gemeinde Adelsried", query: "plz=86477&behoerde=56886624488&gemeinde=506857574675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721110", leaveOnline: "https://www.buergerservice-portal.de/bayern/adelsried/bsp_abmeldung_ausland/" },
  { ags: "09772114", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86695&behoerde=43442157493&gemeinde=849079734676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772115", office: "Gemeinde Altenmünster", query: "plz=86450&behoerde=77664373494&gemeinde=339079804675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721150", leaveOnline: "https://serviceportal.komuna.net/altenmuenster/rsp/abmeldunginsausland/start" },
  { ags: "09772117", office: "Gemeinde Aystetten", query: "plz=86482&behoerde=16553223503&gemeinde=573968682675", leaveOnline: "https://formular.komuna.net/intelliform/forms/aystetten/verwaltung/pool/abmeldung-ausland/index?x=7597714" },
  { ags: "09772121", office: "Markt Biberbach", query: "plz=86485&behoerde=56775397513&gemeinde=607524236675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721210", leaveOnline: "https://www.buergerservice-portal.de/bayern/biberbach/bsp_abmeldung_ausland/" },
  { ags: "09772125", office: "Stadt Bobingen", query: "plz=86399&behoerde=48997907451&gemeinde=171302034675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721250", leaveOnline: "https://serviceportal.komuna.net/bobingen/rsp/abmeldunginsausland/start" },
  { ags: "09772126", office: "Verwaltungsgemeinschaft Welden", query: "plz=86486&behoerde=93664261518&gemeinde=624302013675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722169" },
  { ags: "09772130", office: "Markt Diedorf", query: "plz=86420&behoerde=68775313531&gemeinde=221635365675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721300" },
  { ags: "09772131", office: "Markt Dinkelscherben - Einwohnermeldeamt/Gewerbeamt/Fundamt", query: "plz=86424&behoerde=36553083533&gemeinde=238413142675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721310", leaveOnline: "https://www.buergerservice-portal.de/bayern/dinkelscherben/bsp_abmeldung_ausland/" },
  { ags: "09772134", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86678&behoerde=75441933541&gemeinde=664524187676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772136", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86679&behoerde=93553034543&gemeinde=681301964676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772137", office: "Verwaltungsgemeinschaft Welden", query: "plz=86494&behoerde=60664142544&gemeinde=708190898675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722169" },
  { ags: "09772141", office: "Markt Fischach", query: "plz=86850&behoerde=17664093555&gemeinde=570524145677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721410", leaveOnline: "https://www.buergerservice-portal.de/bayern/fischach/bsp_abmeldung_ausland/" },
  { ags: "09772145", office: "Gemeinde Gablingen - Einwohnermelde- und Ordnungsamt", query: "plz=86456&behoerde=71330734560&gemeinde=372635358675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721450", leaveOnline: "https://www.buergerservice-portal.de/bayern/gablingen/bsp_abmeldung_ausland/" },
  { ags: "09772147", office: "Stadt Gersthofen", query: "plz=86368&behoerde=92553391466&gemeinde=120968703675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721470", leaveOnline: "https://serviceportal.komuna.net/gersthofen/rsp/abmeldunginsausland/start" },
  { ags: "09772148", office: "Verwaltungsgemeinschaft Gessertshausen", query: "plz=86459&behoerde=25664037567&gemeinde=389413135675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721489", leaveOnline: "https://serviceportal.komuna.net/gessertshausen/rsp/abmeldunginsausland/start" },
  { ags: "09772149", office: "Gemeinde Graben", query: "plz=86836&behoerde=61219577570&gemeinde=486635260677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721490", leaveOnline: "https://www.buergerservice-portal.de/bayern/graben/bsp_abmeldung_ausland/" },
  { ags: "09772151", office: "Verwaltungsgemeinschaft Großaitingen", query: "plz=86845&behoerde=13552894574&gemeinde=553746368677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721519", leaveOnline: "https://serviceportal.komuna.net/grossaitingen/rsp/abmeldunginsausland/start" },
  { ags: "09772156", office: "Verwaltungsgemeinschaft Welden", query: "plz=86465&behoerde=72552831587&gemeinde=422968689675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722169" },
  { ags: "09772157", office: "Verwaltungsgemeinschaft Langerringen", query: "plz=86856&behoerde=90663932589&gemeinde=620857476677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721709", leaveOnline: "https://serviceportal.komuna.net/langerringen/rsp/abmeldunginsausland/start" },
  { ags: "09772159", office: "Gemeinde Horgau - Einwohnermeldeamt", query: "plz=86497&behoerde=61775012596&gemeinde=741746452675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721590" },
  { ags: "09772160", office: "Verwaltungsgemeinschaft Großaitingen", query: "plz=86507&behoerde=56330489613&gemeinde=842413114675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721519", leaveOnline: "https://serviceportal.komuna.net/grossaitingen/rsp/abmeldunginsausland/start" },
  { ags: "09772162", office: "Verwaltungsgemeinschaft Lechfeld", query: "plz=86836&behoerde=90552705614&gemeinde=503413037677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722099", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglechfeld/bsp_abmeldung_ausland/" },
  { ags: "09772163", office: "Stadt Königsbrunn - Einwohnermeldeamt", query: "plz=86343&behoerde=49553342477&gemeinde=087413149675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721630", leaveOnline: "https://www.buergerservice-portal.de/bayern/koenigsbrunn/bsp_abmeldung_ausland/" },
  { ags: "09772166", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86707&behoerde=27441569620&gemeinde=000079727677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772167", office: "Gemeinde Kutzenhausen", query: "plz=86500&behoerde=61663785621&gemeinde=775302006675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721670", leaveOnline: "https://www.buergerservice-portal.de/bayern/kutzenhausen/bsp_abmeldung_ausland/" },
  { ags: "09772168", office: "Verwaltungsgemeinschaft Stauden", query: "plz=86863&behoerde=96552663623&gemeinde=704746361677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721689", leaveOnline: "https://serviceportal.komuna.net/stauden/rsp/abmeldunginsausland/start" },
  { ags: "09772170", office: "Verwaltungsgemeinschaft Langerringen", query: "plz=86853&behoerde=46885994624&gemeinde=587301922677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721709", leaveOnline: "https://serviceportal.komuna.net/langerringen/rsp/abmeldunginsausland/start" },
  { ags: "09772171", office: "Gemeinde Langweid a.Lech - Einwohnermeldeamt / Ordnungsamt", query: "plz=86462&behoerde=97219325624&gemeinde=406190912675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721710", leaveOnline: "https://serviceportal.komuna.net/langweidlech/rsp/abmeldunginsausland/start" },
  { ags: "09772177", office: "Markt Meitingen - Einwohnermeldeamt", query: "plz=86405&behoerde=74330363640&gemeinde=188079811675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721770", leaveOnline: "https://serviceportal.komuna.net/meitingen/rsp/abmeldunginsausland/start" },
  { ags: "09772178", office: "Verwaltungsgemeinschaft Stauden", query: "plz=86866&behoerde=92441464642&gemeinde=738301915677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721689", leaveOnline: "https://serviceportal.komuna.net/stauden/rsp/abmeldunginsausland/start" },
  { ags: "09772179", office: "Verwaltungsgemeinschaft Stauden", query: "plz=86868&behoerde=26663680644&gemeinde=755079692677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721689", leaveOnline: "https://serviceportal.komuna.net/stauden/rsp/abmeldunginsausland/start" },
  { ags: "09772184", office: "Stadt Neusäß", query: "plz=86356&behoerde=20664422484&gemeinde=104190926675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721840", leaveOnline: "https://formular.komuna.net/intelliform/forms/neusaess/verwaltung/pool/abmeldung-ausland/index?x=7598384" },
  { ags: "09772185", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86695&behoerde=86330279658&gemeinde=865857511676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772186", office: "Verwaltungsgemeinschaft Großaitingen", query: "plz=86507&behoerde=56774697664&gemeinde=859190891675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721519", leaveOnline: "https://serviceportal.komuna.net/grossaitingen/rsp/abmeldunginsausland/start" },
  { ags: "09772197", office: "Verwaltungsgemeinschaft Stauden", query: "plz=86872&behoerde=19663379709&gemeinde=805413023677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721689", leaveOnline: "https://serviceportal.komuna.net/stauden/rsp/abmeldunginsausland/start" },
  { ags: "09772200", office: "Stadt Schwabmünchen", query: "plz=86830&behoerde=88442192485&gemeinde=436301929677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722000", leaveOnline: "https://serviceportal.komuna.net/schwabmuenchen/rsp/abmeldunginsausland/start" },
  { ags: "09772202", office: "Stadt Stadtbergen - Infothek", query: "plz=86391&behoerde=80663302725&gemeinde=2823994159252", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722020" },
  { ags: "09772207", office: "Markt Thierhaupten", query: "plz=86672&behoerde=22218800738&gemeinde=580635302676", leaveOnline: "https://formular.komuna.net/intelliform/forms/thierhaupten/verwaltung/pool/abmeldung-ausland/index?x=7598614" },
  { ags: "09772209", office: "Verwaltungsgemeinschaft Lechfeld", query: "plz=86836&behoerde=11440981747&gemeinde=520190814677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722099", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglechfeld/bsp_abmeldung_ausland/" },
  { ags: "09772211", office: "Verwaltungsgemeinschaft Gessertshausen", query: "plz=86514&behoerde=79885413749&gemeinde=943079776675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721489", leaveOnline: "https://serviceportal.komuna.net/gessertshausen/rsp/abmeldunginsausland/start" },
  { ags: "09772214", office: "Verwaltungsgemeinschaft Stauden", query: "plz=86877&behoerde=00663162756&gemeinde=855746354677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721689", leaveOnline: "https://serviceportal.komuna.net/stauden/rsp/abmeldunginsausland/start" },
  { ags: "09772215", office: "Gemeinde Wehringen", query: "plz=86517&behoerde=36218702759&gemeinde=959857553675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722150", leaveOnline: "https://serviceportal.komuna.net/wehringen/rsp/abmeldunginsausland/start" },
  { ags: "09772216", office: "Verwaltungsgemeinschaft Welden", query: "plz=86465&behoerde=72440904763&gemeinde=439746466675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722169" },
  { ags: "09772217", office: "Verwaltungsgemeinschaft Nordendorf", query: "plz=86707&behoerde=40218674765&gemeinde=016857504677", ewa: "https://wohnsitzanmeldung.gov.de/?b=7721859", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgnordendorf/bsp_abmeldung_ausland/" },
  { ags: "09772223", office: "Markt Zusmarshausen", query: "plz=86441&behoerde=66329719779&gemeinde=271968696675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7722230", leaveOnline: "https://www.buergerservice-portal.de/bayern/zusmarshausen/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAugsburgRecords(): HousingRecord[] {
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
