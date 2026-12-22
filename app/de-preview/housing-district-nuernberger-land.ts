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
  { ags: "09574111", office: "Verwaltungsgemeinschaft Happurg", query: "plz=91236&behoerde=76331049492&gemeinde=889079454682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghappurg/bsp_abmeldung_ausland/" },
  { ags: "09574112", office: "Stadt Altdorf b.Nürnberg", query: "plz=90518&behoerde=75220179440&gemeinde=681079510681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741120", leaveOnline: "https://www.buergerservice-portal.de/bayern/altdorfbnuernberg/bsp_abmeldung_ausland/" },
  { ags: "09574117", office: "Gemeinde Burgthann - Einwohnermeldeamt", query: "plz=90559&behoerde=82219780526&gemeinde=815301726681", leaveOnline: "https://serviceportal.komuna.net/burgthann/rsp/abmeldunginsausland/start" },
  { ags: "09574120", office: "Verwaltungsgemeinschaft Henfenfeld", query: "plz=91238&behoerde=78108581545&gemeinde=905857231682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741319", leaveOnline: "https://serviceportal.komuna.net/henfenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09574123", office: "Markt Feucht - Wohnsitz; Anmeldung", query: "plz=90537&behoerde=33775208554&gemeinde=731412841681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741230", leaveOnline: "https://www.buergerservice-portal.de/bayern/feucht/bsp_abmeldung_ausland/" },
  { ags: "09574128", office: "Verwaltungsgemeinschaft Happurg", query: "plz=91230&behoerde=02108413582&gemeinde=821968346682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741289", leaveOnline: "https://www.buergerservice-portal.de/bayern/vghappurg/bsp_abmeldung_ausland/" },
  { ags: "09574129", office: "Verwaltungsgemeinschaft Velden", query: "plz=91235&behoerde=35663967582&gemeinde=855523900682", leaveOnline: "https://serviceportal.komuna.net/veldenvg/rsp/abmeldunginsausland/start" },
  { ags: "09574131", office: "Verwaltungsgemeinschaft Henfenfeld", query: "plz=91239&behoerde=05441723587&gemeinde=939412785682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741319", leaveOnline: "https://serviceportal.komuna.net/henfenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09574132", office: "Stadt Hersbruck", query: "plz=91217&behoerde=69108994456&gemeinde=754857238682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741320", leaveOnline: "https://serviceportal.komuna.net/hersbruck/rsp/abmeldunginsausland/start" },
  { ags: "09574135", office: "Gemeinde Kirchensittenbach", query: "plz=91241&behoerde=21441611611&gemeinde=956190562682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741350", leaveOnline: "https://www.buergerservice-portal.de/bayern/kirchensittenbach/bsp_abmeldung_ausland/" },
  { ags: "09574138", office: "Stadt Lauf a.d.Pegnitz", query: "plz=91207&behoerde=87886757459&gemeinde=738079461682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741380" },
  { ags: "09574139", office: "Gemeinde Leinburg", query: "plz=91227&behoerde=82441534627&gemeinde=805190569682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741390", leaveOnline: "https://serviceportal.komuna.net/leinburg/rsp/abmeldunginsausland/start" },
  { ags: "09574140", office: "Markt Neuhaus a.d.Pegnitz", query: "plz=91284&behoerde=32663638653&gemeinde=140746109683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741400", leaveOnline: "https://www.buergerservice-portal.de/bayern/neuhauspegnitz/bsp_abmeldung_ausland/" },
  { ags: "09574141", office: "Gemeinde Neunkirchen a.Sand", query: "plz=91233&behoerde=17219185655&gemeinde=838746123682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741410", leaveOnline: "https://serviceportal.komuna.net/neunkirchensand/rsp/abmeldunginsausland/start" },
  { ags: "09574145", office: "Verwaltungsgemeinschaft Henfenfeld", query: "plz=91238&behoerde=26552453669&gemeinde=922635008682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741319", leaveOnline: "https://serviceportal.komuna.net/henfenfeld/rsp/abmeldunginsausland/start" },
  { ags: "09574146", office: "Gemeinde Ottensoos - Einwohnermelde- und Passamt, Sozialamt, Gewerbeamt", query: "plz=91242&behoerde=11108000671&gemeinde=972968339682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741460", leaveOnline: "https://www.buergerservice-portal.de/bayern/ottensoos/bsp_abmeldung_ausland/" },
  { ags: "09574147", office: "Gemeinde Pommelsbrunn - Arbeitsbereich 21 - Bürgerservice", query: "plz=91224&behoerde=18441282682&gemeinde=788412792682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741470", leaveOnline: "https://www.buergerservice-portal.de/bayern/pommelsbrunn/bsp_abmeldung_ausland/" },
  { ags: "09574150", office: "Gemeinde Reichenschwand - Einwohnermeldeamt", query: "plz=91244&behoerde=57996794691&gemeinde=989746116682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741500" },
  { ags: "09574152", office: "Stadt Röthenbach a.d.Pegnitz", query: "plz=90552&behoerde=11997816471&gemeinde=764968395681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741520", leaveOnline: "https://www.buergerservice-portal.de/bayern/roethenbachpeg/bsp_abmeldung_ausland/" },
  { ags: "09574154", office: "Gemeinde Rückersdorf - Einwohnermeldeamt", query: "plz=90607&behoerde=82107853702&gemeinde=050190604682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741540", leaveOnline: "https://www.buergerservice-portal.de/bayern/rueckersdorf/bsp_abmeldung_ausland/" },
  { ags: "09574155", office: "Markt Schnaittach - Meldewesen", query: "plz=91220&behoerde=88107811711&gemeinde=771635015682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741550", leaveOnline: "https://serviceportal.komuna.net/schnaittach/rsp/abmeldunginsausland/start" },
  { ags: "09574156", office: "Gemeinde Schwaig b.Nürnberg - Ordnungs- und Einwohnermeldeamt", query: "plz=90571&behoerde=24330013716&gemeinde=865635057681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741560" },
  { ags: "09574157", office: "Gemeinde Schwarzenbruck - Einwohnermeldeamt", query: "plz=90592&behoerde=75330006717&gemeinde=983079496681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741570", leaveOnline: "https://www.buergerservice-portal.de/bayern/schwarzenbruck/bsp_abmeldung_ausland/" },
  { ags: "09574158", office: "Gemeinde Simmelsdorf - Einwohnermelde- und Passamt", query: "plz=91245&behoerde=94774431721&gemeinde=006523893683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741580", leaveOnline: "https://www.buergerservice-portal.de/bayern/simmelsdorf/bsp_abmeldung_ausland/" },
  { ags: "09574160", office: "Verwaltungsgemeinschaft Velden", query: "plz=91235&behoerde=48886680476&gemeinde=7103662018249", leaveOnline: "https://serviceportal.komuna.net/veldenvg/rsp/abmeldunginsausland/start" },
  { ags: "09574161", office: "Verwaltungsgemeinschaft Velden", query: "plz=91247&behoerde=81885399752&gemeinde=023301670683", leaveOnline: "https://serviceportal.komuna.net/veldenvg/rsp/abmeldunginsausland/start" },
  { ags: "09574164", office: "Gemeinde Winkelhaid", query: "plz=90610&behoerde=77774200771&gemeinde=066968381682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5741640", leaveOnline: "https://www.buergerservice-portal.de/bayern/winkelhaid/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNuernbergerLandRecords(): HousingRecord[] {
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
