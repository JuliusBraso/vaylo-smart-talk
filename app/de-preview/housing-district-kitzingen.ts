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
  { ags: "09675111", office: "Verwaltungsgemeinschaft Wiesentheid - Bürgerbüro", query: "plz=97355&behoerde=56219962487&gemeinde=999189911696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751789", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwiesentheid/bsp_abmeldung_ausland/" },
  { ags: "09675112", office: "Verwaltungsgemeinschaft Kitzingen", query: "plz=97320&behoerde=92442164491&gemeinde=646856594696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkitzingen/bsp_abmeldung_ausland/" },
  { ags: "09675113", office: "Verwaltungsgemeinschaft Kitzingen", query: "plz=97318&behoerde=40664282514&gemeinde=613301040696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkitzingen/bsp_abmeldung_ausland/" },
  { ags: "09675114", office: "Verwaltungsgemeinschaft Kitzingen", query: "plz=97320&behoerde=46664240523&gemeinde=663634371696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkitzingen/bsp_abmeldung_ausland/" },
  { ags: "09675116", office: "Verwaltungsgemeinschaft Wiesentheid - Bürgerbüro", query: "plz=97355&behoerde=66775327528&gemeinde=015967688697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751789", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwiesentheid/bsp_abmeldung_ausland/" },
  { ags: "09675117", office: "Stadt Dettelbach - Einwohnermeldeamt/Öffentliche Sicherheit und Ordnung", query: "plz=97337&behoerde=61775712445&gemeinde=781078810696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751170", leaveOnline: "https://serviceportal.komuna.net/dettelbach/rsp/abmeldunginsausland/start" },
  { ags: "09675127", office: "Markt Geiselwind - Ordnungsamt, Straßenverkehrsamt, Pass- und Meldeamt, Gewerbeamt, Friedhofsverwaltung", query: "plz=96160&behoerde=73330720563&gemeinde=331523368694", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751270", leaveOnline: "https://serviceportal.komuna.net/geiselwind/rsp/abmeldunginsausland/start" },
  { ags: "09675131", office: "Verwaltungsgemeinschaft Großlangheim - Einwohnermeldeamt", query: "plz=97320&behoerde=47775110575&gemeinde=680412148696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrosslangheim/bsp_abmeldung_ausland/" },
  { ags: "09675139", office: "Verwaltungsgemeinschaft Iphofen - Einwohnermeldeamt", query: "plz=97346&behoerde=71775642460&gemeinde=898523249696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgiphofen/bsp_abmeldung_ausland/" },
  { ags: "09675141", office: "Große Kreisstadt Kitzingen - SG 33 - Einwohnermeldeamt", query: "plz=97318&behoerde=73108966462&gemeinde=630078817696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751412" },
  { ags: "09675142", office: "Verwaltungsgemeinschaft Großlangheim - Einwohnermeldeamt", query: "plz=97355&behoerde=06663820614&gemeinde=032745465697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrosslangheim/bsp_abmeldung_ausland/" },
  { ags: "09675144", office: "Stadt Mainbernheim - Pass- und Meldeamt - Gewerbeamt - Kulturwesen", query: "plz=97350&behoerde=24108959464&gemeinde=965634357696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751440", leaveOnline: "https://www.buergerservice-portal.de/bayern/mainbernheim/bsp_abmeldung_ausland/" },
  { ags: "09675146", office: "Verwaltungsgemeinschaft Kitzingen", query: "plz=97320&behoerde=52219290632&gemeinde=697189925696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkitzingen/bsp_abmeldung_ausland/" },
  { ags: "09675147", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97340&behoerde=75775614466&gemeinde=797856587696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675148", office: "Verwaltungsgemeinschaft Iphofen - Einwohnermeldeamt", query: "plz=97348&behoerde=03885945635&gemeinde=932078803696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgiphofen/bsp_abmeldung_ausland/" },
  { ags: "09675149", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97342&behoerde=60331161468&gemeinde=864967695696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675150", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97340&behoerde=39441485638&gemeinde=814634364696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675155", office: "Verwaltungsgemeinschaft Volkach - Einwohnermeldeamt, Passwesen, Gewerbewesen", query: "plz=97334&behoerde=19885833659&gemeinde=747523256696", leaveOnline: "https://serviceportal.komuna.net/volkach/rsp/abmeldunginsausland/start" },
  { ags: "09675156", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97342&behoerde=56108035663&gemeinde=848189918696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675158", office: "Stadt Prichsenstadt - Einwohnermelde-und Passamt", query: "plz=97357&behoerde=81775572475&gemeinde=083078796697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751580", leaveOnline: "https://www.buergerservice-portal.de/bayern/prichsenstadt/bsp_abmeldung_ausland/" },
  { ags: "09675161", office: "Verwaltungsgemeinschaft Iphofen - Einwohnermeldeamt", query: "plz=97348&behoerde=95552320697&gemeinde=915301026696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgiphofen/bsp_abmeldung_ausland/" },
  { ags: "09675162", office: "Verwaltungsgemeinschaft Wiesentheid - Bürgerbüro", query: "plz=97355&behoerde=49218961703&gemeinde=049523242697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751789", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwiesentheid/bsp_abmeldung_ausland/" },
  { ags: "09675165", office: "Markt Schwarzach a.Main - Einwohnermeldeamt/Passamt", query: "plz=97359&behoerde=24996675717&gemeinde=099856573697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751650", leaveOnline: "https://serviceportal.komuna.net/schwarzachmain/rsp/abmeldunginsausland/start" },
  { ags: "09675166", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97340&behoerde=93441107719&gemeinde=831412141696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675167", office: "Verwaltungsgemeinschaft Marktbreit - Einwohnermeldewesen", query: "plz=97342&behoerde=10218884720&gemeinde=881745472696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751479" },
  { ags: "09675169", office: "Verwaltungsgemeinschaft Volkach - Einwohnermeldeamt, Passwesen, Gewerbewesen", query: "plz=97334&behoerde=95441093722&gemeinde=764301033696", leaveOnline: "https://serviceportal.komuna.net/volkach/rsp/abmeldunginsausland/start" },
  { ags: "09675170", office: "Verwaltungsgemeinschaft Kitzingen", query: "plz=97320&behoerde=85329936732&gemeinde=713967702696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751419", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkitzingen/bsp_abmeldung_ausland/" },
  { ags: "09675174", office: "Verwaltungsgemeinschaft Volkach - Einwohnermeldeamt, Passwesen, Gewerbewesen", query: "plz=97332&behoerde=68997767481&gemeinde=730745479696", leaveOnline: "https://serviceportal.komuna.net/volkach/rsp/abmeldunginsausland/start" },
  { ags: "09675177", office: "Verwaltungsgemeinschaft Großlangheim - Einwohnermeldeamt", query: "plz=97355&behoerde=58329775767&gemeinde=066301019697", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751319", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggrosslangheim/bsp_abmeldung_ausland/" },
  { ags: "09675178", office: "Verwaltungsgemeinschaft Wiesentheid - Bürgerbüro", query: "plz=97353&behoerde=25440883768&gemeinde=982412134696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751789", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwiesentheid/bsp_abmeldung_ausland/" },
  { ags: "09675179", office: "Verwaltungsgemeinschaft Iphofen - Einwohnermeldeamt", query: "plz=97348&behoerde=43551984770&gemeinde=948856580696", ewa: "https://wohnsitzanmeldung.gov.de/?b=6751399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgiphofen/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisKitzingenRecords(): HousingRecord[] {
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
