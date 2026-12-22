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
  { ags: "09185113", office: "Gemeinde Aresing", query: "plz=86561&behoerde=80331021498&gemeinde=094079769676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851130", leaveOnline: "https://serviceportal.komuna.net/aresing/rsp/abmeldunginsausland/start" },
  { ags: "09185116", office: "Verwaltungsgemeinschaft Schrobenhausen", query: "plz=86562&behoerde=71553188510&gemeinde=110857546676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851589", leaveOnline: "https://formular.komuna.net/intelliform/forms/schrobenhausenvg/verwaltung/pool/abmeldung-ausland/index?x=1728133" },
  { ags: "09185118", office: "Verwaltungsgemeinschaft Neuburg a.d.Donau", query: "plz=86673&behoerde=21886519511&gemeinde=597413079676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851499", leaveOnline: "https://serviceportal.komuna.net/neuburgvg/rsp/abmeldunginsausland/start" },
  { ags: "09185123", office: "Verwaltungsgemeinschaft Schrobenhausen", query: "plz=86564&behoerde=95664247521&gemeinde=127635323676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851589", leaveOnline: "https://formular.komuna.net/intelliform/forms/schrobenhausenvg/verwaltung/pool/abmeldung-ausland/index?x=1728133" },
  { ags: "09185125", office: "Markt Burgheim - Bürgerbüro", query: "plz=86666&behoerde=47997564525&gemeinde=530301971676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851250", leaveOnline: "https://serviceportal.komuna.net/burgheim/rsp/abmeldunginsausland/start" },
  { ags: "09185127", office: "Gemeinde Ehekirchen", query: "plz=86676&behoerde=41886379541&gemeinde=647746410676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851270", leaveOnline: "https://www.buergerservice-portal.de/bayern/ehekirchen/bsp_abmeldung_ausland/" },
  { ags: "09185131", office: "Verwaltungsgemeinschaft Schrobenhausen", query: "plz=86565&behoerde=88108511560&gemeinde=144413100676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851589", leaveOnline: "https://formular.komuna.net/intelliform/forms/schrobenhausenvg/verwaltung/pool/abmeldung-ausland/index?x=1728133" },
  { ags: "09185139", office: "Gemeinde Karlshuld", query: "plz=86668&behoerde=51663855606&gemeinde=547079748676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851390", leaveOnline: "https://serviceportal.komuna.net/karlshuld/rsp/abmeldunginsausland/start" },
  { ags: "09185140", office: "Gemeinde Karlskron", query: "plz=85123&behoerde=68441632606&gemeinde=174746571673", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851400", leaveOnline: "https://www.buergerservice-portal.de/bayern/karlskron/bsp_abmeldung_ausland/" },
  { ags: "09185143", office: "Verwaltungsgemeinschaft Schrobenhausen", query: "plz=86571&behoerde=79774886623&gemeinde=211524208676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851589", leaveOnline: "https://formular.komuna.net/intelliform/forms/schrobenhausenvg/verwaltung/pool/abmeldung-ausland/index?x=1728133" },
  { ags: "09185149", office: "Große Kreisstadt Neuburg a.d.Donau", query: "plz=86633&behoerde=93220053467&gemeinde=328968647676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851492", leaveOnline: "https://formular.komuna.net/intelliform/forms/neuburgstadt/verwaltung/pool/abmeldung-ausland/index?x=1728036" },
  { ags: "09185150", office: "Gemeinde Oberhausen", query: "plz=86697&behoerde=21885819662&gemeinde=882635288676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851500", leaveOnline: "https://serviceportal.komuna.net/oberhausen/rsp/abmeldunginsausland/start" },
  { ags: "09185153", office: "Markt Rennertshofen - Bürgeramt", query: "plz=86643&behoerde=42552341693&gemeinde=379301978676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851530", leaveOnline: "https://serviceportal.komuna.net/rennertshofen/rsp/abmeldunginsausland/start" },
  { ags: "09185157", office: "Verwaltungsgemeinschaft Neuburg a.d.Donau", query: "plz=86701&behoerde=46552313699&gemeinde=932968619676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851499", leaveOnline: "https://serviceportal.komuna.net/neuburgvg/rsp/abmeldunginsausland/start" },
  { ags: "09185158", office: "Stadt Schrobenhausen - Einwohnermelde- und Passamt, Wahlamt", query: "plz=86529&behoerde=97886687474&gemeinde=993413107675", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851582", leaveOnline: "https://serviceportal.komuna.net/schrobenhausenstadt/rsp/abmeldunginsausland/start" },
  { ags: "09185163", office: "Gemeinde Königsmoos - Meldeamt", query: "plz=86669&behoerde=75108252616&gemeinde=563857525676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851630", leaveOnline: "https://serviceportal.komuna.net/koenigsmoos/rsp/abmeldunginsausland/start" },
  { ags: "09185166", office: "Verwaltungsgemeinschaft Schrobenhausen", query: "plz=86579&behoerde=32885392754&gemeinde=295413093676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851589", leaveOnline: "https://formular.komuna.net/intelliform/forms/schrobenhausenvg/verwaltung/pool/abmeldung-ausland/index?x=1728133" },
  { ags: "09185168", office: "Gemeinde Weichering", query: "plz=86706&behoerde=69774256759&gemeinde=983301950676", ewa: "https://wohnsitzanmeldung.gov.de/?b=1851680", leaveOnline: "https://serviceportal.komuna.net/weichering/rsp/abmeldunginsausland/start" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisNeuburgSchrobenhausenRecords(): HousingRecord[] {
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
