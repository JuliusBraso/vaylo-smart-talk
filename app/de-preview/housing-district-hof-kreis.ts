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
  { ags: "09475112", office: "Markt Bad Steben - Fundamt", query: "plz=95138&behoerde=35330986506&gemeinde=066523473692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751120", leaveOnline: "https://www.buergerservice-portal.de/bayern/badsteben/bsp_abmeldung_ausland/" },
  { ags: "09475113", office: "Gemeinde Berg - Hauptverwaltung", query: "plz=95180&behoerde=37997634510&gemeinde=217523466692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751130" },
  { ags: "09475120", office: "Gemeinde Döhlau - Einwohneramt", query: "plz=95182&behoerde=03664191534&gemeinde=234301243692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751200", leaveOnline: "https://www.buergerservice-portal.de/bayern/doehlau/bsp_abmeldung_ausland/" },
  { ags: "09475123", office: "Verwaltungsgemeinschaft Feilitzsch - Ausweis-, Paß- und Meldewesen, Wahlen, Schwerbeschädigtenfürsorge, Jagd- und Fischerei", query: "plz=95183&behoerde=99552992552&gemeinde=251079020692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751239" },
  { ags: "09475127", office: "Verwaltungsgemeinschaft Feilitzsch - Ausweis-, Paß- und Meldewesen, Wahlen, Schwerbeschädigtenfürsorge, Jagd- und Fischerei", query: "plz=95185&behoerde=55886281562&gemeinde=301412351692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751239" },
  { ags: "09475128", office: "Gemeinde Geroldsgrün - Bürgeramt", query: "plz=95179&behoerde=08219598566&gemeinde=200745689692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751280", leaveOnline: "https://www.buergerservice-portal.de/bayern/geroldsgruen/bsp_abmeldung_ausland/" },
  { ags: "09475136", office: "Stadt Helmbrechts", query: "plz=95233&behoerde=36886764458&gemeinde=485967898692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751360", leaveOnline: "https://www.buergerservice-portal.de/bayern/helmbrechts/bsp_abmeldung_ausland/" },
  { ags: "09475137", office: "Verwaltungsgemeinschaft Lichtenberg - Einwohnermeldeamt", query: "plz=95188&behoerde=82552761602&gemeinde=334967905692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751469", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglichtenberg/bsp_abmeldung_ausland/" },
  { ags: "09475141", office: "Gemeinde Köditz", query: "plz=95189&behoerde=40886036615&gemeinde=351745682692" },
  { ags: "09475142", office: "Gemeinde Konradsreuth - Bürgeramt", query: "plz=95176&behoerde=25441583617&gemeinde=183967912692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751420" },
  { ags: "09475145", office: "Verwaltungsgemeinschaft Schauenstein - Meldebehörde, Bürgeramt, Soziale Angelegenheiten - SG 11", query: "plz=95191&behoerde=99885973628&gemeinde=368523459692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751659" },
  { ags: "09475146", office: "Verwaltungsgemeinschaft Lichtenberg - Einwohnermeldeamt", query: "plz=95192&behoerde=41553398465&gemeinde=385301236692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751469", leaveOnline: "https://www.buergerservice-portal.de/bayern/vglichtenberg/bsp_abmeldung_ausland/" },
  { ags: "09475154", office: "Stadt Münchberg - Einwohnermeldeamt, Gewerbeamt, Feuerwehrwesen, Wiesenfest", query: "plz=95213&behoerde=96553363472&gemeinde=469190121692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751540", leaveOnline: "https://www.buergerservice-portal.de/bayern/muenchberg/bsp_abmeldung_ausland/" },
  { ags: "09475156", office: "Stadt Naila - Einwohnermelde-, Passamt, Führerschein, Führungszeugnis, Fundamt", query: "plz=95119&behoerde=97220025473&gemeinde=016190142692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751560", leaveOnline: "https://serviceportal.komuna.net/naila/rsp/abmeldunginsausland/start" },
  { ags: "09475158", office: "Markt Oberkotzau - Einwohner- und Ordnungsamt", query: "plz=95145&behoerde=72219150662&gemeinde=083301250692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751580" },
  { ags: "09475161", office: "Gemeinde Regnitzlosau - Meldewesen/Sicherheit und Ordnung", query: "plz=95194&behoerde=74107909690&gemeinde=402079013692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751610", leaveOnline: "https://www.buergerservice-portal.de/bayern/regnitzlosau/bsp_abmeldung_ausland/" },
  { ags: "09475162", office: "Stadt Rehau - Einwohnermelde-, Gewerbe- und Marktwesen", query: "plz=95111&behoerde=15997788477&gemeinde=999412365691", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751620", leaveOnline: "https://formular.komuna.net/intelliform/forms/rehau/verwaltung/pool/abmeldung-ausland/index?x=4628164" },
  { ags: "09475165", office: "Verwaltungsgemeinschaft Schauenstein - Meldebehörde, Bürgeramt, Soziale Angelegenheiten - SG 11", query: "plz=95197&behoerde=33442227478&gemeinde=435634567692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751659" },
  { ags: "09475168", office: "Stadt Schwarzenbach a.d.Saale - Bürgerbüro: Melde- und Passwesen, Soziale Angelegenheiten, Fundbüro", query: "plz=95126&behoerde=50886666479&gemeinde=8643856965-68", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751680", leaveOnline: "https://serviceportal.komuna.net/schwarzenbachsaale/rsp/abmeldunginsausland/start" },
  { ags: "09475169", office: "Stadt Schwarzenbach a.Wald - Einwohnermelde-, Pass-, Wahl-, Fundamt", query: "plz=95131&behoerde=84442220479&gemeinde=049745696692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751690" },
  { ags: "09475171", office: "Stadt Selbitz", query: "plz=95152&behoerde=85108882480&gemeinde=100079027692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751710" },
  { ags: "09475174", office: "Verwaltungsgemeinschaft Sparneck - Einwohnermeldeamt", query: "plz=95234&behoerde=63218863724&gemeinde=502745675692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751749", leaveOnline: "https://serviceportal.komuna.net/sparneck/rsp/abmeldunginsausland/start" },
  { ags: "09475175", office: "Markt Stammbach - Einwohnerwesen", query: "plz=95236&behoerde=30996633726&gemeinde=519523452692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751750", leaveOnline: "https://www.buergerservice-portal.de/bayern/stammbach/bsp_abmeldung_ausland/" },
  { ags: "09475181", office: "Verwaltungsgemeinschaft Feilitzsch - Ausweis-, Paß- und Meldewesen, Wahlen, Schwerbeschädigtenfürsorge, Jagd- und Fischerei", query: "plz=95183&behoerde=73885455740&gemeinde=267856797692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751239" },
  { ags: "09475182", office: "Verwaltungsgemeinschaft Feilitzsch - Ausweis-, Paß- und Meldewesen, Wahlen, Schwerbeschädigtenfürsorge, Jagd- und Fischerei", query: "plz=95183&behoerde=58441002742&gemeinde=284634574692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751239" },
  { ags: "09475184", office: "Verwaltungsgemeinschaft Sparneck - Einwohnermeldeamt", query: "plz=95237&behoerde=71774242762&gemeinde=536301229692", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751749", leaveOnline: "https://serviceportal.komuna.net/sparneck/rsp/abmeldunginsausland/start" },
  { ags: "09475189", office: "Markt Zell im Fichtelgebirge - Einwohnermeldeamt", query: "plz=95239&behoerde=98551949777&gemeinde=2942773322249", ewa: "https://wohnsitzanmeldung.gov.de/?b=4751890" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisHofRecords(): HousingRecord[] {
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
