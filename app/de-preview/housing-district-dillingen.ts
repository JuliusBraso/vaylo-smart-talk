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
  { ags: "09773111", office: "Verwaltungsgemeinschaft Holzheim - Einwohnermeldeamt / Standesamt", query: "plz=89344&behoerde=25331056491&gemeinde=060301761681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731409", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgholzheim/bsp_abmeldung_ausland/" },
  { ags: "09773112", office: "Verwaltungsgemeinschaft Syrgenstein - Einwohnermeldeamt", query: "plz=89429&behoerde=17219885504&gemeinde=479746186681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731709", leaveOnline: "https://serviceportal.komuna.net/syrgenstein/rsp/abmeldunginsausland/start" },
  { ags: "09773113", office: "Verwaltungsgemeinschaft Gundelfingen a.d.Donau - Einwohnermeldeamt", query: "plz=89431&behoerde=33997662504&gemeinde=496523963681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731369", leaveOnline: "https://serviceportal.komuna.net/gundelfingen/rsp/abmeldunginsausland/start" },
  { ags: "09773116", office: "Verwaltungsgemeinschaft Wertingen", query: "plz=86637&behoerde=07775390515&gemeinde=767523116699", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwertingen/bsp_abmeldung_ausland/" },
  { ags: "09773117", office: "Markt Bissingen", query: "plz=86657&behoerde=41997606516&gemeinde=479968640676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731170" },
  { ags: "09773119", office: "Verwaltungsgemeinschaft Höchstädt a.d.Donau - Einwohnermelde-/Passamt", query: "plz=89434&behoerde=09108714517&gemeinde=513301740681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstaedt/bsp_abmeldung_ausland/" },
  { ags: "09773122", office: "Gemeinde Buttenwiesen - Bürgerbüro", query: "plz=86647&behoerde=82886442527&gemeinde=396079755676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731220", leaveOnline: "https://serviceportal.komuna.net/buttenwiesen/rsp/abmeldunginsausland/start" },
  { ags: "09773125", office: "Große Kreisstadt Dillingen a.d.Donau - Bürgerbüro", query: "plz=89407&behoerde=65775684451&gemeinde=345523970681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731250", leaveOnline: "https://serviceportal.komuna.net/dillingen/rsp/abmeldunginsausland/start" },
  { ags: "09773133", office: "Verwaltungsgemeinschaft Holzheim - Einwohnermeldeamt / Standesamt", query: "plz=89353&behoerde=76664030568&gemeinde=160968423681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731409", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgholzheim/bsp_abmeldung_ausland/" },
  { ags: "09773136", office: "Verwaltungsgemeinschaft Gundelfingen a.d.Donau - Einwohnermeldeamt", query: "plz=89423&behoerde=03997872459&gemeinde=395857301681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731369", leaveOnline: "https://serviceportal.komuna.net/gundelfingen/rsp/abmeldunginsausland/start" },
  { ags: "09773137", office: "Verwaltungsgemeinschaft Gundelfingen a.d.Donau - Einwohnermeldeamt", query: "plz=89437&behoerde=19552852583&gemeinde=530079517681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731369", leaveOnline: "https://serviceportal.komuna.net/gundelfingen/rsp/abmeldunginsausland/start" },
  { ags: "09773139", office: "Verwaltungsgemeinschaft Höchstädt a.d.Donau - Einwohnermelde-/Passamt", query: "plz=89420&behoerde=05331196461&gemeinde=379079524681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstaedt/bsp_abmeldung_ausland/" },
  { ags: "09773140", office: "Verwaltungsgemeinschaft Holzheim - Einwohnermeldeamt / Standesamt", query: "plz=89438&behoerde=44330573595&gemeinde=546857294681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731409", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgholzheim/bsp_abmeldung_ausland/" },
  { ags: "09773143", office: "Verwaltungsgemeinschaft Wertingen", query: "plz=86502&behoerde=97885987625&gemeinde=792079783675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwertingen/bsp_abmeldung_ausland/" },
  { ags: "09773144", office: "Stadt Lauingen (Donau) - Bürgerbüro", query: "plz=89415&behoerde=40886736464&gemeinde=362301747681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731440", leaveOnline: "https://formular.komuna.net/intelliform/forms/lauingen/verwaltung/pool/abmeldung-ausland/index?x=7607984" },
  { ags: "09773146", office: "Verwaltungsgemeinschaft Höchstädt a.d.Donau - Einwohnermelde-/Passamt", query: "plz=89440&behoerde=51552628631&gemeinde=563635071681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstaedt/bsp_abmeldung_ausland/" },
  { ags: "09773147", office: "Verwaltungsgemeinschaft Wittislingen", query: "plz=89426&behoerde=44108119645&gemeinde=412635078681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731839", leaveOnline: "https://serviceportal.komuna.net/wittislingen/rsp/abmeldunginsausland/start" },
  { ags: "09773150", office: "Verwaltungsgemeinschaft Höchstädt a.d.Donau - Einwohnermelde-/Passamt", query: "plz=89435&behoerde=84108539554&gemeinde=429412855681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstaedt/bsp_abmeldung_ausland/" },
  { ags: "09773153", office: "Verwaltungsgemeinschaft Gundelfingen a.d.Donau - Einwohnermeldeamt", query: "plz=89441&behoerde=73663701639&gemeinde=580412848681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731369", leaveOnline: "https://serviceportal.komuna.net/gundelfingen/rsp/abmeldunginsausland/start" },
  { ags: "09773164", office: "Verwaltungsgemeinschaft Höchstädt a.d.Donau - Einwohnermelde-/Passamt", query: "plz=89443&behoerde=59218891718&gemeinde=597190625681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731399", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghoechstaedt/bsp_abmeldung_ausland/" },
  { ags: "09773170", office: "Verwaltungsgemeinschaft Syrgenstein - Einwohnermeldeamt", query: "plz=89428&behoerde=69218821733&gemeinde=462968409681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731709", leaveOnline: "https://serviceportal.komuna.net/syrgenstein/rsp/abmeldunginsausland/start" },
  { ags: "09773179", office: "Verwaltungsgemeinschaft Wertingen", query: "plz=86637&behoerde=97996514751&gemeinde=616523123699", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwertingen/bsp_abmeldung_ausland/" },
  { ags: "09773182", office: "Verwaltungsgemeinschaft Wertingen", query: "plz=86637&behoerde=70331091483&gemeinde=345746424676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwertingen/bsp_abmeldung_ausland/" },
  { ags: "09773183", office: "Verwaltungsgemeinschaft Wittislingen", query: "plz=89426&behoerde=45551970773&gemeinde=446190632681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731839", leaveOnline: "https://serviceportal.komuna.net/wittislingen/rsp/abmeldunginsausland/start" },
  { ags: "09773186", office: "Verwaltungsgemeinschaft Wittislingen", query: "plz=89446&behoerde=82440834778&gemeinde=613968402681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731839", leaveOnline: "https://serviceportal.komuna.net/wittislingen/rsp/abmeldunginsausland/start" },
  { ags: "09773187", office: "Verwaltungsgemeinschaft Syrgenstein - Einwohnermeldeamt", query: "plz=89447&behoerde=32774165779&gemeinde=630746179681", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731709", leaveOnline: "https://serviceportal.komuna.net/syrgenstein/rsp/abmeldunginsausland/start" },
  { ags: "09773188", office: "Verwaltungsgemeinschaft Wertingen", query: "plz=86637&behoerde=49551942779&gemeinde=633300900699", ewa: "https://wohnsitzanmeldung.gov.de/?b=7731829", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgwertingen/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisDillingenRecords(): HousingRecord[] {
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
