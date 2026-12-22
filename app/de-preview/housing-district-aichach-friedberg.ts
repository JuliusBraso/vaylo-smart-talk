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
  { ags: "09771111", office: "Verwaltungsgemeinschaft Dasing", query: "plz=86559&behoerde=73664401488&gemeinde=077301992676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdasing/bsp_abmeldung_ausland/" },
  { ags: "09771112", office: "Gemeinde Affing", query: "plz=86444&behoerde=07219955489&gemeinde=288746473675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711120", leaveOnline: "https://serviceportal.komuna.net/affing/rsp/abmeldunginsausland/start" },
  { ags: "09771113", office: "Stadt Aichach", query: "plz=86551&behoerde=59109064441&gemeinde=010190884676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711130", leaveOnline: "https://formular.komuna.net/intelliform/forms/aichach/verwaltung/pool/abmeldung-ausland/index?x=7587674" },
  { ags: "09771114", office: "Verwaltungsgemeinschaft Aindling", query: "plz=86447&behoerde=91775502490&gemeinde=322302027675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaindling/bsp_abmeldung_ausland/" },
  { ags: "09771122", office: "Verwaltungsgemeinschaft Dasing", query: "plz=86453&behoerde=17775320530&gemeinde=355857581675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdasing/bsp_abmeldung_ausland/" },
  { ags: "09771129", office: "Verwaltungsgemeinschaft Dasing", query: "plz=86495&behoerde=31775222551&gemeinde=724968675675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdasing/bsp_abmeldung_ausland/" },
  { ags: "09771130", office: "Stadt Friedberg - 14.1 Servicestellen", query: "plz=86316&behoerde=51664555455&gemeinde=070635372675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711300", leaveOnline: "https://serviceportal.komuna.net/friedberg/rsp/abmeldunginsausland/start" },
  { ags: "09771140", office: "Gemeinde Hollenbach", query: "plz=86568&behoerde=93997242594&gemeinde=177968654676", leaveOnline: "https://serviceportal.komuna.net/hollenbach/rsp/abmeldunginsausland/start" },
  { ags: "09771141", office: "Markt Inchenhofen", query: "plz=86570&behoerde=30886106600&gemeinde=194746431676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711410", leaveOnline: "https://serviceportal.komuna.net/inchenhofen/rsp/abmeldunginsausland/start" },
  { ags: "09771142", office: "Gemeinde Kissing - Einwohnermeldeamt", query: "plz=86438&behoerde=22774935613&gemeinde=255190919675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711420", leaveOnline: "https://serviceportal.komuna.net/kissing/rsp/abmeldunginsausland/start" },
  { ags: "09771144", office: "Verwaltungsgemeinschaft Kühbach", query: "plz=86556&behoerde=10663792620&gemeinde=043746438676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711449", leaveOnline: "https://serviceportal.komuna.net/kuehbach/rsp/abmeldunginsausland/start" },
  { ags: "09771145", office: "Gemeinde Merching", query: "plz=86504&behoerde=41441471641&gemeinde=808857560675", leaveOnline: "https://www.buergerservice-portal.de/bayern/merching/bsp_abmeldung_ausland/" },
  { ags: "09771146", office: "Verwaltungsgemeinschaft Mering - Einwohnermeldeamt", query: "plz=86415&behoerde=58219248641&gemeinde=204857588675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711469", leaveOnline: "https://serviceportal.komuna.net/mering/rsp/abmeldunginsausland/start" },
  { ags: "09771149", office: "Verwaltungsgemeinschaft Dasing", query: "plz=86573&behoerde=54774711661&gemeinde=228301985676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdasing/bsp_abmeldung_ausland/" },
  { ags: "09771155", office: "Verwaltungsgemeinschaft Aindling", query: "plz=86574&behoerde=64107979675&gemeinde=245079762676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaindling/bsp_abmeldung_ausland/" },
  { ags: "09771156", office: "Verwaltungsgemeinschaft Pöttmes", query: "plz=86554&behoerde=69441275683&gemeinde=026968661676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711569" },
  { ags: "09771158", office: "Gemeinde Rehling - Einwohnermeldeamt", query: "plz=86508&behoerde=90885686690&gemeinde=875968668675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711580", leaveOnline: "https://www.buergerservice-portal.de/bayern/rehling/bsp_abmeldung_ausland/" },
  { ags: "09771160", office: "Gemeinde Ried", query: "plz=86510&behoerde=93552334694&gemeinde=892746445675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711600", leaveOnline: "https://www.buergerservice-portal.de/bayern/ried/bsp_abmeldung_ausland/" },
  { ags: "09771162", office: "Verwaltungsgemeinschaft Kühbach", query: "plz=86576&behoerde=86774487709&gemeinde=261857539676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711449", leaveOnline: "https://serviceportal.komuna.net/kuehbach/rsp/abmeldunginsausland/start" },
  { ags: "09771163", office: "Verwaltungsgemeinschaft Mering - Einwohnermeldeamt", query: "plz=86511&behoerde=37774480711&gemeinde=909524222675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711469", leaveOnline: "https://serviceportal.komuna.net/mering/rsp/abmeldunginsausland/start" },
  { ags: "09771165", office: "Verwaltungsgemeinschaft Dasing", query: "plz=86577&behoerde=44441100721&gemeinde=278635316676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgdasing/bsp_abmeldung_ausland/" },
  { ags: "09771168", office: "Verwaltungsgemeinschaft Mering - Einwohnermeldeamt", query: "plz=82297&behoerde=81996626727&gemeinde=268969067667", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711469", leaveOnline: "https://serviceportal.komuna.net/mering/rsp/abmeldunginsausland/start" },
  { ags: "09771169", office: "Verwaltungsgemeinschaft Aindling", query: "plz=86447&behoerde=57107678740&gemeinde=305524250675", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711149", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgaindling/bsp_abmeldung_ausland/" },
  { ags: "09771176", office: "Verwaltungsgemeinschaft Pöttmes", query: "plz=86674&behoerde=33331000503&gemeinde=614190856676", ewa: "https://wohnsitzanmeldung.gov.de/?b=7711569" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisAichachFriedbergRecords(): HousingRecord[] {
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
