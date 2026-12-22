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
  { ags: "09377112", office: "Stadt Bärnau", query: "plz=95671&behoerde=41664625440&gemeinde=542967849693" },
  { ags: "09377113", office: "Verwaltungsgemeinschaft Neusorg - Ordnungsamt/Standesamt", query: "plz=95682&behoerde=27219815519&gemeinde=610078957693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneusorg/bsp_abmeldung_ausland/" },
  { ags: "09377115", office: "Verwaltungsgemeinschaft Neusorg - Ordnungsamt/Standesamt", query: "plz=95683&behoerde=22441954537&gemeinde=626856734693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneusorg/bsp_abmeldung_ausland/" },
  { ags: "09377116", office: "Stadt Erbendorf - Einwohnermelde-/Passamt", query: "plz=92681&behoerde=10775719444&gemeinde=100301481687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771160", leaveOnline: "https://www.buergerservice-portal.de/bayern/erbendorf/bsp_abmeldung_ausland/" },
  { ags: "09377117", office: "Verwaltungsgemeinschaft Wiesau - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95685&behoerde=98886330551&gemeinde=643634511693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771599" },
  { ags: "09377118", office: "Gemeinde Friedenfels - Einwohnermeldeamt", query: "plz=95688&behoerde=86775187558&gemeinde=677190065693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771180", leaveOnline: "https://www.buergerservice-portal.de/bayern/friedenfels/bsp_abmeldung_ausland/" },
  { ags: "09377119", office: "Markt Fuchsmühl - Allgemeine Verwaltung und Standesamt", query: "plz=95689&behoerde=37108518559&gemeinde=693967842693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771190", leaveOnline: "https://serviceportal.komuna.net/fuchsmuehl/rsp/abmeldunginsausland/start" },
  { ags: "09377127", office: "Gemeinde Immenreuth - Einwohnermeldeamt", query: "plz=95505&behoerde=14108329600&gemeinde=224190086693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771270", leaveOnline: "https://www.buergerservice-portal.de/bayern/immenreuth/bsp_abmeldung_ausland/" },
  { ags: "09377128", office: "Verwaltungsgemeinschaft Kemnath - Einwohnermeldeamt", query: "plz=95506&behoerde=69108294607&gemeinde=240967863693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkemnath/bsp_abmeldung_ausland/" },
  { ags: "09377129", office: "Verwaltungsgemeinschaft Kemnath - Einwohnermeldeamt", query: "plz=95478&behoerde=34220116454&gemeinde=989301208692", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771299", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkemnath/bsp_abmeldung_ausland/" },
  { ags: "09377131", office: "Markt Konnersreuth - Einwohnermeldeamt", query: "plz=95692&behoerde=08663806617&gemeinde=727523396693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771310", leaveOnline: "https://www.buergerservice-portal.de/bayern/konnersreuth/bsp_abmeldung_ausland/" },
  { ags: "09377132", office: "Verwaltungsgemeinschaft Krummennaab", query: "plz=92703&behoerde=77108238619&gemeinde=268079251687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkrummennaab/bsp_abmeldung_ausland/" },
  { ags: "09377133", office: "Gemeinde Kulmain", query: "plz=95508&behoerde=44219346620&gemeinde=257745640693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771330", leaveOnline: "https://www.buergerservice-portal.de/bayern/kulmain/bsp_abmeldung_ausland/" },
  { ags: "09377137", office: "Verwaltungsgemeinschaft Mitterteich", query: "plz=95666&behoerde=66330419628&gemeinde=509412295693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771419" },
  { ags: "09377139", office: "Markt Mähring - Hauptverwaltung", query: "plz=95695&behoerde=68330405631&gemeinde=761078950693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771390", leaveOnline: "https://www.buergerservice-portal.de/bayern/maehring/bsp_abmeldung_ausland/" },
  { ags: "09377141", office: "Verwaltungsgemeinschaft Mitterteich", query: "plz=95666&behoerde=39553412462&gemeinde=526190072693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771419" },
  { ags: "09377142", office: "Markt Bad Neualbenreuth - Einwohnermeldeamt, Passamt", query: "plz=95698&behoerde=97774760650&gemeinde=794634504693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771420", leaveOnline: "https://www.buergerservice-portal.de/bayern/neualbenreuth/bsp_abmeldung_ausland/" },
  { ags: "09377143", office: "Verwaltungsgemeinschaft Neusorg - Ordnungsamt/Standesamt", query: "plz=95700&behoerde=01108070656&gemeinde=811412281693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneusorg/bsp_abmeldung_ausland/" },
  { ags: "09377145", office: "Verwaltungsgemeinschaft Mitterteich", query: "plz=95701&behoerde=79552432673&gemeinde=828190058693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771419" },
  { ags: "09377146", office: "Markt Plößberg", query: "plz=95703&behoerde=00996843681&gemeinde=844967835693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771460", leaveOnline: "https://www.buergerservice-portal.de/bayern/ploessberg/bsp_abmeldung_ausland/" },
  { ags: "09377148", office: "Verwaltungsgemeinschaft Neusorg - Ordnungsamt/Standesamt", query: "plz=95704&behoerde=37885707686&gemeinde=861745612693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771439", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgneusorg/bsp_abmeldung_ausland/" },
  { ags: "09377149", office: "Verwaltungsgemeinschaft Krummennaab", query: "plz=92717&behoerde=76774557694&gemeinde=419079244687", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771329", leaveOnline: "https://www.buergerservice-portal.de/bayern/vgkrummennaab/bsp_abmeldung_ausland/" },
  { ags: "09377154", office: "Stadt Tirschenreuth", query: "plz=95643&behoerde=62997809472&gemeinde=459078964693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771540" },
  { ags: "09377157", office: "Stadt Waldershof", query: "plz=95679&behoerde=64331133474&gemeinde=576523403693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771570", leaveOnline: "https://www.buergerservice-portal.de/bayern/waldershof/bsp_abmeldung_ausland/" },
  { ags: "09377158", office: "Stadt Waldsassen - Sachgebiet Öffentliche Sicherheit und Ordnung", query: "plz=95652&behoerde=31442241475&gemeinde=475856741693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771580", leaveOnline: "https://serviceportal.komuna.net/waldsassen/rsp/abmeldunginsausland/start" },
  { ags: "09377159", office: "Verwaltungsgemeinschaft Wiesau - Ordnungsamt, Einwohnermeldeamt, Standesamt", query: "plz=95676&behoerde=07996444767&gemeinde=559745626693", ewa: "https://wohnsitzanmeldung.gov.de/?b=3771599" },
];

function page(href: string): HousingAction {
  return { key: "page", kind: "information", href };
}

function registerActions(item: DistrictMunicipality, online: boolean): HousingAction[] {
  const actions: HousingAction[] = [page(`${AN}?${item.query}`)];
  if (online && item.ewa) actions.push({ key: "online", kind: "online", href: item.ewa });
  return actions;
}

export function landkreisTirschenreuthRecords(): HousingRecord[] {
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
