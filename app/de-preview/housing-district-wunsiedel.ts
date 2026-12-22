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
  { ags: "09479111", office: "Verwaltungsgemeinschaft Tröstau", query: "plz=95680&behoerde=67553216504&gemeinde=593301180693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791619", leaveOnline: "https://formular.komuna.net/intelliform/forms/troestau/verwaltung/pool/abmeldung-ausland/index?x=4668163" },
  { ags: "09479112", office: "Stadt Arzberg - Einwohnermelde-/Ordnungsamt", query: "plz=95659&behoerde=58442402440&gemeinde=492634518693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791120", leaveOnline: "https://www.buergerservice-portal.de/bayern/arzberg/bsp_abmeldung_ausland/" },
  { ags: "09479126", office: "Verwaltungsgemeinschaft Thiersheim", query: "plz=95186&behoerde=91997256591&gemeinde=318190128692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgthiersheim/bsp_abmeldung_ausland/" },
  { ags: "09479127", office: "Verwaltungsgemeinschaft Schirnding", query: "plz=95691&behoerde=16775677453&gemeinde=710745619693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791479", leaveOnline: "https://serviceportal.komuna.net/schirnding/rsp/abmeldunginsausland/start" },
  { ags: "09479129", office: "Stadt Kirchenlamitz", query: "plz=95158&behoerde=67775670454&gemeinde=116856804692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791290", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchenlamitz/bsp_abmeldung_ausland/" },
  { ags: "09479135", office: "Stadt Marktleuthen", query: "plz=95168&behoerde=52997879457&gemeinde=150412358692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791350", leaveOnline: "https://www.buergerservice-portal.de/bayern/marktleuthen/bsp_abmeldung_ausland/" },
  { ags: "09479136", office: "Große Kreisstadt Marktredwitz - Einwohnermeldeamt", query: "plz=95615&behoerde=53664541458&gemeinde=8729326755253", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791360" },
  { ags: "09479138", office: "Verwaltungsgemeinschaft Tröstau", query: "plz=95697&behoerde=97108098649&gemeinde=777856727693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791619", leaveOnline: "https://formular.komuna.net/intelliform/forms/troestau/verwaltung/pool/abmeldung-ausland/index?x=4668163" },
  { ags: "09479145", office: "Gemeinde Röslau", query: "plz=95195&behoerde=30441198700&gemeinde=418856790692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791450", leaveOnline: "https://serviceportal.komuna.net/roeslau/rsp/abmeldunginsausland/start" },
  { ags: "09479147", office: "Verwaltungsgemeinschaft Schirnding", query: "plz=95706&behoerde=20330041710&gemeinde=878523389693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791479", leaveOnline: "https://serviceportal.komuna.net/schirnding/rsp/abmeldunginsausland/start" },
  { ags: "09479150", office: "Stadt Schönwald", query: "plz=95173&behoerde=10664492469&gemeinde=167190135692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791500", leaveOnline: "https://www.buergerservice-portal.de/bayern/schoenwald/bsp_abmeldung_ausland/" },
  { ags: "09479152", office: "Große Kreisstadt Selb", query: "plz=95100&behoerde=95220039470&gemeinde=982634588691", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791520", leaveOnline: "https://www.buergerservice-portal.de/bayern/selb/bsp_abmeldung_ausland/" },
  { ags: "09479158", office: "Verwaltungsgemeinschaft Thiersheim", query: "plz=95707&behoerde=38996577738&gemeinde=895301166693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgthiersheim/bsp_abmeldung_ausland/" },
  { ags: "09479159", office: "Verwaltungsgemeinschaft Thiersheim", query: "plz=95199&behoerde=55774354738&gemeinde=452412344692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791589", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgthiersheim/bsp_abmeldung_ausland/" },
  { ags: "09479161", office: "Verwaltungsgemeinschaft Tröstau", query: "plz=95709&behoerde=75218779742&gemeinde=912078943693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791619", leaveOnline: "https://formular.komuna.net/intelliform/forms/troestau/verwaltung/pool/abmeldung-ausland/index?x=4668163" },
  { ags: "09479166", office: "Stadt Bad Weißenstadt", query: "plz=95163&behoerde=83775558478&gemeinde=133634581692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791660" },
  { ags: "09479169", office: "Stadt Wunsiedel", query: "plz=95632&behoerde=01219997480&gemeinde=442301187693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4791690", leaveOnline: "https://www.buergerservice-portal.de/bayern/wunsiedel/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisWunsiedelRecords(): HousingRecord[] {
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
