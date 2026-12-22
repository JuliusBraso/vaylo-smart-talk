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
  { ags: "09472111", office: "Gemeinde Ahorntal", query: "plz=95491&behoerde=91108840489&gemeinde=073190093693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721110", leaveOnline: "https://www.buergerservice-portal.de/bayern/ahorntal/bsp_abmeldung_ausland/" },
  { ags: "09472115", office: "Verwaltungsgemeinschaft Hollfeld", query: "plz=91347&behoerde=82331007501&gemeinde=442746095683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721549" },
  { ags: "09472116", office: "Stadt Bad Berneck i.Fichtelgebirge - Einwohnermelde-/Passamt/Gewerbeamt", query: "plz=95460&behoerde=27553496444&gemeinde=855078992692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721160", leaveOnline: "https://www.buergerservice-portal.de/bayern/badberneck/bsp_abmeldung_ausland/" },
  { ags: "09472118", office: "Verwaltungsgemeinschaft Betzenstein", query: "plz=91282&behoerde=45664597446&gemeinde=123968332683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721189", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbetzenstein/bsp_abmeldung_ausland/" },
  { ags: "09472119", office: "Gemeinde Bindlach", query: "plz=95463&behoerde=90997613514&gemeinde=871856769692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721190", leaveOnline: "https://serviceportal.komuna.net/bindlach/rsp/abmeldunginsausland/start" },
  { ags: "09472121", office: "Gemeinde Bischofsgrün", query: "plz=95493&behoerde=91664275515&gemeinde=089967870693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721210" },
  { ags: "09472127", office: "Verwaltungsgemeinschaft Creußen", query: "plz=95473&behoerde=99997900452&gemeinde=938967877692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgcreussen/bsp_abmeldung_ausland/" },
  { ags: "09472131", office: "Gemeinde Eckersdorf", query: "plz=95488&behoerde=23108616538&gemeinde=039634539693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721310" },
  { ags: "09472133", office: "Verwaltungsgemeinschaft Weidenberg", query: "plz=95517&behoerde=44553027545&gemeinde=358412302693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721999" },
  { ags: "09472138", office: "Gemeinde Fichtelberg", query: "plz=95686&behoerde=50552985554&gemeinde=660412288693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721380", leaveOnline: "https://www.buergerservice-portal.de/bayern/fichtelberg/bsp_abmeldung_ausland/" },
  { ags: "09472139", office: "Stadt Gefrees", query: "plz=95482&behoerde=38220088460&gemeinde=006078985693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721390", leaveOnline: "https://www.buergerservice-portal.de/bayern/gefrees/bsp_abmeldung_ausland/" },
  { ags: "09472140", office: "Verwaltungsgemeinschaft Mistelbach", query: "plz=95494&behoerde=92108483566&gemeinde=106745647693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721669" },
  { ags: "09472141", office: "Verwaltungsgemeinschaft Mistelgau", query: "plz=95496&behoerde=92775145567&gemeinde=123523424693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721679" },
  { ags: "09472143", office: "Stadt Goldkronach - Bürgerbüro", query: "plz=95497&behoerde=40220074463&gemeinde=140301201693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721430" },
  { ags: "09472146", office: "Verwaltungsgemeinschaft Creußen", query: "plz=95473&behoerde=16219542578&gemeinde=955745654692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgcreussen/bsp_abmeldung_ausland/" },
  { ags: "09472150", office: "Gemeinde Heinersreuth", query: "plz=95500&behoerde=87997284585&gemeinde=173856755693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721500", leaveOnline: "https://serviceportal.komuna.net/heinersreuth/rsp/abmeldunginsausland/start" },
  { ags: "09472154", office: "Verwaltungsgemeinschaft Hollfeld", query: "plz=96142&behoerde=79775586472&gemeinde=146967821694", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721549" },
  { ags: "09472155", office: "Verwaltungsgemeinschaft Mistelbach", query: "plz=95503&behoerde=79219451597&gemeinde=207412309693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721669" },
  { ags: "09472156", office: "Verwaltungsgemeinschaft Weidenberg", query: "plz=95466&behoerde=04663834611&gemeinde=888634546692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721999" },
  { ags: "09472164", office: "Gemeinde Mehlmeisel", query: "plz=95694&behoerde=23997032640&gemeinde=744301173693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721640", leaveOnline: "https://serviceportal.komuna.net/mehlmeisel/rsp/abmeldunginsausland/start" },
  { ags: "09472166", office: "Verwaltungsgemeinschaft Mistelbach", query: "plz=95511&behoerde=76330349643&gemeinde=291301194693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721669" },
  { ags: "09472167", office: "Verwaltungsgemeinschaft Mistelgau", query: "plz=95490&behoerde=93108126643&gemeinde=056412316693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721679" },
  { ags: "09472175", office: "Stadt Pegnitz", query: "plz=91257&behoerde=85775544481&gemeinde=056857224683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721750" },
  { ags: "09472176", office: "Verwaltungsgemeinschaft Hollfeld", query: "plz=95515&behoerde=00330181680&gemeinde=341634525693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721549" },
  { ags: "09472177", office: "Verwaltungsgemeinschaft Betzenstein", query: "plz=91287&behoerde=17107958680&gemeinde=174301663683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721189", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgbetzenstein/bsp_abmeldung_ausland/" },
  { ags: "09472179", office: "Stadt Pottenstein - Einwohnermeldeamt", query: "plz=91278&behoerde=86442206482&gemeinde=090412778683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721790" },
  { ags: "09472180", office: "Verwaltungsgemeinschaft Creußen", query: "plz=95473&behoerde=19774606684&gemeinde=972523431692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgcreussen/bsp_abmeldung_ausland/" },
  { ags: "09472184", office: "Verwaltungsgemeinschaft Creußen", query: "plz=91289&behoerde=54552257711&gemeinde=191079440683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721279", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgcreussen/bsp_abmeldung_ausland/" },
  { ags: "09472188", office: "Verwaltungsgemeinschaft Weidenberg", query: "plz=95517&behoerde=94107769720&gemeinde=375190079693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721999" },
  { ags: "09472190", office: "Gemeinde Speichersdorf", query: "plz=95469&behoerde=96774417724&gemeinde=922190100692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721900", leaveOnline: "https://serviceportal.komuna.net/speichersdorf/rsp/abmeldunginsausland/start" },
  { ags: "09472197", office: "Stadt Waischenfeld", query: "plz=91344&behoerde=38108861485&gemeinde=0760772496251", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721970" },
  { ags: "09472198", office: "Gemeinde Warmensteinach", query: "plz=95485&behoerde=85218709757&gemeinde=022856762693", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721980", leaveOnline: "https://serviceportal.komuna.net/warmensteinach/rsp/abmeldunginsausland/start" },
  { ags: "09472199", office: "Verwaltungsgemeinschaft Weidenberg", query: "plz=95466&behoerde=20107587760&gemeinde=905412323692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4721999" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisBayreuthRecords(): HousingRecord[] {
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
