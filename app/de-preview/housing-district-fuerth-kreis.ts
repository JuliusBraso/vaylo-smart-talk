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
  { ags: "09573111", office: "Markt Ammerndorf - Einwohnermeldeamt", query: "plz=90614&behoerde=12553251497&gemeinde=100523935682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731110" },
  { ags: "09573114", office: "Markt Cadolzburg - Fachbereich lV - Bürgerservice", query: "plz=90556&behoerde=49997550528&gemeinde=781746172681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731140" },
  { ags: "09573115", office: "Gemeinde Großhabersdorf", query: "plz=90613&behoerde=80664002574&gemeinde=083746158682", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731150", leaveOnline: "https://www.buergerservice-portal.de/bayern/grosshabersdorf/bsp_abmeldung_ausland/" },
  { ags: "09573120", office: "Stadt Langenzenn", query: "plz=90579&behoerde=29553482447&gemeinde=899190611681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731200" },
  { ags: "09573122", office: "Stadt Oberasbach - Bürgerbüro", query: "plz=90522&behoerde=97331252448&gemeinde=697857287681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731220", leaveOnline: "https://www.buergerservice-portal.de/bayern/oberasbach/bsp_abmeldung_ausland/" },
  { ags: "09573123", office: "Verwaltungsgemeinschaft Obermichelbach-Tuchenbach - Bürgerbüro, Einwohnermeldeamt, Ordnungsamt, Passamt", query: "plz=90587&behoerde=39330258663&gemeinde=932746165681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731239" },
  { ags: "09573124", office: "Gemeinde Puschendorf - Einwohnermeldeamt- und Passamt", query: "plz=90617&behoerde=71441261686&gemeinde=5089438962251", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731240", leaveOnline: "https://serviceportal.komuna.net/puschendorf/rsp/abmeldunginsausland/start" },
  { ags: "09573125", office: "Markt Roßtal - Einwohnermeldeamt, Pass- und Gewerbeamt", query: "plz=90574&behoerde=80774529700&gemeinde=882412834681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731250", leaveOnline: "https://www.buergerservice-portal.de/bayern/rosstal/bsp_abmeldung_ausland/" },
  { ags: "09573126", office: "Verwaltungsgemeinschaft Veitsbronn - Bürgeramt", query: "plz=90556&behoerde=77329992720&gemeinde=798523949681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgveitsbronn/bsp_abmeldung_ausland/" },
  { ags: "09573127", office: "Stadt Stein - Einwohnermelde- u. Passamt", query: "plz=90547&behoerde=33553454453&gemeinde=647523956681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731270" },
  { ags: "09573129", office: "Verwaltungsgemeinschaft Obermichelbach-Tuchenbach - Bürgerbüro, Einwohnermeldeamt, Ordnungsamt, Passamt", query: "plz=90587&behoerde=25552110743&gemeinde=949523942681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731239" },
  { ags: "09573130", office: "Verwaltungsgemeinschaft Veitsbronn - Bürgeramt", query: "plz=90587&behoerde=80552075750&gemeinde=966301719681", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731309", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgveitsbronn/bsp_abmeldung_ausland/" },
  { ags: "09573133", office: "Markt Wilhermsdorf", query: "plz=91452&behoerde=26774207770&gemeinde=761523858683", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731330", leaveOnline: "https://serviceportal.komuna.net/wilhermsdorf/rsp/abmeldunginsausland/start" },
  { ags: "09573134", office: "Stadt Zirndorf - SG II/3: Bürgeramt", query: "plz=90513&behoerde=02664548457&gemeinde=5424994502251", ewa: "https://wohnsitzanmeldung.gov.de/?b=5731340", leaveOnline: "https://www.buergerservice-portal.de/bayern/zirndorf/bsp_abmeldung_ausland/" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisFuerthRecords(): HousingRecord[] {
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
