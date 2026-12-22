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
  { ags: "09474119", office: "Verwaltungsgemeinschaft Dormitz", query: "plz=91077&behoerde=21108630535&gemeinde=201190597682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741199", leaveOnline: "https://serviceportal.komuna.net/dormitz/rsp/abmeldunginsausland/start" },
  { ags: "09474121", office: "Verwaltungsgemeinschaft Ebermannstadt - Hauptverwaltung", query: "plz=91320&behoerde=79886813447&gemeinde=241412771683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741219" },
  { ags: "09474122", office: "Verwaltungsgemeinschaft Effeltrich", query: "plz=91090&behoerde=90219724538&gemeinde=385746144682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeffeltrich/bsp_abmeldung_ausland/" },
  { ags: "09474123", office: "Markt Eggolsheim", query: "plz=91330&behoerde=90886386539&gemeinde=308523879683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741230", leaveOnline: "https://serviceportal.komuna.net/eggolsheim/rsp/abmeldunginsausland/start" },
  { ags: "09474124", office: "Markt Egloffstein - Einwohneramt", query: "plz=91349&behoerde=91553048540&gemeinde=459523872683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741240", leaveOnline: "https://www.buergerservice-portal.de/bayern/egloffstein/bsp_abmeldung_ausland/" },
  { ags: "09474126", office: "Große Kreisstadt Forchheim - Sachgebiet Einwohnermeldeamt", query: "plz=91301&behoerde=49664569452&gemeinde=207857217683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741260" },
  { ags: "09474129", office: "Markt Gößweinstein", query: "plz=91327&behoerde=10886246570&gemeinde=8982773042249", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741290", leaveOnline: "https://www.buergerservice-portal.de/bayern/goessweinstein/bsp_abmeldung_ausland/" },
  { ags: "09474132", office: "Verwaltungsgemeinschaft Gräfenberg", query: "plz=91322&behoerde=35553440456&gemeinde=258190548683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggraefenberg/bsp_abmeldung_ausland/" },
  { ags: "09474133", office: "Gemeinde Hallerndorf - 1.2 Bürgerbüro", query: "plz=91352&behoerde=68552859581&gemeinde=493079426683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741330" },
  { ags: "09474134", office: "Gemeinde Hausen - Einwohnermeldeamt / Passamt", query: "plz=91353&behoerde=53108406583&gemeinde=509857203683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741340", leaveOnline: "https://serviceportal.komuna.net/hausen/rsp/abmeldunginsausland/start" },
  { ags: "09474135", office: "Gemeinde Heroldsbach", query: "plz=91336&behoerde=22886162588&gemeinde=358857210683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741350" },
  { ags: "09474137", office: "Verwaltungsgemeinschaft Dormitz", query: "plz=91077&behoerde=40330601589&gemeinde=217968374682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741199", leaveOnline: "https://serviceportal.komuna.net/dormitz/rsp/abmeldunginsausland/start" },
  { ags: "09474138", office: "Verwaltungsgemeinschaft Gräfenberg", query: "plz=91355&behoerde=07441709590&gemeinde=526634980683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggraefenberg/bsp_abmeldung_ausland/" },
  { ags: "09474140", office: "Markt Igensdorf - Bürgerbüro", query: "plz=91338&behoerde=96663890598&gemeinde=375634987683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741400", leaveOnline: "https://www.buergerservice-portal.de/bayern/igensdorf/bsp_abmeldung_ausland/" },
  { ags: "09474143", office: "Verwaltungsgemeinschaft Kirchehrenbach - Ordnungs- und Standesamt", query: "plz=91356&behoerde=71108280610&gemeinde=543412757683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741431", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkirchehrenbach/bsp_abmeldung_ausland/" },
  { ags: "09474144", office: "Verwaltungsgemeinschaft Dormitz", query: "plz=91077&behoerde=56997151614&gemeinde=234746151682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741199", leaveOnline: "https://serviceportal.komuna.net/dormitz/rsp/abmeldunginsausland/start" },
  { ags: "09474145", office: "Verwaltungsgemeinschaft Gosberg - Einwohnermeldeamt/Passamt", query: "plz=91358&behoerde=94552677620&gemeinde=560190534683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741589", leaveOnline: "https://formular.komuna.net/intelliform/forms/gosberg/verwaltung/pool/abmeldung-ausland/index?x=4618133" },
  { ags: "09474146", office: "Gemeinde Langensendelbach - Meldeamt/Passamt", query: "plz=91094&behoerde=30108217624&gemeinde=436079475682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741460", leaveOnline: "https://www.buergerservice-portal.de/bayern/langensendelbach/bsp_abmeldung_ausland/" },
  { ags: "09474147", office: "Verwaltungsgemeinschaft Kirchehrenbach - Ordnungs- und Standesamt", query: "plz=91359&behoerde=16663750629&gemeinde=576968311683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741431", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkirchehrenbach/bsp_abmeldung_ausland/" },
  { ags: "09474154", office: "Markt Neunkirchen a.Brand - Einwohnermeldeamt", query: "plz=91077&behoerde=00441408655&gemeinde=251523928682" },
  { ags: "09474156", office: "Gemeinde Obertrubach", query: "plz=91286&behoerde=42663568668&gemeinde=157523886683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741560", leaveOnline: "https://serviceportal.komuna.net/obertrubach/rsp/abmeldunginsausland/start" },
  { ags: "09474158", office: "Verwaltungsgemeinschaft Gosberg - Einwohnermeldeamt/Passamt", query: "plz=91361&behoerde=33219073679&gemeinde=593746088683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741589", leaveOnline: "https://formular.komuna.net/intelliform/forms/gosberg/verwaltung/pool/abmeldung-ausland/index?x=4618133" },
  { ags: "09474160", office: "Verwaltungsgemeinschaft Effeltrich", query: "plz=91099&behoerde=86219052683&gemeinde=486412806682", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741229", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgeffeltrich/bsp_abmeldung_ausland/" },
  { ags: "09474161", office: "Markt Pretzfeld - Einwohnermelde- und Passamt", query: "plz=91362&behoerde=86885714684&gemeinde=610523865683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741610", leaveOnline: "https://www.buergerservice-portal.de/bayern/pretzfeld/bsp_abmeldung_ausland/" },
  { ags: "09474168", office: "Verwaltungsgemeinschaft Ebermannstadt - Hauptverwaltung", query: "plz=91364&behoerde=94663204746&gemeinde=627301642683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741219" },
  { ags: "09474171", office: "Verwaltungsgemeinschaft Kirchehrenbach - Ordnungs- und Standesamt", query: "plz=91365&behoerde=04663134762&gemeinde=644079419683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741431", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkirchehrenbach/bsp_abmeldung_ausland/" },
  { ags: "09474173", office: "Verwaltungsgemeinschaft Gräfenberg", query: "plz=91367&behoerde=05329796763&gemeinde=660857196683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vggraefenberg/bsp_abmeldung_ausland/" },
  { ags: "09474175", office: "Verwaltungsgemeinschaft Gosberg - Einwohnermeldeamt/Passamt", query: "plz=91369&behoerde=08663106768&gemeinde=677634973683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741589", leaveOnline: "https://formular.komuna.net/intelliform/forms/gosberg/verwaltung/pool/abmeldung-ausland/index?x=4618133" },
  { ags: "09474176", office: "Markt Wiesenttal - Einwohnermeldeamt, Bürgerbüro, Passwesen, Gewerbe", query: "plz=91346&behoerde=42218660768&gemeinde=425968318683", ewa: "https://wohnsitzanmeldung.gov.de/?b=4741760" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisForchheimRecords(): HousingRecord[] {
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
