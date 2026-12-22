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
  { ags: "09277111", office: "Markt Arnstorf", query: "plz=94424&behoerde=30664352499&gemeinde=059856853691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771110", leaveOnline: "https://www.buergerservice-portal.de/bayern/arnstorf/bsp_abmeldung_ausland/" },
  { ags: "09277112", office: "Verwaltungsgemeinschaft Bad Birnbach", query: "plz=94137&behoerde=19886533508&gemeinde=700856916689", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771139" },
  { ags: "09277113", office: "Verwaltungsgemeinschaft Bad Birnbach", query: "plz=84364&behoerde=01108770505&gemeinde=614413310671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771139" },
  { ags: "09277114", office: "Gemeinde Dietersburg", query: "plz=84378&behoerde=35886421532&gemeinde=715079972671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771140", leaveOnline: "https://serviceportal.komuna.net/dietersburg/rsp/abmeldunginsausland/start" },
  { ags: "09277116", office: "Stadt Eggenfelden", query: "plz=84307&behoerde=77220165443&gemeinde=413079986671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771160", leaveOnline: "https://www.buergerservice-portal.de/bayern/eggenfelden/bsp_abmeldung_ausland/" },
  { ags: "09277117", office: "Gemeinde Egglham", query: "plz=84385&behoerde=57330832539&gemeinde=765413303671", leaveOnline: "https://serviceportal.komuna.net/egglham/rsp/abmeldunginsausland/start" },
  { ags: "09277118", office: "Verwaltungsgemeinschaft Ering", query: "plz=94140&behoerde=45886351547&gemeinde=734412470689" },
  { ags: "09277119", office: "Verwaltungsgemeinschaft Falkenberg", query: "plz=84326&behoerde=82108553551&gemeinde=446635540671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771199", leaveOnline: "https://serviceportal.komuna.net/falkenberg/rsp/abmeldunginsausland/start" },
  { ags: "09277121", office: "Markt Gangkofen", query: "plz=84140&behoerde=88775173561&gemeinde=993635561670", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771210" },
  { ags: "09277122", office: "Verwaltungsgemeinschaft Massing", query: "plz=84552&behoerde=24330713565&gemeinde=520413268672", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771339", leaveOnline: "https://serviceportal.komuna.net/massing/rsp/abmeldunginsausland/start" },
  { ags: "09277124", office: "Gemeinde Hebertsfelden", query: "plz=84332&behoerde=53775068584&gemeinde=496968871671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771240", leaveOnline: "https://serviceportal.komuna.net/hebertsfelden/rsp/abmeldunginsausland/start" },
  { ags: "09277126", office: "Gemeinde Johanniskirchen", query: "plz=84381&behoerde=50330531604&gemeinde=731857749671", leaveOnline: "https://serviceportal.komuna.net/johanniskirchen/rsp/abmeldunginsausland/start" },
  { ags: "09277127", office: "Gemeinde Julbach", query: "plz=84387&behoerde=67108308604&gemeinde=782191080671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771270", leaveOnline: "https://serviceportal.komuna.net/julbach/rsp/abmeldunginsausland/start" },
  { ags: "09277128", office: "Gemeinde Kirchdorf a.Inn", query: "plz=84375&behoerde=37552726610&gemeinde=698302195671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771280", leaveOnline: "https://serviceportal.komuna.net/kirchdorfainn/rsp/abmeldunginsausland/start" },
  { ags: "09277131", office: "Verwaltungsgemeinschaft Falkenberg", query: "plz=84333&behoerde=19330398633&gemeinde=513746648671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771199", leaveOnline: "https://serviceportal.komuna.net/falkenberg/rsp/abmeldunginsausland/start" },
  { ags: "09277133", office: "Verwaltungsgemeinschaft Massing", query: "plz=84323&behoerde=06552593639&gemeinde=429857763671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771339", leaveOnline: "https://serviceportal.komuna.net/massing/rsp/abmeldunginsausland/start" },
  { ags: "09277134", office: "Gemeinde Mitterskirchen", query: "plz=84335&behoerde=10552565645&gemeinde=530524425671", leaveOnline: "https://formular.komuna.net/intelliform/forms/mitterskirchen/verwaltung/pool/abmeldung-ausland/index?x=2647884" },
  { ags: "09277138", office: "Stadt Pfarrkirchen - Sachgebiet 3.2 - Bürgerbüro", query: "plz=84347&behoerde=71108980459&gemeinde=580857756671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771380", leaveOnline: "https://serviceportal.komuna.net/pfarrkirchen/rsp/abmeldunginsausland/start" },
  { ags: "09277139", office: "Gemeinde Postmünster", query: "plz=84389&behoerde=52663498683&gemeinde=798968857671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771390", leaveOnline: "https://serviceportal.komuna.net/postmuenster/rsp/abmeldunginsausland/start" },
  { ags: "09277140", office: "Verwaltungsgemeinschaft Tann", query: "plz=84367&behoerde=59996780694&gemeinde=631191087671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771489", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtann/bsp_abmeldung_ausland/" },
  { ags: "09277141", office: "Verwaltungsgemeinschaft Falkenberg", query: "plz=84326&behoerde=61330104696&gemeinde=463413317671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771199", leaveOnline: "https://serviceportal.komuna.net/falkenberg/rsp/abmeldunginsausland/start" },
  { ags: "09277142", office: "Gemeinde Roßbach", query: "plz=94439&behoerde=47218975700&gemeinde=143745738691", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771420" },
  { ags: "09277144", office: "Gemeinde Schönau", query: "plz=84337&behoerde=39107804713&gemeinde=547302202671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771440" },
  { ags: "09277145", office: "Stadt Simbach a.Inn", query: "plz=84359&behoerde=57664513464&gemeinde=597635533671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771450" },
  { ags: "09277147", office: "Verwaltungsgemeinschaft Ering", query: "plz=94166&behoerde=51107720731&gemeinde=002856902690" },
  { ags: "09277148", office: "Verwaltungsgemeinschaft Tann", query: "plz=84367&behoerde=36329929734&gemeinde=647968864671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771489", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgtann/bsp_abmeldung_ausland/" },
  { ags: "09277149", office: "Markt Triftern - Bürgerdienste", query: "plz=84371&behoerde=41663225742&gemeinde=681524418671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771490", leaveOnline: "https://serviceportal.komuna.net/triftern/rsp/abmeldunginsausland/start" },
  { ags: "09277151", office: "Gemeinde Unterdietfurt", query: "plz=84339&behoerde=10774319746&gemeinde=564079979671", leaveOnline: "https://formular.komuna.net/intelliform/forms/unterdietfurt/verwaltung/pool/abmeldung-ausland/index?x=2648054" },
  { ags: "09277152", office: "Gemeinde Wittibreut", query: "plz=84384&behoerde=28774193773&gemeinde=748635526671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771520", leaveOnline: "https://formular.komuna.net/intelliform/forms/wittibreut/verwaltung/pool/abmeldung-ausland/index?x=2648064" },
  { ags: "09277153", office: "Markt Wurmannsquick", query: "plz=84329&behoerde=30774179776&gemeinde=480191094671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771530", leaveOnline: "https://www.buergerservice-portal.de/bayern/wurmannsquick/bsp_abmeldung_ausland/" },
  { ags: "09277154", office: "Gemeinde Zeilarn", query: "plz=84367&behoerde=31440841777&gemeinde=664746641671", ewa: "https://wohnsitzanmeldung.gov.de/?b=2771540", leaveOnline: "https://serviceportal.komuna.net/zeilarn/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisRottalInnRecords(): HousingRecord[] {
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
