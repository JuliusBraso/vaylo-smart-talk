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
  { ags: "09476145", office: "Stadt Kronach - Sachgebiet 310 - Gewerbe- und Einwohnermeldeamt", query: "plz=96317&behoerde=74442290464&gemeinde=136856664695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761450" },
  { ags: "09476146", office: "Markt Küps - Bürgerbüro", query: "plz=96328&behoerde=28108231621&gemeinde=153634441695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761460", leaveOnline: "https://serviceportal.komuna.net/kueps/rsp/abmeldunginsausland/start" },
  { ags: "09476152", office: "Stadt Ludwigsstadt - Bürgerbüro", query: "plz=96337&behoerde=78442262470&gemeinde=187189995695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761520", leaveOnline: "https://www.buergerservice-portal.de/bayern/ludwigsstadt/bsp_abmeldung_ausland/" },
  { ags: "09476154", office: "Verwaltungsgemeinschaft Mitwitz - Bürgeramt", query: "plz=96268&behoerde=27330342645&gemeinde=002634448695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761549" },
  { ags: "09476159", office: "Markt Nordhalben", query: "plz=96365&behoerde=03108056659&gemeinde=338189988695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761590" },
  { ags: "09476164", office: "Markt Pressig - Amt 1 - Hauptverwaltung", query: "plz=96332&behoerde=70107937684&gemeinde=170412218695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761640" },
  { ags: "09476166", office: "Verwaltungsgemeinschaft Teuschnitz - Bürgerbüro", query: "plz=96358&behoerde=24441240691&gemeinde=271078880695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761809", leaveOnline: "https://formular.komuna.net/intelliform/forms/teuschnitz/verwaltung/pool/abmeldung-ausland/index?x=4638353" },
  { ags: "09476171", office: "Verwaltungsgemeinschaft Mitwitz - Bürgeramt", query: "plz=96277&behoerde=04885588712&gemeinde=103301110695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761549" },
  { ags: "09476175", office: "Gemeinde Steinbach a.Wald - Einwohnermeldeamt", query: "plz=96361&behoerde=48441072727&gemeinde=304634434695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761750", leaveOnline: "https://www.buergerservice-portal.de/bayern/steinbachamwald/bsp_abmeldung_ausland/" },
  { ags: "09476177", office: "Markt Steinwiesen", query: "plz=96349&behoerde=82663288728&gemeinde=220745549695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761770", leaveOnline: "https://www.buergerservice-portal.de/bayern/steinwiesen/bsp_abmeldung_ausland/" },
  { ags: "09476178", office: "Gemeinde Stockheim - Bürgerbüro (Ordnungsamt)", query: "plz=96342&behoerde=83329950729&gemeinde=952078663699", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761780" },
  { ags: "09476179", office: "Markt Tettau - Allg. Verwaltung", query: "plz=96355&behoerde=20885476736&gemeinde=254301103695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761790", leaveOnline: "https://www.buergerservice-portal.de/bayern/tettau/bsp_abmeldung_ausland/" },
  { ags: "09476180", office: "Verwaltungsgemeinschaft Teuschnitz - Bürgerbüro", query: "plz=96358&behoerde=03219983483&gemeinde=287856657695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761809", leaveOnline: "https://formular.komuna.net/intelliform/forms/teuschnitz/verwaltung/pool/abmeldung-ausland/index?x=4638353" },
  { ags: "09476182", office: "Verwaltungsgemeinschaft Teuschnitz - Bürgerbüro", query: "plz=96367&behoerde=08774333743&gemeinde=354967765695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761809", leaveOnline: "https://formular.komuna.net/intelliform/forms/teuschnitz/verwaltung/pool/abmeldung-ausland/index?x=4638353" },
  { ags: "09476183", office: "Markt Marktrodach", query: "plz=96364&behoerde=21997046637&gemeinde=321412211695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761830" },
  { ags: "09476184", office: "Stadt Wallenfels - Einwohnermeldeamt", query: "plz=96346&behoerde=03886645484&gemeinde=203967772695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761840" },
  { ags: "09476185", office: "Gemeinde Weißenbrunn - Meldeamt, Passamt, Fundamt, Gewerbeamt", query: "plz=96369&behoerde=88552019762&gemeinde=371745542695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761850", leaveOnline: "https://www.buergerservice-portal.de/bayern/weissenbrunn/bsp_abmeldung_ausland/" },
  { ags: "09476189", office: "Gemeinde Wilhelmsthal", query: "plz=96352&behoerde=09996430770&gemeinde=237523326695", ewa: "https://wohnsitzanmeldung.gov.de/?b=4761890" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisKronachRecords(): HousingRecord[] {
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
